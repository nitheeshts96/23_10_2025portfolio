import { StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';



const AnimatableTextExample = () => {
  return (
   



      <Animatable.Text animation="zoomIn" iterationCount={1} style={styles.animatedText}>  hello, I'm _x                   
 </Animatable.Text> 

  );
  

};

const styles = StyleSheet.create({  animatedText: {
        fontSize: 26,
        color:'skyblue',
        fontFamily:'calibri',
         }, 
     
      });

export default AnimatableTextExample;