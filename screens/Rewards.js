import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { db, auth } from '../firebaseConfig'; // Import Firebase configuration
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

const screenWidth = Dimensions.get('window').width;

const rewardsData = [
  { id: '1', title: 'Plant a Tree', points: 100, image: require('../assets/tree.png') },
  { id: '2', title: 'Eco-friendly Bag', points: 200, image: require('../assets/reusable.png') },
  { id: '3', title: 'Reusable Bottle', points: 300, image: require('../assets/bottle.png') },
  { id: '4', title: 'Solar Charger', points: 400, image: require('../assets/solar.png') },
  { id: '5', title: 'Bike', points: 500, image: require('../assets/bicycle.png') },
  { id: '6', title: 'Eco-friendly Shoes', points: 600, image: require('../assets/shoes.png') },
  { id: '7', title: 'Reusable Straw', points: 700, image: require('../assets/straw.png') },
  { id: '8', title: 'Compost Bin', points: 800, image: require('../assets/compostbin.png') },
  // Add more rewards as needed
];

const Rewards = () => {
  const [redeemedRewards, setRedeemedRewards] = useState([]);

  useEffect(() => {
    fetchRedeemedRewards();
  }, []);

  const fetchRedeemedRewards = async () => {
    try {
      const redeemedRewards = [];
      const q = query(collection(db, 'redeemedRewards'), where('userId', '==', auth.currentUser.uid));
      const snapshot = await getDocs(q);
      snapshot.forEach((doc) => {
        redeemedRewards.push({ id: doc.id, ...doc.data() });
      });
      setRedeemedRewards(redeemedRewards);
      console.log('Redeemed rewards fetched successfully', redeemedRewards);
    } catch (error) {
      console.error('Error fetching redeemed rewards: ', error);
    }
  };

  const handleRedeem = async (reward) => {
    try {
      await addDoc(collection(db, 'redeemedRewards'), {
        userId: auth.currentUser.uid,
        rewardId: reward.id,
        title: reward.title,
        points: reward.points,
        redeemedAt: new Date(),
      });
      setRedeemedRewards([...redeemedRewards, reward]);
      Alert.alert(`Redeemed reward: ${reward.title}`);
    } catch (error) {
      console.error('Error redeeming reward: ', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rewards</Text>
      <FlatList
        data={rewardsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.rewardItem}>
            <Image source={item.image} style={styles.rewardImage} />
            <View style={styles.rewardTextContainer}>
              <Text style={styles.rewardTitle}>{item.title}</Text>
              <Text style={styles.rewardPoints}>{item.points} points</Text>
              <TouchableOpacity style={styles.redeemButton} onPress={() => handleRedeem(item)}>
                <Text style={styles.redeemButtonText}>Redeem</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        )}
      />
      <View style={styles.redeemedContainer}>
        <Text style={styles.redeemedTitle}>Redeemed Rewards</Text>
        {redeemedRewards.map((reward) => (
          <Text key={reward.id} style={styles.redeemedItem}>{reward.title}</Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#90EE90', // Green background color
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  rewardImage: {
    width: 60,
    height: 60,
    marginRight: 15,
  },
  rewardTextContainer: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  rewardPoints: {
    fontSize: 16,
    color: '#888',
  },
  redeemButton: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  redeemButtonText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  redeemedContainer: {
    marginTop: 20,
  },
  redeemedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  redeemedItem: {
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 5,
  },
});

export default Rewards;
