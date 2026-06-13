// src/components/common/ProductCard.tsx
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HeartButton } from '../favorites/HeartButton';
import { useFavorites } from '../../hooks/useFavorites';
import { Product } from '../../utils/types';
import { colors, typography, spacing, radius, shadows } from '../../utils/theme';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
  // Mode grille (2 colonnes) ou liste
  layout?: 'grid' | 'list';
}

const conditionColors: Record<string, string> = {
  'Neuf': colors.badgeNew,
  'Comme neuf': colors.success,
  'Bon état': colors.badgeGood,
  'Correct': colors.badgeFair,
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  layout = 'grid',
}) => {
  const { isFavorite, toggle } = useFavorites();
  const favorite = isFavorite(product.id);

  const isGrid = layout === 'grid';

  return (
    <TouchableOpacity
      style={[styles.container, isGrid ? styles.gridContainer : styles.listContainer]}
      onPress={() => onPress(product)}
      activeOpacity={0.88}
    >
      {/* Image */}
      <View style={[styles.imageWrapper, isGrid ? styles.gridImageWrapper : styles.listImageWrapper]}>
        <Image
          source={{ uri: product.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
        {/* Badge condition */}
        <View style={[styles.conditionBadge, { backgroundColor: conditionColors[product.condition] }]}>
          <Text style={styles.conditionText}>{product.condition}</Text>
        </View>
        {/* Bouton cœur */}
        <View style={styles.heartPosition}>
          <HeartButton
            isFavorite={favorite}
            onToggle={() => toggle(product)}
            size={18}
            variant="card"
          />
        </View>
      </View>

      {/* Infos */}
      <View style={[styles.info, isGrid ? styles.gridInfo : styles.listInfo]}>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>
            {product.price.toLocaleString('fr-MA')} {product.currency}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={11} color={colors.textTertiary} />
          <Text style={styles.meta}>{product.location}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.meta}>{product.distance} km</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  gridContainer: {
    flex: 1,
    margin: spacing.xs,
  },
  listContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xs,
  },
  imageWrapper: {
    position: 'relative',
  },
  gridImageWrapper: {
    width: '100%',
    height: 160,
  },
  listImageWrapper: {
    width: 110,
    height: 110,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartPosition: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
  conditionBadge: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  conditionText: {
    color: '#FFFFFF',
    fontSize: typography.xs,
    fontWeight: typography.semibold,
  },
  info: {
    padding: spacing.md,
  },
  gridInfo: {
    gap: 4,
  },
  listInfo: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  title: {
    fontSize: typography.sm,
    fontWeight: typography.medium,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: typography.md,
    fontWeight: typography.bold,
    color: colors.primary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  meta: {
    fontSize: typography.xs,
    color: colors.textTertiary,
  },
  metaDot: {
    fontSize: typography.xs,
    color: colors.textTertiary,
  },
});
