// Tile.js
import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import ProjectsScreen from './ProjectsScreen';

const Tile = ({ navigation }) => {
  return (
    <TouchableOpacity onPress={() => navigation.navigate('ProjectsScreen')}>
      <View style={styles.tile}>
        <Text style={styles.title}></Text>
      </View>
      
    </TouchableOpacity>
    
  );
  
};

const styles = StyleSheet.create({
  tile: {
    backgroundColor: 'black',
    borderRadius: 8,
    padding: 20,
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3, // For Android shadow
    shadowColor: '#000', // For iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    backgroundColor:'red',
  },
});

export default Tile;
