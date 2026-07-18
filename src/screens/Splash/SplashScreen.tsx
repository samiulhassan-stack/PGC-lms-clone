import React from 'react';
import {View, Text, ActivityIndicator, StyleSheet} from 'react-native';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🎓</Text>

      <Text style={styles.title}>Punjab College LMS</Text>

      <Text style={styles.subtitle}>
        Learning Management System
      </Text>

      <ActivityIndicator
        size="large"
        color="#FFD54F"
        style={{marginTop:40}}
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor:'#0A4FA3',
    justifyContent:'center',
    alignItems:'center',
  },

  logo:{
    fontSize:80,
    marginBottom:20,
  },

  title:{
    fontSize:32,
    color:'#fff',
    fontWeight:'bold',
  },

  subtitle:{
    fontSize:18,
    color:'#fff',
    marginTop:10,
  },
});