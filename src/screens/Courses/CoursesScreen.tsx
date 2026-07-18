import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const CoursesScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>📚 My Courses</Text>
    </View>
  );
};

export default CoursesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FB',
  },

  text: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0A4FA3',
  },
});