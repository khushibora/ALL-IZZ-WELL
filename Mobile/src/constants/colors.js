/**
 * Mental Health App Color Palette
 * Calm, safe, positive colors for student wellbeing app
 */

export const Colors = {
  // Primary Palette - Soft Blues & Purples (Recommended)
  primary: '#6B73FF',        // Soft indigo - Trust, calmness
  primaryLight: '#8A91FF',   // Lighter variant
  primaryDark: '#5A61E8',    // Darker variant
  
  // Secondary Palette
  secondary: '#95E1D3',      // Mint green - Freshness, growth
  secondaryLight: '#B8F0E6',
  secondaryDark: '#72C4B8',
  
  // Accent Colors
  accent: '#F38181',         // Coral - Warmth, care
  accentLight: '#FFA5A5',
  accentDark: '#E06B6B',
  
  // Neutral Colors
  background: '#F8F9FA',     // Soft white - Background
  surface: '#FFFFFF',        // Pure white - Cards
  divider: '#E0E0E0',        // Light gray - Dividers
  
  // Text Colors
  textPrimary: '#2D3436',    // Dark gray - Primary text
  textSecondary: '#636E72',  // Medium gray - Secondary text
  textTertiary: '#9B9B9B',   // Light gray - Placeholder
  textOnPrimary: '#FFFFFF',  // White - Text on primary colors
  
  // Status Colors (Soft, not alarming)
  success: '#A8E6CF',        // Light green - Positive feedback
  successDark: '#7ED4A8',
  warning: '#FFD3A5',        // Soft orange - Gentle alerts
  warningDark: '#FFB870',
  info: '#B8D4F0',           // Soft blue - Information
  infoDark: '#8DB8E8',
  
  // Mood Colors (for mood tracking)
  moodExcellent: '#4ECDC4',  // Teal - Great mood
  moodGood: '#95E1D3',       // Mint - Good mood
  moodOkay: '#FFEAA7',       // Yellow - Okay mood
  moodBad: '#FFB3BA',        // Light pink - Bad mood
  moodTerrible: '#DDA0DD',   // Light purple - Terrible mood
  
  // Activity Colors
  meditation: '#B19CD9',     // Lavender - Meditation
  journaling: '#FF6B9D',     // Pink - Journaling
  exercise: '#4ECDC4',       // Teal - Exercise
  sleep: '#6B73FF',          // Indigo - Sleep
  social: '#95E1D3',         // Mint - Social
  
  // Shadow Colors (for depth)
  shadow: 'rgba(0, 0, 0, 0.08)',
  shadowMedium: 'rgba(0, 0, 0, 0.12)',
  shadowStrong: 'rgba(0, 0, 0, 0.16)',
  
  // Gradient Colors
  gradients: {
    primary: ['#6B73FF', '#8A91FF'],
    secondary: ['#95E1D3', '#B8F0E6'],
    sunset: ['#FFD3A5', '#FFB3BA'],
    ocean: ['#4ECDC4', '#95E1D3'],
  },
};

// Alternative Palettes (for theme switching)
export const ColorPalettes = {
  // Default - Soft Blues & Purples
  default: Colors,
  
  // Warm - Earthy Tones
  warm: {
    primary: '#7B8A95',
    secondary: '#A8C4A2',
    accent: '#D4A574',
    background: '#F5F7F6',
    // ... other colors adjusted for warm theme
  },
  
  // Pastel - Soft Pastels
  pastel: {
    primary: '#B19CD9',
    secondary: '#FFD1DC',
    accent: '#FFE5B4',
    background: '#FFF9F5',
    // ... other colors adjusted for pastel theme
  },
};

export default Colors;

