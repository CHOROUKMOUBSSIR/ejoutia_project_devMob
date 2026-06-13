// src/components/favorites/HeartButton.tsx
import React, { useRef } from 'react';
import {
  TouchableWithoutFeedback,
  StyleSheet,
  ViewStyle,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../utils/theme';

interface HeartButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
  size?: number;
  style?: ViewStyle;
  variant?: 'card' | 'detail';
}

export const HeartButton: React.FC<HeartButtonProps> = ({
  isFavorite,
  onToggle,
  size = 22,
  style,
  variant = 'card',
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.4,
        useNativeDriver: true,
        speed: 50,
        bounciness: 8,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 20,
        bounciness: 4,
      }),
    ]).start();
    onToggle();
  };

  const isCardVariant = variant === 'card';

  return (
    <TouchableWithoutFeedback
      onPress={handlePress}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Animated.View
        style={[
          styles.container,
          isCardVariant && styles.cardContainer,
          { transform: [{ scale }] },
          style,
        ]}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={size}
          color={
            isFavorite
              ? colors.heart
              : isCardVariant
              ? '#FFFFFF'
              : colors.textSecondary
          }
        />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContainer: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(0,0,0,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
