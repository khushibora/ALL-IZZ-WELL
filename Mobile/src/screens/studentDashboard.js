import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function studentDashboard() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#bcdcb8" />
      
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.back} accessibilityLabel="Back">
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="cover"
          />

          <TouchableOpacity style={styles.langPill}>
            <Text style={styles.langText}>English ▾</Text>
          </TouchableOpacity>
        </View>

        {/* Title part */}
        <View style={styles.titleWrap}>
          <Text style={styles.title}>Student Portal</Text>

          <View style={styles.userRow}>
            <Text style={styles.icon}>🔔</Text>
            <Text style={[styles.icon, { marginLeft: 8 }]}>👤</Text>
            <Text style={styles.username}>Rancho</Text>
          </View>

          <Text style={styles.quote}>
            "The best way out is always through." – Robert Frost
          </Text>
        </View>

        {/* Feature circles */}
        <View style={styles.circlesRow}>
          {['🧠', '📄', '🧘', '✏️'].map((icon, index) => (
            <View key={index} style={styles.circle}>
              <Text style={styles.circleIcon}>{icon}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.circlesCaption}>Personalised inspiring & educational shorts</Text>

        {/* Booking */}
        <View style={styles.bookingWrap}>
          <Text style={styles.bookingText}>
            🔔 Booking <Text style={styles.approved}>approved</Text> by counsellor Dr. Strange
          </Text>
          <TouchableOpacity>
            <Text style={styles.bookingLink}>Click here to see more details</Text>
          </TouchableOpacity>
        </View>

        {/* Grid menu */}
        <View style={styles.grid}>
          {[
            { label: 'Take Test', icon: '📋' },
            { label: 'Mood Track', icon: '🖤' },
            { label: 'Journal', icon: '📓' },
            { label: 'Resources', icon: '💡' },
            { label: 'BuddyBot', icon: '🤖' },
            { label: 'Community', icon: '🤝' },
            { label: 'Counselling & Booking', icon: '📅' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.tile}>
              <Text style={styles.tileIcon}>{item.icon}</Text>
              <Text style={styles.tileLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.sosButton}>
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#e6f6f2' },
  container: { alignItems: 'center', paddingBottom: 30 },
  header: {
    width: '100%',
    height: 140,
    backgroundColor: '#bcdcb8',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingTop: 6,
  },
  back: { position: 'absolute', left: 16, top: 16 },
  backText: { fontSize: 28, fontWeight: '600', color: '#2d4f45' },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: '#729c7f',
    backgroundColor: '#ffffff',
  },
  langPill: {
    position: 'absolute',
    right: 14,
    top: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
  langText: { fontSize: 12, color: '#243b35' },
  titleWrap: { marginTop: 18, alignItems: 'center', width: '90%' },
  title: { fontSize: 28, fontWeight: '800', color: '#153233' },
  userRow: { flexDirection: 'row', marginTop: 6, alignItems: 'center' },
  icon: { fontSize: 18 },
  username: { marginLeft: 8, fontSize: 16, fontWeight: '600', color: '#163c36' },
  quote: { marginTop: 6, textAlign: 'center', color: '#5a6f6a', fontStyle: 'italic' },
  circlesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '85%',
    marginTop: 18,
  },
  circle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#e6f6ef',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#9fbfae',
  },
  circleIcon: { fontSize: 28 },
  circlesCaption: { marginTop: 10, textAlign: 'center', color: '#486b62' },
  bookingWrap: {
    width: '90%',
    marginTop: 18,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#c7dbd3',
  },
  bookingText: { fontWeight: '600', color: '#21433d' },
  approved: { color: '#1c7a32' },
  bookingLink: { marginTop: 6, color: '#0a66ff' },
  grid: {
    width: '90%',
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tile: {
    width: '47%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 18,
    marginVertical: 8,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  tileIcon: { fontSize: 22, marginBottom: 6 },
  tileLabel: { fontSize: 14, fontWeight: '700', color: '#111' },
  sosButton: {
    marginTop: 18,
    backgroundColor: '#9f1b1b',
    paddingVertical: 12,
    paddingHorizontal: 48,
    borderRadius: 10,
  },
  sosText: { color: '#fff', fontSize: 18, fontWeight: '800' },
});