// AboutScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Us</Text>
      <Text style={styles.content}>
        Hi, friends my name is x , Btech graduate from x, and also App developer. Six months experience from x as Developer, One year experience from x as Consultant. My special skills in React Native, expo, Flutterflow. Intrested in learning new technologies, also planning to make an innovative project.
      </Text>
      <Text style={styles.version}>Version 1.0.0</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'skyblue',
  },
  content: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    color: '#666',
  },
  version: {
    fontSize: 14,
    color: '#999',
    marginTop: 20,
  },
});

export default AboutScreen;