import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  FlatList,
  ActivityIndicator
} from 'react-native';

const movieUrl = "https://reactnative.dev/movies.json";

const App = () => {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetch(movieUrl)
      .then(res => res.json())
      .then(json => {
        setData(json.movies);
        setTitle(json.title);
        setDescription(json.description);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <View>
          <Text style={styles.movieText}>{title}</Text>
          <View style={{ borderBottomWidth: 1.2, marginBottom: 12 }}></View>
          
          <FlatList
            style={{ alignSelf: 'stretch' }}
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
            <View style={{ paddingBottom: 10 }}>
              <Text style={styles.movieText}>
                {item.id},
                {item.title}, 
                {item.releaseYear}
              </Text>
            </View>
            )}
        
          />

          <Text style={styles.description}>{description}</Text>
        </View>
      )}
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

// UI Improvement
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 100,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  movieText: {
    fontSize: 20,
    marginVertical: 5,
    fontWeight: "400",
  },
  title: {
    fontSize: 45,
    fontWeight: 'bold',
  },
  description: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    fontStyle: 'italic',
    fontWeight: '400',
    color: 'gray',
  },
});     

export default App;