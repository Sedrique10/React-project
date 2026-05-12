# 📱 InstagramClone — Projet pédagogique React Native

> **Niveau :** Débutant / Intermédiaire  
> **Technologie :** React Native + Expo (Managed Workflow)  
> **Objectif :** Apprendre les bases de React Native en construisant un clone simplifié d'Instagram

---

## 🚀 Installation et démarrage

### Étape 1 — Créer le projet Expo

```bash
npx create-expo-app InstagramClone
cd InstagramClone
```

### Étape 2 — Installer les dépendances

```bash
npx expo install react-native-screens react-native-safe-area-context
npx expo install @react-navigation/native @react-navigation/bottom-tabs
npx expo install @expo/vector-icons
```

### Étape 3 — Copier les fichiers du projet

Remplace le contenu du dossier par les fichiers de ce projet (structure détaillée ci-dessous).

### Étape 4 — Lancer l'application

```bash
npx expo start
```

Scanne le QR code avec **Expo Go** (disponible sur l'App Store et Google Play).

---

## 📁 Structure du projet

```
InstagramClone/
│
├── App.js                          ← Point d'entrée de l'application
│
├── src/
│   ├── data/
│   │   └── mockData.js             ← Toutes les données fictives
│   │
│   ├── components/
│   │   ├── StoriesBar.js           ← Barre de stories horizontale
│   │   └── PostCard.js             ← Carte d'une publication
│   │
│   ├── screens/
│   │   ├── HomeScreen.js           ← Fil d'actualité principal
│   │   ├── SearchScreen.js         ← Écran de recherche
│   │   ├── ReelsScreen.js          ← Écran Reels (placeholder)
│   │   ├── ShopScreen.js           ← Écran Shopping
│   │   └── ProfileScreen.js        ← Page de profil utilisateur
│   │
│   └── navigation/
│       └── MainTabs.js             ← Navigation par onglets en bas
│
└── package.json                    ← Dépendances du projet
```

---

## 📚 Concepts couverts et explications

### 1. Composants fonctionnels

Tous les composants de ce projet sont des **fonctions JavaScript** qui retournent du JSX (du HTML-like pour React Native).

```js
// Exemple de composant fonctionnel simple
function MonComposant() {
  return <Text>Bonjour !</Text>;
}
```

**À retenir :** En React Native moderne, on utilise toujours des composants fonctionnels (pas de `class`).

---

### 2. Les Props

Les props (propriétés) permettent de **passer des données d'un composant parent à un composant enfant**.

```js
// Composant parent : on passe "stories" en prop
<StoriesBar stories={stories} />

// Composant enfant : on reçoit "stories" dans les paramètres
function StoriesBar({ stories }) {
  return <ScrollView>...</ScrollView>;
}
```

**Analogie :** Les props, c'est comme les paramètres d'une fonction. On envoie des données au composant pour personnaliser son affichage.

---

### 3. Le hook useState

`useState` permet à un composant de **mémoriser et modifier une valeur** (son "état local").

```js
// Déclaration d'un état
const [isLiked, setIsLiked] = useState(false);
//     ↑ valeur  ↑ fonction de modification  ↑ valeur initiale

// Modification de l'état
setIsLiked(true); // React re-rend le composant avec la nouvelle valeur
```

**Où est-il utilisé ?**
- `PostCard.js` : gérer le like (isLiked, likesCount)
- `SearchScreen.js` : gérer la valeur du champ de recherche
- `HomeScreen.js` : gérer le chargement (isLoading, feedPosts)

**À retenir :** Quand un état change avec `setState`, le composant se **re-rend automatiquement** pour afficher la nouvelle valeur.

---

### 4. Le hook useEffect

`useEffect` permet d'**exécuter du code après que le composant s'affiche**. C'est ici qu'on fait les appels API, les abonnements, etc.

```js
useEffect(() => {
  // Ce code s'exécute après le premier rendu du composant
  setTimeout(() => {
    setFeedPosts(posts);
    setIsLoading(false);
  }, 1000);
}, []); // Le tableau vide [] = "exécute UNE SEULE FOIS au montage"
```

**Le tableau de dépendances `[]` :**
- `[]` vide → exécuté une seule fois (au montage)
- `[variable]` → exécuté chaque fois que `variable` change
- absent → exécuté à chaque rendu (attention aux boucles infinies !)

**Où est-il utilisé ?**
- `HomeScreen.js` : pour simuler un chargement de données au démarrage

---

### 5. StyleSheet

`StyleSheet.create()` est l'équivalent du CSS pour React Native. Les propriétés utilisent le **camelCase** (pas de tirets).

```js
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
  },
  text: {
    fontSize: 14,         // font-size: 14px en CSS
    fontWeight: "bold",   // font-weight: bold en CSS
    color: "#262626",
  },
});

// Utilisation dans le JSX
<View style={styles.container}>
  <Text style={styles.text}>Bonjour</Text>
</View>
```

**Différences avec le CSS web :**
| CSS Web | React Native |
|---|---|
| `font-size: 14px` | `fontSize: 14` |
| `background-color: red` | `backgroundColor: "red"` |
| `margin-top: 10px` | `marginTop: 10` |
| `border-radius: 50%` | `borderRadius: 50` (valeur en pixels) |

---

### 6. Flexbox

React Native utilise Flexbox pour tous les layouts. Par défaut, la direction est **colonne** (vertical), contrairement au CSS web.

```js
// Éléments en colonne (défaut React Native)
container: {
  flexDirection: "column", // ou "row" pour horizontal
  justifyContent: "center",  // axe principal
  alignItems: "center",      // axe secondaire
}

// flex: 1 = prend tout l'espace disponible
child: {
  flex: 1,
}
```

**Cheatsheet Flexbox React Native :**

| Propriété | Valeurs | Effet |
|---|---|---|
| `flexDirection` | `"row"` / `"column"` | Direction des enfants |
| `justifyContent` | `"center"` / `"space-between"` / `"flex-start"` | Alignement sur l'axe principal |
| `alignItems` | `"center"` / `"flex-start"` / `"stretch"` | Alignement sur l'axe secondaire |
| `flex` | nombre | Part de l'espace disponible |

---

### 7. FlatList

`FlatList` est le composant pour afficher de **longues listes** de manière performante. Il ne rend que les éléments visibles à l'écran.

```js
<FlatList
  data={feedPosts}                           // Le tableau de données
  keyExtractor={(item) => item.id}           // Identifiant unique par élément
  renderItem={({ item }) => (                // Rendu de chaque élément
    <PostCard post={item} />
  )}
  ListHeaderComponent={renderHeader}         // Composant AVANT la liste
  ListFooterComponent={renderFooter}         // Composant APRÈS la liste
  numColumns={3}                             // Grille à 3 colonnes
  showsVerticalScrollIndicator={false}       // Cache la barre de scroll
/>
```

**FlatList vs ScrollView :**
- **ScrollView** : rend TOUS les enfants en mémoire → bien pour peu d'éléments
- **FlatList** : rend seulement les éléments visibles → bien pour de longues listes (posts, produits, etc.)

**Où est-il utilisé ?**
- `HomeScreen.js` : affichage du fil de posts
- `ProfileScreen.js` : grille de photos (numColumns={3})
- `SearchScreen.js` : grille d'exploration (numColumns={2})
- `ShopScreen.js` : grille de produits (numColumns={2})

---

### 8. ScrollView

`ScrollView` est plus simple que FlatList mais moins performant pour les longues listes.

```js
// ScrollView vertical (défaut)
<ScrollView>
  <Text>Élément 1</Text>
  <Text>Élément 2</Text>
</ScrollView>

// ScrollView horizontal
<ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
  {stories.map((story) => <StoryItem key={story.id} />)}
</ScrollView>
```

**Où est-il utilisé ?**
- `StoriesBar.js` : scroll horizontal pour les stories

---

### 9. React Navigation — Bottom Tabs

React Navigation est la librairie de navigation la plus utilisée avec React Native.

```js
// 1. Créer le navigateur
const Tab = createBottomTabNavigator();

// 2. L'utiliser dans un composant
function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// 3. Envelopper dans NavigationContainer (dans App.js)
<NavigationContainer>
  <MainTabs />
</NavigationContainer>
```

**Concepts de navigation :**
- `NavigationContainer` : context global de navigation (toujours en racine)
- `Tab.Navigator` : définit le type de navigation (onglets bas)
- `Tab.Screen` : un écran dans le navigateur
- `component` : le composant React à afficher quand on arrive sur cet écran
- `options` : personnalisation de l'onglet (icône, label, etc.)

---

## 🧩 Rôle de chaque fichier

### `App.js` — Point d'entrée

C'est le **premier fichier** chargé par Expo. Il configure les providers globaux et lance la navigation.

**Ce qu'il contient :**
- `SafeAreaProvider` : gère les zones sécurisées (encoche, barre de statut)
- `NavigationContainer` : active React Navigation dans l'app
- `MainTabs` : le navigateur principal

---

### `src/data/mockData.js` — Données fictives

Simule une base de données. Toutes les données (users, stories, posts) sont stockées ici.

**Ce qu'il contient :**
- `currentUser` : l'utilisateur connecté (objet)
- `stories` : tableau des stories
- `posts` : tableau des publications

**À retenir :** Dans une vraie app, ces données viendraient d'une API (fetch/axios). Ici on les simule pour se concentrer sur l'interface.

---

### `src/components/StoriesBar.js` — Barre de stories

Composant réutilisable affiché dans `HomeScreen`.

**Props reçues :**
- `stories` (tableau) : la liste des stories à afficher

**Concepts utilisés :**
- `ScrollView` horizontal
- `.map()` pour afficher une liste
- `Image` pour les avatars ronds
- `TouchableOpacity` pour rendre cliquable

---

### `src/components/PostCard.js` — Carte de publication

Le composant le plus complet. Affiche une publication complète.

**Props reçues :**
- `post` (objet) : toutes les données du post (username, image, likes, commentaires...)

**Concepts utilisés :**
- `useState` pour le like (isLiked, likesCount)
- `Image` pour l'avatar et l'image du post
- `Ionicons` pour les icônes (cœur, commentaire, partage)
- `Dimensions` pour avoir une image pleine largeur

---

### `src/screens/HomeScreen.js` — Fil d'actualité

L'écran principal de l'app.

**Concepts utilisés :**
- `useState` + `useEffect` pour simuler le chargement
- `FlatList` pour afficher la liste des posts
- `ListHeaderComponent` pour placer StoriesBar avant la liste
- `ActivityIndicator` pour le spinner de chargement

---

### `src/screens/ProfileScreen.js` — Page profil

Affiche le profil de l'utilisateur avec ses statistiques et sa grille de photos.

**Concepts utilisés :**
- `FlatList` avec `numColumns={3}` pour la grille
- Sous-composant `StatItem` (réutilisable pour chaque statistique)
- `Dimensions` pour calculer la taille de chaque photo

---

### `src/screens/SearchScreen.js` — Recherche

Écran de recherche avec champ de saisie et grille d'exploration.

**Concepts utilisés :**
- `TextInput` pour le champ de recherche
- `useState` pour gérer la valeur saisie
- `FlatList` avec `numColumns={2}` pour la grille

---

### `src/screens/ReelsScreen.js` — Reels (placeholder)

Écran simple centré. Sert d'exemple de layout basique.

**Concepts utilisés :**
- `flex: 1` + `justifyContent: "center"` + `alignItems: "center"`

---

### `src/screens/ShopScreen.js` — Shopping

Grille de produits avec cartes et bouton d'action.

**Concepts utilisés :**
- `FlatList` avec `numColumns={2}`
- `position: "absolute"` pour le badge prix
- Données mockées locales dans le fichier

---

### `src/navigation/MainTabs.js` — Navigation

Configure les 5 onglets du bas avec leurs icônes.

**Concepts utilisés :**
- `createBottomTabNavigator`
- `tabBarIcon` avec `focused` pour changer l'icône selon l'onglet actif
- `screenOptions` pour les options globales (couleurs, style)

---

## 🎨 Charte graphique

| Élément | Valeur |
|---|---|
| Fond principal | `#fff` (blanc) |
| Texte principal | `#262626` (noir doux) |
| Texte secondaire | `#8e8e8e` (gris) |
| Bleu Instagram | `#0095f6` |
| Rose Instagram | `#e1306c` |
| Bordures | `#dbdbdb` (gris clair) |
| Fond boutons | `#efefef` (gris très clair) |
| Pseudo : taille | 14 |
| Pseudo : style | `fontWeight: "bold"` |
| Padding horizontal | 12 à 15 |
| Marge verticale | 5 à 10 |

---

## 🔧 Dépendances utilisées

```json
{
  "expo": "~51.0.0",
  "react": "18.2.0",
  "react-native": "0.74.1",
  "expo-status-bar": "~1.12.1",
  "react-native-safe-area-context": "4.10.1",
  "react-native-screens": "3.31.1",
  "@react-navigation/native": "^6.1.17",
  "@react-navigation/bottom-tabs": "^6.5.20",
  "@expo/vector-icons": "^14.0.2"
}
```

**Pourquoi ces librairies ?**
- `expo` : le framework principal (gère le build, les APIs natives)
- `expo-status-bar` : contrôle la barre de statut du téléphone
- `react-native-safe-area-context` : gère les zones sécurisées (notch, etc.)
- `react-native-screens` : optimise les transitions d'écrans (requis par React Navigation)
- `@react-navigation/native` : le cœur de React Navigation
- `@react-navigation/bottom-tabs` : le navigateur à onglets en bas
- `@expo/vector-icons` : package d'icônes (Ionicons, MaterialIcons, etc.)

---

## ✅ Commandes récapitulatives

```bash
# 1. Créer le projet
npx create-expo-app InstagramClone
cd InstagramClone

# 2. Installer les dépendances de navigation
npx expo install react-native-screens react-native-safe-area-context
npx expo install @react-navigation/native @react-navigation/bottom-tabs

# 3. Les icônes sont déjà incluses avec Expo
# @expo/vector-icons est pré-installé

# 4. Lancer le projet
npx expo start

# 5. Scanner le QR code avec Expo Go sur ton téléphone
# OU appuyer sur 'a' pour Android, 'i' pour iOS (simulateur)
```

---

## 🧠 Exercices suggérés

Une fois le projet fonctionnel, tu peux pratiquer en ajoutant :

### Niveau 1 — Facile
- [ ] Ajouter un bouton "sauvegarder" (bookmark) qui fonctionne avec `useState`
- [ ] Ajouter un compteur de commentaires
- [ ] Changer les couleurs du thème

### Niveau 2 — Intermédiaire
- [ ] Créer un écran de détail de post (avec React Navigation `Stack.Navigator`)
- [ ] Ajouter un `TextInput` dans PostCard pour écrire un commentaire
- [ ] Ajouter un `useEffect` qui change les posts aléatoirement toutes les 30 secondes

### Niveau 3 — Avancé
- [ ] Ajouter un écran de notifications avec `useEffect` et un timer
- [ ] Implémenter un vrai système de filtres dans SearchScreen
- [ ] Créer un mode sombre avec un `useState` global dans App.js

---

## ❓ Questions fréquentes

**Q : Pourquoi FlatList et pas ScrollView pour les posts ?**  
R : FlatList est optimisé pour les longues listes. Il ne rend en mémoire que les éléments visibles, ce qui évite les crashes sur les listes très longues. ScrollView charge tout d'un coup.

**Q : Pourquoi `key={item.id}` est-il obligatoire dans les listes ?**  
R : React a besoin d'identifier chaque élément de la liste pour savoir quoi mettre à jour quand les données changent. Sans `key`, React re-rend toute la liste à chaque changement.

**Q : Quelle est la différence entre `style` et `styles` ?**  
R : `styles` (pluriel) est l'objet créé par `StyleSheet.create()`. `style` (singulier) est la prop qu'on passe à un composant. Ex : `<View style={styles.container}>`.

**Q : Pourquoi met-on `[]` à la fin de `useEffect` ?**  
R : Ce tableau indique à React quand relancer l'effet. Vide `[]` = une seule fois. `[userId]` = à chaque fois que `userId` change. Sans tableau = à chaque rendu (souvent une erreur).

**Q : C'est quoi `{ uri: "..." }` dans Image ?**  
R : C'est la syntaxe pour charger une image depuis une URL dans React Native. `source={{ uri: "https://..." }}`. Pour une image locale, on utiliserait `source={require("./image.png")}`.

---

*Bonne pratique React Native ! 🚀*
