import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const CalculatorScreen = () => {
  const [electricity, setElectricity] = useState('');
  const [gas, setGas] = useState('');
  const [water, setWater] = useState('');
  const [carMiles, setCarMiles] = useState('');
  const [publicTransport, setPublicTransport] = useState('');
  const [totalFootprint, setTotalFootprint] = useState(null);
  const [tips, setTips] = useState('');

  const handleCalculate = async () => {
    if (!electricity || !gas || !water || !carMiles || !publicTransport) {
      Alert.alert("Error", "Please enter all fields");
      return;
    }

    const totalFootprint = parseFloat(electricity) + parseFloat(gas) + parseFloat(water) + parseFloat(carMiles) + parseFloat(publicTransport);
    setTotalFootprint(totalFootprint);

    let tipsMessage = '';
    if (parseFloat(electricity) > 50) tipsMessage += '- Reduce electricity usage by turning off lights and appliances when not in use.\n';
    if (parseFloat(gas) > 25) tipsMessage += '- Consider using energy-efficient appliances to reduce gas consumption.\n';
    if (parseFloat(water) > 50) tipsMessage += '- Save water by taking shorter showers and fixing leaks.\n';
    if (parseFloat(carMiles) > 25) tipsMessage += '- Reduce car usage by carpooling or using alternative transportation.\n';
    if (parseFloat(publicTransport) > 25) tipsMessage += '- Optimize public transport usage by planning your trips efficiently.\n';

    setTips(tipsMessage);

    try {
      await addDoc(collection(db, 'userFootprints'), {
        electricity: parseFloat(electricity),
        gas: parseFloat(gas),
        water: parseFloat(water),
        carMiles: parseFloat(carMiles),
        publicTransport: parseFloat(publicTransport),
        totalFootprint: totalFootprint,
        tips: tipsMessage,
        timestamp: serverTimestamp(),
      });
      Alert.alert("Success", "Calculated and saved successfully");
    } catch (error) {
      Alert.alert("Error", "Failed to save data");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Your Usage</Text>
      <TextInput
        style={styles.input}
        placeholder="Electricity (kWh)"
        keyboardType="numeric"
        value={electricity}
        onChangeText={setElectricity}
      />
      <TextInput
        style={styles.input}
        placeholder="Gas (therms)"
        keyboardType="numeric"
        value={gas}
        onChangeText={setGas}
      />
      <TextInput
        style={styles.input}
        placeholder="Water (gallons)"
        keyboardType="numeric"
        value={water}
        onChangeText={setWater}
      />
      <TextInput
        style={styles.input}
        placeholder="Car Miles Driven"
        keyboardType="numeric"
        value={carMiles}
        onChangeText={setCarMiles}
      />
      <TextInput
        style={styles.input}
        placeholder="Public Transport Usage"
        keyboardType="numeric"
        value={publicTransport}
        onChangeText={setPublicTransport}
      />
      <TouchableOpacity style={styles.calculateBtn} onPress={handleCalculate}>
        <Text style={styles.calculateText}>Calculate</Text>
      </TouchableOpacity>
      {totalFootprint !== null && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsText}>Total Footprint: {totalFootprint}</Text>
          {tips !== '' && <Text style={styles.tipsText}>{tips}</Text>}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#90EE90',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: '80%',
    padding: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: 'white',
  },
  calculateBtn: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
    width: '80%',
    alignItems: 'center',
  },
  calculateText: {
    color: 'white',
    fontSize: 16,
  },
  resultsContainer: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    width: '80%',
  },
  resultsText: {
    fontSize: 18,
    color: 'black',
    marginBottom: 10,
  },
  tipsText: {
    fontSize: 16,
    color: 'black',
  },
});

export default CalculatorScreen;
