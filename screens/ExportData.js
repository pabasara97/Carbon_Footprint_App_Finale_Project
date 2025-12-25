// screens/ExportData.js
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';

const ExportData = () => {
  const exportToCSV = async () => {
    const activities = JSON.parse(await AsyncStorage.getItem('activities')) || [];
    const csvData = activities.map(item => `${item.activity},${item.amount}`).join('\n');
    const fileUri = FileSystem.documentDirectory + 'activities.csv';
    await FileSystem.writeAsStringAsync(fileUri, csvData);
    console.log('Data exported to', fileUri);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Export Data</Text>
      <Button title="Export to CSV" onPress={exportToCSV} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default ExportData;
