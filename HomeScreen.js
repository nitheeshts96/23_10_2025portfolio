    // src/screens/HomeScreen.js
    import React from 'react';
    import { View, Text, StyleSheet, Image } from 'react-native';
    import Animated from './Animated';
    const HomeScreen = () => {
      return (
        <View style={styles.container}>
          
        <Image style={styles.avatar} source={require('../assets/avataaars.png')} />
        <Animated/>
          
          <Text style={styles.subtitle}>UI Developer & Designer</Text>
          {/* Add a profile picture or more details */}
        </View>
      );
    };

    const styles = StyleSheet.create({
      container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
      },
     
      subtitle: {
        fontSize: 18,
        color: 'darkgrey',
      },
       avatar: {
        width: 100, // Set a specific width
        height: 100, // Set the same height as width for a perfect circle
        borderRadius: 50,// Half of the width/height
        
      },
      
    });

    export default HomeScreen;