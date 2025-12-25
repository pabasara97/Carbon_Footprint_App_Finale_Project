import React from 'react';
import { View, Text, Button, StyleSheet, Image, TouchableOpacity } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/welcome.png')} style={styles.logo} />
      <Text style={styles.title}>Track Your Carbon Footprint</Text>
      <TouchableOpacity style={styles.getStartedBtn} onPress={() =>  navigation.navigate('Login')}>
        <Text style={styles.getStartedText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#90EE90', // Light green background color
  },
  logo: {
    width: 284, // Updated width
    height: 207, // Updated height
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  getStartedBtn: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
    width: '80%',
    alignItems: 'center',
  },
  getStartedText: {
    color: 'white',
    fontSize: 20,
  },
});

export default WelcomeScreen;
