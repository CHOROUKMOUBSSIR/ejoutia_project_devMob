// src/screens/FavoritesScreen.tsx
import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FavoriteListItem } from '../components/favorites/FavoriteListItem';
import { EmptyFavorites } from '../components/favorites/EmptyFavorites';
import { useFavorites } from '../hooks/useFavorites';
import { FavoriteItem } from '../utils/types';
import { colors, typography, spacing, radius } from '../utils/theme';

export const FavoritesScreen: React.FC = () => {
  const { favorites, favoritesCount, remove, clear } = useFavorites();

  const handleItemPress = useCallback((item: FavoriteItem) => {
    console.log('Ouvrir produit favori:', item.id);
    // À connecter à la navigation
  }, []);

  const handleRemove = useCallback((id: string) => {
    remove(id);
  }, [remove]);

  const handleClearAll = () => {
    Alert.alert(
      'Vider les favoris',
      'Retirer toutes les annonces sauvegardées ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Tout retirer',
          style: 'destructive',
          onPress: clear,
        },
      ]
    );
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>Mes favoris</Text>
        <Text style={styles.count}>
          {favoritesCount} annonce{favoritesCount !== 1 ? 's' : ''} sauvegardée{favoritesCount !== 1 ? 's' : ''}
        </Text>
      </View>
      {favoritesCount > 0 && (
        <TouchableOpacity
          onPress={handleClearAll}
          style={styles.clearButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="trash-outline" size={18} color={colors.textSecondary} />
          <Text style={styles.clearText}>Tout effacer</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  if (favoritesCount === 0) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        {renderHeader()}
        <EmptyFavorites />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <FavoriteListItem
            item={item}
            onPress={handleItemPress}
            onRemove={handleRemove}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        // Optimisations FlatList obligatoires (cf. Projet 2 spécifications)
        windowSize={8}
        maxToRenderPerBatch={5}
        removeClippedSubviews={Platform.OS === 'android'}
        // Clé importante : liste inversée non nécessaire ici (ordre anti-chron)
        inverted={false}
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
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  title: {
    fontSize: typography.xxl,
    fontWeight: typography.bold,
    color: colors.textPrimary,
  },
  count: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    marginTop: 3,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  clearText: {
    fontSize: typography.xs,
    color: colors.textSecondary,
    fontWeight: typography.medium,
  },
  listContent: {
    paddingBottom: spacing.xxxl,
  },
});
