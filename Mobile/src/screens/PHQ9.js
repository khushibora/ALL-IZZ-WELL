import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const PHQ9 = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>PHQ-9 Depression Test</Text>
        <Text style={styles.description}>
          Patient Health Questionnaire - 9 item depression screening test.
        </Text>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>📊 PHQ-9 test interface coming soon...</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#636E72',
    marginBottom: 30,
  },
  placeholder: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  placeholderText: {
    fontSize: 18,
    color: '#636E72',
    textAlign: 'center',
  },
});

export default PHQ9;

