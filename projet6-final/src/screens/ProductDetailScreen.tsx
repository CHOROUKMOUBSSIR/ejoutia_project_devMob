// src/screens/ProductDetailScreen.tsx
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HeartButton } from '../components/favorites/HeartButton';
import { useFavorites } from '../hooks/useFavorites';
import { mockProducts } from '../data/mockProducts';
import { colors, typography, spacing, radius, shadows } from '../utils/theme';

// Pour la démo, on affiche le premier produit
// En production : récupérer via navigation params (productId)
const DEMO_PRODUCT = mockProducts[0];

export const ProductDetailScreen: React.FC = () => {
  const { isFavorite, toggle } = useFavorites();
  const product = DEMO_PRODUCT;
  const favorite = isFavorite(product.id);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image hero */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
          {/* Overlay gradient simulé avec une vue semi-transparente */}
          <View style={styles.imageOverlay} />

          {/* Bouton retour */}
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          {/* HeartButton variante detail */}
          <View style={styles.heartButtonPosition}>
            <HeartButton
              isFavorite={favorite}
              onToggle={() => toggle(product)}
              size={24}
              variant="card"
            />
          </View>
        </View>

        {/* Contenu */}
        <View style={styles.content}>
          {/* En-tête prix + titre */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>
              {product.price.toLocaleString('fr-MA')} {product.currency}
            </Text>
            <View style={styles.conditionBadge}>
              <Text style={styles.conditionText}>{product.condition}</Text>
            </View>
          </View>

          <Text style={styles.title}>{product.title}</Text>

          {/* Localisation */}
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.location}>{product.location} · {product.distance} km de vous</Text>
          </View>

          {/* Séparateur */}
          <View style={styles.divider} />

          {/* Vendeur */}
          <View style={styles.sellerRow}>
            <Image source={{ uri: product.sellerAvatar }} style={styles.avatar} />
            <View style={styles.sellerInfo}>
              <Text style={styles.sellerLabel}>Vendeur</Text>
              <Text style={styles.sellerName}>{product.sellerName}</Text>
            </View>
            <TouchableOpacity style={styles.messageButton}>
              <Ionicons name="chatbubble-outline" size={16} color={colors.primary} />
              <Text style={styles.messageText}>Contacter</Text>
            </TouchableOpacity>
          </View>

          {/* Séparateur */}
          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Catégorie */}
          <View style={styles.categoryRow}>
            <Ionicons name="pricetag-outline" size={13} color={colors.textTertiary} />
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Barre du bas */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.favoriteBottomBtn} onPress={() => toggle(product)}>
          <Ionicons
            name={favorite ? 'heart' : 'heart-outline'}
            size={20}
            color={favorite ? colors.heart : colors.textSecondary}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.contactMainBtn}>
          <Text style={styles.contactMainText}>Faire une offre</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageContainer: {
    height: 320,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  backButton: {
    position: 'absolute',
    top: spacing.xl + (StatusBar.currentHeight || 0),
    left: spacing.lg,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartButtonPosition: {
    position: 'absolute',
    top: spacing.xl + (StatusBar.currentHeight || 0),
    right: spacing.lg,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: typography.xxl,
    fontWeight: typography.bold,
    color: colors.primary,
  },
  conditionBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  conditionText: {
    fontSize: typography.xs,
    fontWeight: typography.semibold,
    color: '#FFFFFF',
  },
  title: {
    fontSize: typography.xl,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
    lineHeight: 26,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  location: {
    fontSize: typography.sm,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.border,
  },
  sellerInfo: {
    flex: 1,
  },
  sellerLabel: {
    fontSize: typography.xs,
    color: colors.textTertiary,
  },
  sellerName: {
    fontSize: typography.md,
    fontWeight: typography.medium,
    color: colors.textPrimary,
  },
  messageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  messageText: {
    fontSize: typography.sm,
    color: colors.primary,
    fontWeight: typography.medium,
  },
  sectionLabel: {
    fontSize: typography.sm,
    fontWeight: typography.semibold,
    color: colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  description: {
    fontSize: typography.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  categoryText: {
    fontSize: typography.xs,
    color: colors.textTertiary,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  favoriteBottomBtn: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  contactMainBtn: {
    flex: 1,
    height: 46,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactMainText: {
    fontSize: typography.md,
    fontWeight: typography.bold,
    color: '#FFFFFF',
  },
});
