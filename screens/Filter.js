import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';

const Filter = ({ onFilter }) => {
  const [location, setLocation] = useState('');

  const handleChange = (text) => {
    setLocation(text);
    onFilter(text);
  };

  return (
    <View style={styles.filterContainer}>
      <TextInput
        style={styles.filterInput}
        placeholder="Filter by location"
        value={location}
        onChangeText={handleChange}
      />
      <TouchableOpacity style={styles.filterButton} onPress={() => onFilter(location)}>
        <Text style={styles.buttonText}>Filter</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff', // Set the background color to white
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
  },
  filterInput: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  filterButton: {
    backgroundColor: '#ADD8E6', // Set the button background color to grey
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#000', // Set the button text color to black
    fontSize: 16,
  },
});

export default Filter;
