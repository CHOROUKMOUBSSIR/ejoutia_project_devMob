// src/utils/theme.ts
// Design tokens pour e-joutia — marché de seconde main marocain

export const colors = {
  // Primaire — orange chaleureux (souks, épices)
  primary: '#E8651A',
  primaryLight: '#FDF0E8',
  primaryDark: '#C4510F',

  // Secondaire — vert olive (naturel, confiance)
  secondary: '#5C7A3E',
  secondaryLight: '#EBF2E4',

  // Favoris — rouge corail chaud
  heart: '#E8392A',
  heartLight: '#FDE8E6',

  // Neutres
  surface: '#FFFFFF',
  background: '#F7F4EF',   // crème légèrement chaude
  card: '#FFFFFF',
  border: '#E8E4DC',
  borderLight: '#F2EFE9',

  // Textes
  textPrimary: '#1A1612',
  textSecondary: '#6B6259',
  textTertiary: '#A89F95',
  textOnPrimary: '#FFFFFF',

  // États
  success: '#2D7A4F',
  error: '#C0392B',

  // Badges
  badgeNew: '#E8651A',
  badgeGood: '#2D7A4F',
  badgeFair: '#8B6914',

  // Overlay
  overlay: 'rgba(26, 22, 18, 0.5)',
};

export const typography = {
  // Tailles
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 30,

  // Poids
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 999,
};

export const shadows = {
  sm: {
    shadowColor: '#1A1612',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#1A1612',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 8,
    elevation: 4,
  },
};
