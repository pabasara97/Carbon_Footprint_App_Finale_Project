import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Alert, FlatList } from 'react-native';
import { AirbnbRating } from 'react-native-ratings';
import { db } from '../firebaseConfig'; // Import Firestore instance
import { collection, addDoc } from 'firebase/firestore'; // Import Firestore methods

const Ratings = ({ count = 5, reviews = ["Terrible", "Bad", "Okay", "Good", "Great"], defaultRating = 0, size = 40 }) => {
  const [rating, setRating] = useState(defaultRating);
  const [ratingDetails, setRatingDetails] = useState([]);

  const ratingCompleted = (rating) => {
    setRating(rating);
    console.log(`Overall App Rating: ${rating}`);
  };

  const submitRating = async () => {
    if (rating > 0) {
      const currentDate = new Date();
      const date = currentDate.toLocaleDateString();
      const time = currentDate.toLocaleTimeString();
      const review = reviews[rating - 1]; // Get the corresponding review text
      const newRating = { rating, review, date, time };

      try {
        const ratingsCollection = collection(db, 'ratings');
        await addDoc(ratingsCollection, newRating);
        setRatingDetails([...ratingDetails, newRating]);
        Alert.alert('Success', `You have successfully rated the app: ${rating}`);
      } catch (error) {
        console.error("Error adding rating: ", error);
        Alert.alert('Error', 'Failed to submit rating. Please try again.');
      }
    } else {
      Alert.alert('Error', 'Please select a rating before submitting.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rate Our App</Text>
      <AirbnbRating
        count={count}
        reviews={reviews}
        defaultRating={defaultRating}
        size={size} // Enlarged star size
        onFinishRating={ratingCompleted}
        style={styles.rating}
      />
      <Text style={styles.ratingText}>Your Rating: {rating}</Text>
      <Button title="Submit Rating" onPress={submitRating} color="green" />
      <FlatList
        data={ratingDetails}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.resultContainer}>
            <Text style={styles.resultText}>Rating: {item.review}</Text>
            <Text style={styles.resultText}>Date: {item.date}</Text>
            <Text style={styles.resultText}>Time: {item.time}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // Ensure the container takes up the full screen height
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#90EE90', // Light green background color
    padding: 20,
    borderRadius: 10,
  },
  title: {
    fontSize: 30, // Enlarged text size for title
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#00796b', // Teal color for the title
  },
  rating: {
    paddingVertical: 10,
  },
  ratingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#d32f2f', // Red color for the rating text
  },
  button: {
    marginTop: 20,
    width: 200, // Enlarged button width
    height: 50, // Enlarged button height
  },
  resultContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    margin: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  resultText: {
    fontSize: 18,
    color: '#000',
  },
});

export default Ratings;
