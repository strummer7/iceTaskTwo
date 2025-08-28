 // Import necessary components
import React from 'react';
import { StyleSheet, Text, View, Button, Alert, FlatList, Image } from 'react-native';

const App = () => {
  // Define keyboard parts data
  const keyboardParts = [
    { key: 'lasagna' },
    { key: 'ice cream' },
    { key: 'chicken and rice' },
    { key: 'toasted cheese' },
    { key: 'orange and banana' },
  ];

  // Function to handle button press
  const showAlert = () => {
    Alert.alert('Button Pressed!', 'You pressed the Click Me button.');
  };

  // Render the component
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Food App</Text>
      <Text style={styles.subtitle}>
      </Text>
      <Image
        source={{ uri: 'https://i.pinimg.com/736x/86/db/8d/86db8d2e81d85f39994301f34b0fd5c4.jpg' }} // Use a valid image URL
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.description}>
      </Text>
      <Text style={styles.partsTitle}>Food Options</Text>
      <FlatList
        data={keyboardParts}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Text style={styles.part}>{item.key}</Text>
        )}
      />
      <Button title="SEND A LIKE" onPress={showAlert} />
      <Text style={styles.bottomText}>
      </Text>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#ffffffff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 200,
    marginBottom: 10,
  },
  description: {
    textAlign: 'center',
    marginBottom: 20,
  },
  partsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  part: {
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 5,
    marginVertical: 5,
    textAlign: 'center',
    width: '100%',
  },
  bottomText: {
    textAlign: 'center',
    marginTop: 20,
  },
});

// Export the App component
export default App;

