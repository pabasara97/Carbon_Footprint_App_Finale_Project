import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

const ResultScreen = () => {
  const [footprints, setFootprints] = useState([]);

  useEffect(() => {
    const fetchFootprints = async () => {
      const querySnapshot = await getDocs(collection(db, 'userFootprints'));
      const footprintsData = querySnapshot.docs.map(doc => doc.data());
      setFootprints(footprintsData);
    };

    fetchFootprints();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#90EE90' }}>
      <Text style={styles.title}>Carbon Footprint Results</Text>
      {footprints.map((footprint, index) => (
        <View key={index} style={styles.result}>
          <Text>Electricity: {footprint.electricity} kWh</Text>
          <Text>Gas: {footprint.gas} therms</Text>
          <Text>Water: {footprint.water} gallons</Text>
          <Text>Car Miles: {footprint.carMiles}</Text>
          <Text>Public Transport: {footprint.publicTransport}</Text>
          <Text>Total Footprint: {footprint.totalFootprint}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#90EE90',  // Updated to match CalculatorScreen
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  result: {
    marginVertical: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: 'white',
  },
});

export default ResultScreen;
