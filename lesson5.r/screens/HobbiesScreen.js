import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const HobbiesScreen = () => {
  // Requirement 7-C: Array of hobbies with at least 5 items and unique IDs
  const myHobbies = [
    { id: '1', title: 'Coding React Native' },
    { id: '2', title: 'Photography' },
    { id: '3', title: 'Playing Basketball' },
    { id: '4', title: 'Video Games' },
    { id: '5', title: 'Reading Sci-Fi' },
    { id: '6', title: 'Hiking' },
  ];

  // Requirement: renderItem function
  const renderHobby = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>• {item.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Hobbies</Text>
      
      {/* Requirement: FlatList with data, keyExtractor, and renderItem */}
      <FlatList
        data={myHobbies}
        renderItem={renderHobby}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listPadding}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },
  listPadding: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  itemContainer: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#3498db',
  },
  itemText: {
    fontSize: 18,
    color: '#34495e',
  },
});

export default HobbiesScreen;