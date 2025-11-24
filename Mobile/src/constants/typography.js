/**
 * Typography System
 * Mental Health App - Readable, calming typography
 */

export const Typography = {
  // Font Families (Use system defaults for best performance)
  fontFamily: {
    regular: 'System',           // SF Pro on iOS, Roboto on Android
    medium: 'System',            // Medium weight
    bold: 'System',              // Bold weight
  },
  
  // Font Sizes
  sizes: {
    xs: 10,                      // Extra small - Captions
    sm: 12,                      // Small - Secondary text
    base: 14,                    // Base - Body text
    lg: 16,                      // Large - Emphasized body
    xl: 18,                      // Extra large - Section headers
    '2xl': 20,                   // 2X Large - Card titles
    '3xl': 24,                   // 3X Large - Page titles
    '4xl': 28,                   // 4X Large - Hero text
    '5xl': 32,                   // 5X Large - Large headings
  },
  
  // Line Heights (for readability)
  lineHeights: {
    tight: 1.2,                  // Headings
    normal: 1.4,                 // Body text
    relaxed: 1.6,                // Long form content
    loose: 1.8,                  // Very readable
  },
  
  // Font Weights
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  // Text Styles (Pre-defined combinations)
  styles: {
    h1: {
      fontSize: 32,
      fontWeight: '700',
      lineHeight: 1.2,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 24,
      fontWeight: '600',
      lineHeight: 1.3,
      letterSpacing: -0.3,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 1.4,
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 1.6,
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 1.5,
    },
    caption: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 1.4,
    },
    button: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 1.4,
      letterSpacing: 0.5,
    },
  },
};

export default Typography;

