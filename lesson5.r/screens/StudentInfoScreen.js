import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StudentInfoScreen = () => {
  // Requirement: Use const for name parts
  const firstName = "Jon";
  const surname = "Behra";

  // Requirement: Use let to build the full name
  let fullName = firstName + " " + surname;

  // Additional personal fields
  const birthday = "January 27, 2009";
  const city = "Prishtinë";
  const grade = "Grade 11";

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Personal Info</Text>
      
      <View style={styles.infoBox}>
        <Text style={styles.label}>Full Name:</Text>
        <Text style={styles.value}>{fullName}</Text>
        
        <Text style={styles.label}>Birthday:</Text>
        <Text style={styles.value}>{birthday}</Text>
        
        <Text style={styles.label}>City:</Text>
        <Text style={styles.value}>{city}</Text>
        
        <Text style={styles.label}>Class:</Text>
        <Text style={styles.value}>{grade}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  infoBox: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginTop: 10,
    fontWeight: '600',
  },
  value: {
    fontSize: 18,
    color: '#000',
  },
});

export default StudentInfoScreen;