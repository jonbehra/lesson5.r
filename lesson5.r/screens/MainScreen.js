import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const MainScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Welcome to the Student App</Text>
      <Text style={styles.subtitle}>Select an option below to navigate</Text>
      
      <View style={styles.buttonContainer}>
        <Button 
          title="View Student Info" 
          onPress={() => navigation.navigate('StudentInfo')} 
        />
        <View style={{ marginVertical: 10 }} />
        <Button 
          title="View Hobbies" 
          onPress={() => navigation.navigate('Hobbies')} 
          color="#4CAF50"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  welcomeText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 30,
  },
  buttonContainer: {
    width: '80%',
  }
});

export default MainScreen;