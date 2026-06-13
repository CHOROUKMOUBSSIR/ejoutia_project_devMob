// src/screens/HomeScreen.tsx
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProductCard } from '../components/common/ProductCard';
import { mockProducts } from '../data/mockProducts';
import { Product } from '../utils/types';
import { useFavorites } from '../hooks/useFavorites';
import { colors, typography, spacing } from '../utils/theme';

export const HomeScreen: React.FC = () => {
  const { favoritesCount } = useFavorites();

  const handleProductPress = (product: Product) => {
    // Navigation vers ProductDetailScreen — à connecter
    console.log('Ouvrir produit:', product.id);
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>Bonjour 👋</Text>
        <Text style={styles.subtitle}>Que cherchez-vous aujourd'hui ?</Text>
      </View>
      <View style={styles.favBadge}>
        <Ionicons name="heart" size={16} color={colors.heart} />
        <Text style={styles.favCount}>{favoritesCount}</Text>
      </View>
    </View>
  );

  const renderSectionTitle = () => (
    <Text style={styles.sectionTitle}>Annonces récentes</Text>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <FlatList
        data={mockProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListHeaderComponent={
          <>
            {renderHeader()}
            {renderSectionTitle()}
          </>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={handleProductPress}
            layout="grid"
          />
        )}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        // Optimisations FlatList
        windowSize={10}
        maxToRenderPerBatch={6}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  greeting: {
    fontSize: typography.xxl,
    fontWeight: typography.bold,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  favBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.heartLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  favCount: {
    fontSize: typography.sm,
    fontWeight: typography.bold,
    color: colors.heart,
  },
  sectionTitle: {
    fontSize: typography.lg,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.xxxl,
  },
  columnWrapper: {
    gap: spacing.xs,
  },
});
