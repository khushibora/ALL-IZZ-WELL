# 🚀 Quick Start: Build Mood Tracking Feature

## Start Here! Build MoodLogs First

Mood tracking is the simplest feature that provides immediate value. Let's build it step by step.

---

## Step 1: Install Required Libraries

```bash
cd Mobile
npm install react-native-calendars react-native-chart-kit react-native-svg date-fns
```

---

## Step 2: Create Storage Service

Create `src/services/storage.js`:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  MOOD_LOGS: '@mood_logs',
  JOURNAL_ENTRIES: '@journal_entries',
  TEST_RESULTS: '@test_results',
};

// Mood Logs Storage
export const MoodStorage = {
  // Save a mood log
  saveMoodLog: async (moodLog) => {
    try {
      const existingLogs = await MoodStorage.getMoodLogs();
      const updatedLogs = [...existingLogs, moodLog];
      await AsyncStorage.setItem(STORAGE_KEYS.MOOD_LOGS, JSON.stringify(updatedLogs));
      return true;
    } catch (error) {
      console.error('Error saving mood log:', error);
      return false;
    }
  },

  // Get all mood logs
  getMoodLogs: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.MOOD_LOGS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting mood logs:', error);
      return [];
    }
  },

  // Get mood log for specific date
  getMoodLogByDate: async (date) => {
    try {
      const logs = await MoodStorage.getMoodLogs();
      return logs.find(log => log.date === date) || null;
    } catch (error) {
      console.error('Error getting mood log by date:', error);
      return null;
    }
  },

  // Update existing mood log
  updateMoodLog: async (date, updatedLog) => {
    try {
      const logs = await MoodStorage.getMoodLogs();
      const index = logs.findIndex(log => log.date === date);
      if (index !== -1) {
        logs[index] = { ...logs[index], ...updatedLog };
        await AsyncStorage.setItem(STORAGE_KEYS.MOOD_LOGS, JSON.stringify(logs));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating mood log:', error);
      return false;
    }
  },

  // Delete mood log
  deleteMoodLog: async (date) => {
    try {
      const logs = await MoodStorage.getMoodLogs();
      const filteredLogs = logs.filter(log => log.date !== date);
      await AsyncStorage.setItem(STORAGE_KEYS.MOOD_LOGS, JSON.stringify(filteredLogs));
      return true;
    } catch (error) {
      console.error('Error deleting mood log:', error);
      return false;
    }
  },

  // Get mood streak
  getMoodStreak: async () => {
    try {
      const logs = await MoodStorage.getMoodLogs();
      if (logs.length === 0) return 0;

      const sortedLogs = logs.sort((a, b) => new Date(b.date) - new Date(a.date));
      let streak = 0;
      const today = new Date().toISOString().split('T')[0];

      for (let i = 0; i < sortedLogs.length; i++) {
        const logDate = sortedLogs[i].date;
        const expectedDate = new Date();
        expectedDate.setDate(expectedDate.getDate() - i);
        const expectedDateStr = expectedDate.toISOString().split('T')[0];

        if (logDate === expectedDateStr) {
          streak++;
        } else {
          break;
        }
      }

      return streak;
    } catch (error) {
      console.error('Error calculating streak:', error);
      return 0;
    }
  },
};

export default MoodStorage;
```

---

## Step 3: Create Mood Selector Component

Create `src/components/MoodSelector.js`:

```javascript
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '../constants/colors';
import Spacing from '../constants/spacing';

const moods = [
  { emoji: '😊', label: 'Great', value: 5, color: Colors.moodExcellent },
  { emoji: '🙂', label: 'Good', value: 4, color: Colors.moodGood },
  { emoji: '😐', label: 'Okay', value: 3, color: Colors.moodOkay },
  { emoji: '😟', label: 'Bad', value: 2, color: Colors.moodBad },
  { emoji: '😢', label: 'Terrible', value: 1, color: Colors.moodTerrible },
];

const MoodSelector = ({ selectedMood, onSelectMood }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>How are you feeling today?</Text>
      <View style={styles.moodsContainer}>
        {moods.map((mood) => (
          <TouchableOpacity
            key={mood.value}
            style={[
              styles.moodButton,
              selectedMood === mood.value && styles.selectedMood,
              selectedMood === mood.value && { backgroundColor: `${mood.color}20` },
            ]}
            onPress={() => onSelectMood(mood.value)}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text style={styles.labelText}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xl,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: Spacing.base,
    textAlign: 'center',
  },
  moodsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  moodButton: {
    alignItems: 'center',
    padding: Spacing.base,
    borderRadius: Spacing.radius.lg,
    minWidth: 80,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedMood: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  emoji: {
    fontSize: 40,
    marginBottom: Spacing.sm,
  },
  labelText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});

export default MoodSelector;
```

---

## Step 4: Build MoodLogs Screen

Update `src/screens/MoodLogs.js`:

```javascript
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { format } from 'date-fns';
import MoodSelector from '../components/MoodSelector';
import MoodStorage from '../services/storage';
import Colors from '../constants/colors';
import Typography from '../constants/typography';
import Spacing from '../constants/spacing';

const MoodLogs = ({ navigation }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [todayLog, setTodayLog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodayLog();
  }, []);

  const loadTodayLog = async () => {
    try {
      const today = format(new Date(), 'yyyy-MM-dd');
      const log = await MoodStorage.getMoodLogByDate(today);
      if (log) {
        setTodayLog(log);
        setSelectedMood(log.mood);
        setNote(log.note || '');
      }
    } catch (error) {
      console.error('Error loading today log:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!selectedMood) {
      Alert.alert('Please Select', 'Please select how you\'re feeling today.');
      return;
    }

    try {
      const today = format(new Date(), 'yyyy-MM-dd');
      const moodLog = {
        date: today,
        mood: selectedMood,
        note: note.trim(),
        timestamp: new Date().toISOString(),
      };

      // Check if log exists for today
      const existingLog = await MoodStorage.getMoodLogByDate(today);
      
      if (existingLog) {
        await MoodStorage.updateMoodLog(today, moodLog);
        Alert.alert('Updated!', 'Your mood log has been updated.');
      } else {
        await MoodStorage.saveMoodLog(moodLog);
        Alert.alert('Saved!', 'Your mood has been logged successfully. Keep it up! 💪');
      }

      setTodayLog(moodLog);
    } catch (error) {
      console.error('Error saving mood log:', error);
      Alert.alert('Error', 'Failed to save mood log. Please try again.');
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Mood Logs</Text>
        <Text style={styles.description}>
          Track your daily mood to understand patterns and improve your wellbeing.
        </Text>

        <View style={styles.card}>
          <MoodSelector
            selectedMood={selectedMood}
            onSelectMood={setSelectedMood}
          />

          <Text style={styles.label}>Add a note (optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="How are you feeling? What's on your mind?"
            placeholderTextColor={Colors.textTertiary}
            value={note}
            onChangeText={setNote}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={[
              styles.saveButton,
              !selectedMood && styles.saveButtonDisabled,
            ]}
            onPress={handleSave}
            disabled={!selectedMood}
          >
            <Text style={styles.saveButtonText}>
              {todayLog ? 'Update Mood' : 'Save Mood'}
            </Text>
          </TouchableOpacity>

          {todayLog && (
            <Text style={styles.savedText}>
              ✓ Saved at {format(new Date(todayLog.timestamp), 'h:mm a')}
            </Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    ...Typography.styles.body,
    color: Colors.textSecondary,
  },
  content: {
    padding: Spacing.screenPadding,
  },
  title: {
    ...Typography.styles.h1,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  description: {
    ...Typography.styles.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Spacing.radius.lg,
    padding: Spacing.xl,
    ...Spacing.shadow.md,
  },
  label: {
    ...Typography.styles.h3,
    fontSize: 16,
    color: Colors.textPrimary,
    marginTop: Spacing.base,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: Spacing.radius.md,
    padding: Spacing.base,
    ...Typography.styles.body,
    color: Colors.textPrimary,
    minHeight: 100,
    borderWidth: 1,
    borderColor: Colors.divider,
    marginBottom: Spacing.base,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    borderRadius: Spacing.radius.md,
    padding: Spacing.base,
    alignItems: 'center',
    marginTop: Spacing.base,
    ...Spacing.shadow.sm,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    ...Typography.styles.button,
    color: Colors.textOnPrimary,
  },
  savedText: {
    ...Typography.styles.caption,
    color: Colors.successDark,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});

export default MoodLogs;
```

---

## Step 5: Test It!

1. Run the app:
   ```bash
   npm start
   ```

2. Navigate to Mood Logs from dashboard

3. Select a mood and save it

4. Check AsyncStorage:
   - The mood should persist even after app restart

---

## Step 6: Next Enhancements

After basic mood logging works:

1. ✅ Add mood history list (last 7/30 days)
2. ✅ Add mood calendar view
3. ✅ Add mood statistics/trends
4. ✅ Add streak counter to dashboard
5. ✅ Add mood insights ("You're happier on weekends")

---

## 🎯 What You've Built

✅ Mood selection UI  
✅ Save mood to local storage  
✅ Update existing mood log  
✅ Add notes to mood log  
✅ Persistent storage (survives app restart)  

**Time Spent:** ~2-3 hours  
**Value Created:** High! Users can now track their mood daily.

---

## 🚀 Next: Build Journal Feature

After mood tracking works, build the Journal feature next. It's a natural extension!

See `DEVELOPMENT_ROADMAP.md` for the full plan.

