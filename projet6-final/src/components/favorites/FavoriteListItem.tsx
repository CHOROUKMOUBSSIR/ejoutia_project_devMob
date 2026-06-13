// src/components/favorites/FavoriteListItem.tsx
import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FavoriteItem } from '../../utils/types';
import { colors, typography, spacing, radius, shadows } from '../../utils/theme';

interface FavoriteListItemProps {
  item: FavoriteItem;
  onPress: (item: FavoriteItem) => void;
  onRemove: (id: string) => void;
}

const conditionColors: Record<string, string> = {
  'Neuf': colors.badgeNew,
  'Comme neuf': colors.success,
  'Bon état': colors.badgeGood,
  'Correct': colors.badgeFair,
};

export const FavoriteListItem: React.FC<FavoriteListItemProps> = ({
  item,
  onPress,
  onRemove,
}) => {
  // Valeurs animées pour le retrait
  const opacity = useRef(new Animated.Value(1)).current;
  const height = useRef(new Animated.Value(1)).current; // 1 = scale normal, 0 = collapsed
  const translateX = useRef(new Animated.Value(0)).current;

  const handleRemove = () => {
    Alert.alert(
      'Retirer des favoris',
      `Retirer "${item.title}" de vos favoris ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Retirer',
          style: 'destructive',
          onPress: () => {
            // Animation : glisse à droite + disparaît
            Animated.parallel([
              Animated.timing(translateX, {
                toValue: 300,
                duration: 280,
                useNativeDriver: true,
              }),
              Animated.timing(opacity, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
              }),
            ]).start(() => {
              onRemove(item.id);
            });
          },
        },
      ]
    );
  };

  // Format de la date de sauvegarde
  const savedDate = new Date(item.savedAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
  });

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity,
          transform: [{ translateX }],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.container}
        onPress={() => onPress(item)}
        activeOpacity={0.85}
      >
        {/* Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={[styles.conditionBadge, { backgroundColor: conditionColors[item.condition] }]}>
            <Text style={styles.conditionText}>{item.condition}</Text>
          </View>
        </View>

        {/* Infos */}
        <View style={styles.info}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>

          <Text style={styles.price}>
            {item.price.toLocaleString('fr-MA')} {item.currency}
          </Text>

          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={11} color={colors.textTertiary} />
            <Text style={styles.meta}>{item.location} · {item.distance} km</Text>
          </View>

          <View style={styles.savedRow}>
            <Ionicons name="bookmark-outline" size={11} color={colors.primary} />
            <Text style={styles.savedText}>Sauvegardé le {savedDate}</Text>
          </View>
        </View>

        {/* Bouton retirer */}
        <TouchableOpacity
          style={styles.removeButton}
          onPress={handleRemove}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="heart" size={22} color={colors.heart} />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xs,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  imageWrapper: {
    width: 100,
    height: 110,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  conditionBadge: {
    position: 'absolute',
    bottom: spacing.xs,
    left: spacing.xs,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  conditionText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '600',
  },
  info: {
    flex: 1,
    padding: spacing.md,
    gap: 3,
    justifyContent: 'center',
  },
  category: {
    fontSize: typography.xs,
    color: colors.primary,
    fontWeight: typography.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: typography.sm,
    fontWeight: typography.medium,
    color: colors.textPrimary,
    lineHeight: 17,
  },
  price: {
    fontSize: typography.md,
    fontWeight: typography.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  meta: {
    fontSize: typography.xs,
    color: colors.textTertiary,
  },
  savedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  savedText: {
    fontSize: typography.xs,
    color: colors.primary,
  },
  removeButton: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.heartLight,
  },
});
