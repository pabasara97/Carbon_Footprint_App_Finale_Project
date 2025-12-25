import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import EventList from '../screens/EventList'; // Ensure this path is correct
import Filter from '../screens/Filter'; // Ensure this path is correct
import events from '../footprintevents.json'; // Ensure this path is correct

const EventsScreen = ({ isDarkMode }) => {
  const [eventList, setEventList] = useState(events);
  const [filteredEvents, setFilteredEvents] = useState(events);

  const handleFilter = (location) => {
    const filtered = eventList.filter(event => event.location.toLowerCase().includes(location.toLowerCase()));
    setFilteredEvents(filtered);
  };

  return (
    <View style={isDarkMode ? styles.darkContainer : styles.lightContainer}>
      <Filter onFilter={handleFilter} />
      {filteredEvents.length > 0 ? (
        <EventList events={filteredEvents} />
      ) : (
        <Text style={styles.noEventsText}>No events available</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  darkContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#333',
  },
  lightContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#90EE90',
  },
  noEventsText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#ff0000', // Optional: Change the color to red or any other color you prefer
  },
});

export default EventsScreen;
