import { View, Text, Slider, TouchableOpacity } from 'react-native';
import { useState } from 'react';

const moods = ['😐', '😌', '😊', '😟', '😢'];

export default function MoodSlider({ value, onChange }) {
  return (
    <View style={{ alignItems: 'center', marginTop: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '80%' }}>
        <Text>😐</Text>
        <Text>😢</Text>
      </View>

      <Slider
        style={{ width: '85%', height: 40 }}
        minimumValue={0}
        maximumValue={4}
        step={1}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor="#ffcc66"
      />

      <Text style={{ fontSize: 40 }}>{moods[value]}</Text>
    </View>
  );
}
