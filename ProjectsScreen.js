    // src/screens/HomeScreen.js
  import React from 'react';
  import { View, Text, StyleSheet } from 'react-native';

   const ProjectsScreen = () => {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Projects</Text>
          
          <Text style={styles.subtitle}>Handwritten Character Recognition using ML</Text>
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
      title: {
        fontSize: 38,
        fontWeight: 'bold',
        color:'skyblue',
      },
      subtitle: {
        fontSize: 18,
        color: 'darkgrey',
        fontFamily:'ubuntu',
      },
    });

    export default ProjectsScreen; 
    
  


