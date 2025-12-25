import React, { useEffect } from 'react';
import { View, Button, Platform, Linking, StyleSheet, Text, Alert } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Permissions from 'expo-permissions';

Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    console.log('Notification received:', notification);
    return {
      shouldShowAlert: true,
      shouldPlaySound: true, // Enable sound
      shouldSetBadge: false,
    };
  },
});

const openSettings = () => {
  Linking.openSettings();
};

const PushNotification = () => {
  useEffect(() => {
    const getPermissions = async () => {
      let status;
      if (Platform.OS === 'android') {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        status = existingStatus;
        if (status !== 'granted') {
          const { status: newStatus } = await Notifications.requestPermissionsAsync();
          status = newStatus;
        }
      } else {
        const { status: existingStatus } = await Permissions.getAsync(Permissions.NOTIFICATIONS);
        status = existingStatus;
        if (status !== 'granted') {
          const { status: newStatus } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
          status = newStatus;
        }
      }
      console.log('Notification permission status:', status);
      if (status !== 'granted') {
        alert('Permission for notifications not granted. Please enable notifications in your app settings.');
        openSettings();
      }
    };
    getPermissions();
  }, []);

  const scheduleNotification = async () => {
    console.log('Scheduling notification...');
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Carbon Footprint Reminder",
        body: "Remember to reduce your carbon footprint today! Consider walking or biking instead of driving.",
        sound: true, // Enable sound
      },
      trigger: { seconds: 10 },
    });
    console.log('Notification scheduled');
    Alert.alert('Notification Scheduled', 'Your notification has been scheduled.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Push Notification</Text>
      <Button title="Schedule Notification" onPress={scheduleNotification} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#90EE90', // Light green background color
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default PushNotification;
