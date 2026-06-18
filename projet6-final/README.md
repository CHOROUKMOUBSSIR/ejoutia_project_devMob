# 📱 e-joutia — Projet 6 : Système de Favoris & Wishlist

### 👥 Binôme & Encadrement
* **Binôme :** N°6 (Aya EL ISSAOUI & Chorouk MOUBSSIR)
* **Encadrant :** Pr. Aziz MAHBOUB
* **Filière :** IDAI — FST Tanger (Juin 2026)

---

## 🛠️ Stack Technique
* **Framework :** React Native / Expo SDK 56 (100% compatible Expo Go)
* **Langage :** TypeScript
* **Gestion d'État :** Redux Toolkit
* **Persistance :** `redux-persist` + `AsyncStorage`
* **Animations :** Animated API (Native) & `expo-haptics`

---

## 📂 Architecture des Fichiers
* `App.tsx` : Point d'entrée (Providers Redux + PersistGate)
* `src/store/` : `favoritesSlice.ts` (actions add/remove/toggle) & `index.ts` (store)
* `src/hooks/useFavorites.ts` : Hook métier centralisé
* `src/components/favorites/` : `HeartButton.tsx` (bouton cœur) & `FavoriteListItem.tsx` (item animé)
* `src/screens/FavoritesScreen.tsx` : Écran principal de la Wishlist
* `src/navigation/AppNavigator.tsx` : Navigation par onglets avec badge compteur

---

## ⚙️ Installation et Lancement

1. **Cloner le projet :**
   ```bash
   git clone https://github.com/CHOROUKMOUBSSIR/ejoutia_project_devMob.git
   cd ejoutia_project_devMob
   ```

2. **Installer les dépendances :**
   ```bash
   npm install
   ```

3. **Démarrer l'application :**
   ```bash
   npx expo start
   ```
   *Scannez le QR Code avec l'application **Expo Go** pour tester sur votre téléphone.*

---

## 📺 Démo Vidéo
Une vidéo de démonstration illustrant la fluidité des micro-animations et de la persistance locale est disponible directement sur la page d'accueil de ce dépôt GitHub.
