# UI Implementation Guide - Quick Reference

## 🎨 Using the Color Constants

```javascript
import Colors from './src/constants/colors';

// Usage in styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
  },
  button: {
    backgroundColor: Colors.primary,
  },
  text: {
    color: Colors.textPrimary,
  },
  moodCard: {
    borderLeftColor: Colors.moodGood,
  },
});
```

## 📝 Using Typography Constants

```javascript
import Typography from './src/constants/typography';

const styles = StyleSheet.create({
  heading: {
    fontSize: Typography.sizes['3xl'],
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.lineHeights.tight,
  },
  body: {
    ...Typography.styles.body,
  },
});
```

## 📏 Using Spacing Constants

```javascript
import Spacing from './src/constants/spacing';

const styles = StyleSheet.create({
  container: {
    padding: Spacing.screenPadding,
    marginBottom: Spacing.cardSpacing,
    borderRadius: Spacing.radius.lg,
  },
  card: {
    ...Spacing.shadow.md,
  },
});
```

## 🎯 Recommended Component Patterns

### 1. Enhanced Button Component

```javascript
// src/components/PrimaryButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Colors from '../constants/colors';
import Spacing from '../constants/spacing';
import Typography from '../constants/typography';

const PrimaryButton = ({ title, onPress, disabled = false, variant = 'primary' }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === 'secondary' && styles.secondary,
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    borderRadius: Spacing.radius.md,
    padding: Spacing.base,
    alignItems: 'center',
    ...Spacing.shadow.md,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    ...Typography.styles.button,
    color: Colors.textOnPrimary,
  },
});
```

### 2. Empty State Component

```javascript
// src/components/EmptyState.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../constants/colors';
import Typography from '../constants/typography';

const EmptyState = ({ icon, title, description, action }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
      {action && action}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  icon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    ...Typography.styles.h3,
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    ...Typography.styles.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
```

### 3. Progress Indicator

```javascript
// src/components/CircularProgress.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Svg, Circle } from 'react-native-svg';

const CircularProgress = ({ progress, size = 80, strokeWidth = 8, color }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {/* Background circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E0E0E0"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <Text style={styles.percentage}>{progress}%</Text>
    </View>
  );
};
```

## 🎭 Animation Patterns

### Smooth Transitions

```javascript
import { Animated } from 'react-native';

// Fade in animation
const fadeAnim = React.useRef(new Animated.Value(0)).current;

React.useEffect(() => {
  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 300,
    useNativeDriver: true,
  }).start();
}, []);

<Animated.View style={{ opacity: fadeAnim }}>
  {/* Content */}
</Animated.View>
```

### Scale Animation (for buttons)

```javascript
const scaleAnim = React.useRef(new Animated.Value(1)).current;

const handlePressIn = () => {
  Animated.spring(scaleAnim, {
    toValue: 0.95,
    useNativeDriver: true,
  }).start();
};

const handlePressOut = () => {
  Animated.spring(scaleAnim, {
    toValue: 1,
    useNativeDriver: true,
  }).start();
};
```

## 🔔 Toast Notification Pattern

```javascript
// src/components/Toast.js
import React, { useEffect } from 'react';
import { Animated, View, Text, StyleSheet } from 'react-native';

const Toast = ({ message, type = 'info', visible, onHide }) => {
  const translateY = React.useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start();

      setTimeout(() => {
        Animated.spring(translateY, {
          toValue: -100,
          useNativeDriver: true,
        }).start(() => onHide && onHide());
      }, 3000);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY }] }]}>
      <Text style={styles.message}>{message}</Text>
    </Animated.View>
  );
};
```

## 📊 Chart/Visualization Patterns

### Simple Progress Bar

```javascript
const ProgressBar = ({ progress, color, height = 8 }) => {
  return (
    <View style={[styles.container, { height }]}>
      <Animated.View
        style={[
          styles.progress,
          {
            width: `${progress}%`,
            backgroundColor: color,
            height,
          },
        ]}
      />
    </View>
  );
};
```

## 🎯 Best Practices Checklist

### Accessibility
- [ ] All interactive elements are at least 44x44px
- [ ] Color contrast ratio meets WCAG AA (4.5:1)
- [ ] Text is readable at 16px minimum
- [ ] Touch targets are well-spaced
- [ ] Screen reader labels are provided

### Performance
- [ ] Use native driver for animations
- [ ] Implement FlatList for long lists
- [ ] Lazy load images
- [ ] Debounce input handlers
- [ ] Memoize expensive calculations

### UX
- [ ] Loading states for async operations
- [ ] Error states with recovery actions
- [ ] Empty states with helpful guidance
- [ ] Success feedback for actions
- [ ] Smooth transitions between screens

### Design Consistency
- [ ] Use color constants consistently
- [ ] Maintain consistent spacing
- [ ] Follow typography scale
- [ ] Consistent border radius
- [ ] Unified shadow styles

