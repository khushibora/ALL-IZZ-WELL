import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'MOOD_LOGS';

export async function saveMoodLog(newLog) {
  try {
    const logs = await getMoodLogs();
    const updatedLogs = logs.filter(l => l.date !== newLog.date);
    updatedLogs.unshift(newLog);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLogs));
  } catch (error) {
    console.log("Error saving mood:", error);
  }
}

export async function getMoodLogs() {
  try {
    const logs = await AsyncStorage.getItem(STORAGE_KEY);
    return logs ? JSON.parse(logs) : [];
  } catch (error) {
    console.log("Error loading mood:", error);
    return [];
  }
}
