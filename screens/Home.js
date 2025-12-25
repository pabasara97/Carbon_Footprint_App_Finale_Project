import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // Import Ionicons from react-native-vector-icons
import { auth } from '../firebaseConfig'; // Import Firebase configuration

const Home = ({ navigation, isDarkMode, fontSize }) => {
  const [username, setUsername] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch the user's display name from Firebase Authentication
    const user = auth.currentUser;
    if (user) {
      setUsername(user.displayName || 'User');
    }
  }, []);

  const handleLogout = () => {
    auth.signOut()
      .then(() => {
        Alert.alert('Alert', 'You have successfully logged out.');
        navigation.replace('Login'); // Navigate to the login screen after logout
      })
      .catch(error => {
        console.error('Logout error:', error);
      });
  };

  const toggleSearchBar = () => {
    setIsSearchVisible(!isSearchVisible);
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      navigation.navigate('SearchScreen', { query: searchQuery });
      setSearchQuery('');
      setIsSearchVisible(false);
    } else {
      Alert.alert('Alert', 'Please enter a search query.');
    }
  };

  return (
    <View style={isDarkMode ? styles.darkContainer : styles.lightContainer}>
      {isSearchVisible && (
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearchSubmit}
          />
        </View>
      )}
      <View style={styles.header}>
        <Image source={require('../assets/profile.png')} style={styles.profilePhoto} />
        <View style={styles.welcomeContainer}>
          <Text style={[styles.welcomeText, { fontSize: fontSize === 'large' ? 24 : fontSize === 'medium' ? 18 : 14 }]}>
            Hi {username},
          </Text>
          <Text style={[styles.welcomeText, { fontSize: fontSize === 'large' ? 24 : fontSize === 'medium' ? 18 : 14 }]}>
            Welcome to Carbon Footprint App
          </Text>
        </View>
      </View>
      <View style={styles.grid}>
        <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('TrackActivity')}>
          <Image source={require('../assets/trackactivity.png')} style={styles.icon} />
          <Text style={styles.label}>Track Activity</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('Calculator')}>
          <Image source={require('../assets/calculator.png')} style={styles.icon} />
          <Text style={styles.label}>Calculator</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('Tips')}>
          <Image source={require('../assets/tipsandtricks.png')} style={styles.icon} />
          <Text style={styles.label}>Tips & Tricks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('Notifications')}>
          <Image source={require('../assets/notifications.png')} style={styles.icon} />
          <Text style={styles.label}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('EventsScreen')}>
          <Image source={require('../assets/events.png')} style={styles.icon} />
          <Text style={styles.label}>Events</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('Quiz')}>
          <Image source={require('../assets/quiz.png')} style={styles.icon} />
          <Text style={styles.label}>Quiz</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('Rewards')}>
          <Image source={require('../assets/rewards.png')} style={styles.icon} />
          <Text style={styles.label}>Rewards</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('Ratings')}>
          <Image source={require('../assets/ratings.png')} style={styles.icon} />
          <Text style={styles.label}>Ratings</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
          <Icon name="home-outline" size={30} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={toggleSearchBar}>
          <Icon name="search-outline" size={30} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={handleLogout}>
          <Icon name="log-out-outline" size={30} color="#000" />
        </TouchableOpacity>
      </View>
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
  searchContainer: {
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profilePhoto: {
    width: 80, // Increased size
    height: 80, // Increased size
    borderRadius: 40, // Adjusted for larger size
    marginRight: 10,
  },
  welcomeContainer: {
    flex: 1,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '45%',
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    textAlign: 'center',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    position: 'absolute',
    bottom: 0,
    width: '120%',
  },
  navItem: {
    alignItems: 'center',
  },
});

export default Home;
