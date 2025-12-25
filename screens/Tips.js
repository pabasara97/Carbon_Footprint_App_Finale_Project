import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

const Tips = () => {
  const [selectedTip, setSelectedTip] = useState(null);

  const tips = [
    { id: 1, image: require('../assets/light.png'), text: 'Reduce energy consumption by turning off lights when not in use.' },
    { id: 2, image: require('../assets/transport.png'), text: 'Use public transportation to reduce carbon emissions.' },
    { id: 3, image: require('../assets/recycle.png'), text: 'Recycle and reduce waste to minimize your carbon footprint.' },
    { id: 4, image: require('../assets/water.png'), text: 'Conserve water by taking shorter showers.' },
    { id: 5, image: require('../assets/plant.png'), text: 'Plant trees to help absorb carbon dioxide.' },
    { id: 6, image: require('../assets/energysaving.png'), text: 'Set your thermostat to an energy-saving temperature.' },
    { id: 7, image: require('../assets/reusable.png'), text: 'Use reusable bags instead of single-use plastic bags.' },
    { id: 8, image: require('../assets/compost.png'), text: 'Compost organic waste to reduce landfill waste.' },
    { id: 9, image: require('../assets/solar.png'), text: 'Install solar panels to generate renewable energy.' },
    { id: 10, image: require('../assets/bicycle.png'), text: 'Ride a bike instead of driving for short trips.' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.grid}>
        {tips.map((tip) => (
          <TouchableOpacity key={tip.id} style={styles.tipContainer} onPress={() => setSelectedTip(tip.id)}>
            <Image source={tip.image} style={styles.image} />
            {selectedTip === tip.id && (
              <View style={styles.descriptionContainer}>
                <Text style={styles.fullDescription}>{tip.text}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#90EE90', // Green background color
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tipContainer: {
    width: '48%',
    marginBottom: 20,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
  },
  descriptionContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
  },
  fullDescription: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
});

export default Tips;
