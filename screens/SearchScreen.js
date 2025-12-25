import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const features = [
  { name: 'Track Activity', screen: 'TrackActivity' },
  { name: 'Calculator', screen: 'Calculator' },
  { name: 'Tips & Tricks', screen: 'Tips' },
  { name: 'Notifications', screen: 'Notifications' },
  { name: 'Events', screen: 'EventsScreen' },
  { name: 'Quiz', screen: 'Quiz' },
  { name: 'Rewards', screen: 'Rewards' },
  { name: 'Ratings', screen: 'Ratings' },
];

const SearchScreen = ({ route, navigation }) => {
  const { query } = route.params;
  const filteredFeatures = features.filter(feature =>
    feature.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Search Results for "{query}"</Text>
      <FlatList
        data={filteredFeatures}
        keyExtractor={(item) => item.screen}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Text style={styles.itemText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  item: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  itemText: {
    fontSize: 18,
  },
});

export default SearchScreen;
