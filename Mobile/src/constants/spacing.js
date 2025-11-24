/**
 * Spacing System
 * Consistent spacing using 4px base unit
 */

export const Spacing = {
  // Base spacing units (4px increments)
  xs: 4,        // 4px
  sm: 8,        // 8px
  md: 12,       // 12px
  base: 16,     // 16px
  lg: 20,       // 20px
  xl: 24,       // 24px
  '2xl': 32,    // 32px
  '3xl': 40,    // 40px
  '4xl': 48,    // 48px
  '5xl': 64,    // 64px
  
  // Common spacing patterns
  cardPadding: 18,
  screenPadding: 20,
  sectionSpacing: 24,
  cardSpacing: 16,
  
  // Border radius
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 9999,
  },
  
  // Shadows
  shadow: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 4,
    },
  },
};

export default Spacing;

