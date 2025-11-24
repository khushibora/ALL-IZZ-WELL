import React from 'react';
import { Dimensions } from "react-native";
const { width } = Dimensions.get("window");


import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import CardItem from '../components/CardItem';



const StudentDashboard = ({ navigation }) => {
  // Get current time for greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };


  return (
    <View style={styles.container}>
  
      {/* Curved Header */}
      <View style={styles.curvedHeader}>
        <Image
          source={require('../../assets/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
      
        {/* Daily Suggestion Card */}
        <View style={styles.suggestionCard}>
          <View style={styles.suggestionHeader}>
            <Text style={styles.suggestionIcon}>💡</Text>
            <Text style={styles.suggestionTitle}>Daily Suggestion</Text>
          </View>
          <Text style={styles.suggestionText}>
            Take a moment today to practice deep breathing exercises. Find a quiet space and breathe in for 4 counts, hold for 4, and exhale for 4.
          </Text>
        </View>

        {/* Quick Access Section */}
        <Text style={styles.sectionTitle}>Quick Access</Text>

        {/* Row 1: Mood Logs & Journal */}
        <View style={styles.cardRow}>
          <View style={styles.halfCard}>
            <CardItem
              title="Mood Logs"
              description="Track your daily mood"
              icon="😊"
              color="#6B73FF"
              onPress={() => navigation.navigate('MoodLogs')}
            />
          </View>
          <View style={styles.halfCard}>
            <CardItem
              title="Journal"
              description="Express your thoughts"
              icon="📝"
              color="#FF6B9D"
              onPress={() => navigation.navigate('Journal')}
            />
          </View>
        </View>

        {/* Counselor Card with Preference */}
        <View style={styles.counselorCard}>
          <CardItem
            title="Counselor"
            description="Talk to a professional counselor"
            icon="💬"
            color="#FFB84D"
            onPress={() => navigation.navigate('Counselor')}
          >
            <Text style={styles.preferenceLabel}>Preference:</Text>
            <View style={styles.preferenceButtons}>
              <TouchableOpacity style={[styles.preferenceButton, { marginRight: 8 }]}>
                <Text style={styles.preferenceButtonText}>👨 Male</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.preferenceButton}>
                <Text style={styles.preferenceButtonText}>👩 Female</Text>
              </TouchableOpacity>
            </View>
          </CardItem>
        </View>

        {/* Row 2: AI Chatbot & Community */}
        <View style={styles.cardRow}>
          <View style={styles.halfCard}>
            <CardItem
              title="AI Chatbot"
              description="Get instant support"
              icon="🤖"
              color="#4ECDC4"
              onPress={() => navigation.navigate('Chatbot')}
            />
          </View>
          <View style={styles.halfCard}>
            <CardItem
              title="Community"
              description="Connect with others"
              icon="👥"
              color="#95E1D3"
              onPress={() => navigation.navigate('Community')}
            />
          </View>
        </View>

        {/* Tests Section */}
        <Text style={styles.sectionTitle}>Mental Health Tests</Text>
        <View style={styles.testsContainer}>
          <View style={styles.testCard}>
            <CardItem
              title="PHQ-9"
              description="Depression screening test"
              icon="📊"
              color="#A8E6CF"
              onPress={() => navigation.navigate('PHQ9')}
            />
          </View>
          <View style={styles.testCard}>
            <CardItem
              title="GAD-7"
              description="Anxiety screening test"
              icon="📋"
              color="#C7CEEA"
              onPress={() => navigation.navigate('GAD7')}
            />
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8fbc8f'
  },
//curvedHeader styles
  curvedHeader: {
  width: width,               // full screen width
  height: width / 5,          // half width = semicircle height
  backgroundColor: "#5C2E0B",
  borderBottomLeftRadius: width/2,
  borderBottomRightRadius: width/2,
  overflow: "hidden",         // keeps shape clean
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "center",
},

//styles for logo
logoContainer: {
  position: 'absolute',
  bottom: -40, // pushes the logo down over the curve
  alignSelf: 'center',
  backgroundColor: '#ffffff', // white background circle
  width: 80,
  height: 80,
  borderRadius: 40,
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 5, // shadow for Android
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.3,
  shadowRadius: 4,
},

logo: {
  width: 300,
  height: 300,
  resizeMode: 'contain',
},


headerTitle: {
  color: 'white',
  fontSize: 20,
  fontWeight: 'bold',
},

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  suggestionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#6B73FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  suggestionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  suggestionIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  suggestionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  suggestionText: {
    fontSize: 14,
    color: '#636E72',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 15,
    marginTop: 5,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  halfCard: {
    width: '48%',
  },
  counselorCard: {
    marginBottom: 15,
  },
  preferenceLabel: {
    fontSize: 12,
    color: '#636E72',
    marginBottom: 8,
    fontWeight: '500',
  },
  preferenceButtons: {
    flexDirection: 'row',
  },
  preferenceButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  preferenceButtonText: {
    fontSize: 12,
    color: '#636E72',
    fontWeight: '500',
  },
  testsContainer: {
    marginBottom: 0,
  },
  testCard: {
    marginBottom: 12,
  },
  bottomSpacer: {
    height: 30,
  },
});

export default StudentDashboard;

