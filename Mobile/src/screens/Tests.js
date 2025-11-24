import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const Tests = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Mental Health Tests</Text>
        <Text style={styles.description}>
          Take standardized mental health screening tests to assess your well-being.
        </Text>
        
        <View style={styles.testCard}>
          <Text style={styles.testTitle}>PHQ-9</Text>
          <Text style={styles.testDescription}>
            Patient Health Questionnaire - 9 item depression screening test
          </Text>
          <TouchableOpacity
            style={styles.testButton}
            onPress={() => navigation.navigate('PHQ9')}
          >
            <Text style={styles.testButtonText}>Take Test</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.testCard}>
          <Text style={styles.testTitle}>GAD-7</Text>
          <Text style={styles.testDescription}>
            Generalized Anxiety Disorder 7-item scale for anxiety screening
          </Text>
          <TouchableOpacity
            style={styles.testButton}
            onPress={() => navigation.navigate('GAD7')}
          >
            <Text style={styles.testButtonText}>Take Test</Text>
          </TouchableOpacity>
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
  testCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  testTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 8,
  },
  testDescription: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 15,
    lineHeight: 20,
  },
  testButton: {
    backgroundColor: '#6B73FF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
  },
  testButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Tests;

