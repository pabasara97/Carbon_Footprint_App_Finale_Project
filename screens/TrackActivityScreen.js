import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { db } from '../firebaseConfig';
import { collection, addDoc, onSnapshot, serverTimestamp, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TrackActivityScreen = () => {
  const [activity, setActivity] = useState('');
  const [distance, setDistance] = useState('');
  const [carbonData, setCarbonData] = useState([]);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const flatListRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'activities'), (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({
          ...doc.data(),
          key: doc.id,
          activities: doc.data().activities || [], // Ensure activities is always an array
        });
      });
      setCarbonData(data);
    });

    return () => unsubscribe();
  }, []);

  const addActivity = async () => {
    if (activity && distance.trim()) {
      if (selectedEntry) {
        // Update the selected entry with the new activity
        const updatedActivities = [...selectedEntry.activities, { activity, distance }];
        await updateDoc(doc(db, 'activities', selectedEntry.key), {
          activities: updatedActivities,
        });
        setSelectedEntry(null);
      } else {
        // Add a new entry
        await addDoc(collection(db, 'activities'), {
          activities: [{ activity, distance }],
          timestamp: serverTimestamp(),
        });
      }
      setActivity('');
      setDistance('');
    } else {
      Alert.alert("Incomplete Data", "Please select an activity and enter the distance.");
    }
  };

  const deleteActivity = async (id) => {
    try {
      await deleteDoc(doc(db, 'activities', id));
    } catch (error) {
      console.error("Error deleting document: ", error);
    }
  };

  const confirmDelete = (id) => {
    Alert.alert(
      "Delete Activity",
      "Are you sure you want to delete this activity?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "OK", onPress: () => deleteActivity(id) }
      ]
    );
  };

  const scrollToTop = (entry) => {
    setSelectedEntry(entry);
    if (flatListRef.current) {
      flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Track your activities</Text>
      <Picker
        selectedValue={activity}
        style={styles.picker}
        onValueChange={(itemValue) => setActivity(itemValue)}
      >
        <Picker.Item label="Select an activity" value="" />
        <Picker.Item label="Swimming" value="Swimming" />
        <Picker.Item label="Running" value="Running" />
        <Picker.Item label="Cycling" value="Cycling" />
        <Picker.Item label="Hiking" value="Hiking" />
        <Picker.Item label="Walking" value="Walking" />
        <Picker.Item label="Climbing" value="Climbing" />
        <Picker.Item label="Driving" value="Driving" />
        <Picker.Item label="Flying" value="Flying" />
      </Picker>
      <TextInput
        style={styles.input}
        placeholder="Enter distance (km)"
        value={distance}
        onChangeText={setDistance}
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.button} onPress={addActivity}>
        <Icon name="add-circle-outline" size={20} color="#FFFFFF" style={styles.icon} />
        <Text style={styles.buttonText}>Add Activity</Text>
      </TouchableOpacity>
      <FlatList
        ref={flatListRef}
        data={carbonData}
        numColumns={2}
        key={2}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            {item.activities.map((act, index) => (
              <Text key={index} style={styles.itemText}>{act.activity} - {act.distance} km</Text>
            ))}
            <View style={styles.buttonContainer}>
              <TouchableOpacity onPress={() => confirmDelete(item.key)} style={styles.deleteButton}>
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => scrollToTop(item)} style={styles.addButton}>
                <Text style={styles.addButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  picker: {
    height: 50,
    width: '100%',
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  itemContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 5,
    margin: 5,
  },
  itemText: {
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  deleteButton: {
    backgroundColor: '#4CAF50',
    padding: 5,
    borderRadius: 5,
    marginTop: 10,
    marginRight: 5,
  },
  deleteButtonText: {
    color: 'white',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 5,
    borderRadius: 5,
    marginTop: 10,
  },
  addButtonText: {
    color: 'white',
  },
});

export default TrackActivityScreen;
