// ============================================================
// mockData.js
// Ce fichier contient toutes les données fictives (mockées)
// de l'application. Ici, pas de backend ni d'API :
// on simule des données comme si elles venaient d'un serveur.
// ============================================================

// --- L'utilisateur connecté ---
// Cet objet représente le profil de la personne qui utilise l'app.
export const currentUser = {
  id: "user_0",
  username: "mon_compte",
  fullName: "Mon Nom Complet",
  bio: "📸 Passionné(e) de photo | React Native learner 🚀",
  followers: 1248,
  following: 342,
  posts: 27,
  avatar: "https://picsum.photos/seed/me/200/200",
  // Tableau des photos publiées sur le profil (grille 3x3)
  profilePhotos: [
    "https://picsum.photos/seed/p1/300/300",
    "https://picsum.photos/seed/p2/300/300",
    "https://picsum.photos/seed/p3/300/300",
    "https://picsum.photos/seed/p4/300/300",
    "https://picsum.photos/seed/p5/300/300",
    "https://picsum.photos/seed/p6/300/300",
    "https://picsum.photos/seed/p7/300/300",
    "https://picsum.photos/seed/p8/300/300",
    "https://picsum.photos/seed/p9/300/300",
    "https://picsum.photos/seed/p10/300/300",
    "https://picsum.photos/seed/p11/300/300",
    "https://picsum.photos/seed/p12/300/300",
  ],
};

// --- Les stories ---
// Chaque story a un id, un username et une image avatar.
// La première story (id: "story_0") représente toujours "Votre story".
export const stories = [
  {
    id: "story_0",
    username: "Votre story",
    avatar: currentUser.avatar,
    isOwn: true, // Indique que c'est la story de l'utilisateur
  },
  {
    id: "story_1",
    username: "camille_ph",
    avatar: "https://picsum.photos/seed/s1/200/200",
  },
  {
    id: "story_2",
    username: "thomas_dev",
    avatar: "https://picsum.photos/seed/s2/200/200",
  },
  {
    id: "story_3",
    username: "lea_voyage",
    avatar: "https://picsum.photos/seed/s3/200/200",
  },
  {
    id: "story_4",
    username: "maxime_art",
    avatar: "https://picsum.photos/seed/s4/200/200",
  },
  {
    id: "story_5",
    username: "sarah_food",
    avatar: "https://picsum.photos/seed/s5/200/200",
  },
  {
    id: "story_6",
    username: "julien_fit",
    avatar: "https://picsum.photos/seed/s6/200/200",
  },
  {
    id: "story_7",
    username: "marie_mode",
    avatar: "https://picsum.photos/seed/s7/200/200",
  },
];

// --- Les publications (posts) ---
// Chaque post a :
//   - id : identifiant unique
//   - username : nom d'utilisateur de l'auteur
//   - avatar : photo de profil de l'auteur
//   - image : image principale du post
//   - likes : nombre de likes
//   - caption : légende du post
//   - comments : tableau de commentaires
//   - date : date de publication
export const posts = [
  {
    id: "post_1",
    username: "camille_ph",
    avatar: "https://picsum.photos/seed/s1/200/200",
    image: "https://picsum.photos/seed/img1/600/600",
    likes: 342,
    caption: "Magnifique coucher de soleil ce soir 🌅 #nature #photo",
    comments: [
      { id: "c1", username: "thomas_dev", text: "Superbe photo ! 😍" },
      { id: "c2", username: "lea_voyage", text: "J'adore les couleurs !" },
    ],
    date: "il y a 2 heures",
  },
  {
    id: "post_2",
    username: "thomas_dev",
    avatar: "https://picsum.photos/seed/s2/200/200",
    image: "https://picsum.photos/seed/img2/600/600",
    likes: 128,
    caption: "Mon setup de dev du moment 💻 #coding #reactnative",
    comments: [
      { id: "c3", username: "maxime_art", text: "Beau setup !" },
      { id: "c4", username: "camille_ph", text: "React Native c'est top 🚀" },
      { id: "c5", username: "sarah_food", text: "Inspirant ✨" },
    ],
    date: "il y a 5 heures",
  },
  {
    id: "post_3",
    username: "lea_voyage",
    avatar: "https://picsum.photos/seed/s3/200/200",
    image: "https://picsum.photos/seed/img3/600/600",
    likes: 891,
    caption: "Quelque part en Asie 🌏 #travel #aventure #backpacker",
    comments: [
      { id: "c6", username: "julien_fit", text: "Trop envieux ! 😭" },
      { id: "c7", username: "marie_mode", text: "Quel endroit magnifique" },
    ],
    date: "il y a 1 jour",
  },
  {
    id: "post_4",
    username: "maxime_art",
    avatar: "https://picsum.photos/seed/s4/200/200",
    image: "https://picsum.photos/seed/img4/600/600",
    likes: 456,
    caption: "Nouvelle création 🎨 #art #digital #design",
    comments: [
      { id: "c8", username: "camille_ph", text: "C'est magnifique Maxime !" },
    ],
    date: "il y a 2 jours",
  },
  {
    id: "post_5",
    username: "sarah_food",
    avatar: "https://picsum.photos/seed/s5/200/200",
    image: "https://picsum.photos/seed/img5/600/600",
    likes: 234,
    caption: "Recette maison ce weekend 🍜 #food #cooking #homemade",
    comments: [
      { id: "c9", username: "thomas_dev", text: "Ça donne faim ! 😋" },
      { id: "c10", username: "lea_voyage", text: "Recette STP ! 🙏" },
    ],
    date: "il y a 3 jours",
  },
  {
    id: "post_6",
    username: "julien_fit",
    avatar: "https://picsum.photos/seed/s6/200/200",
    image: "https://picsum.photos/seed/img6/600/600",
    likes: 677,
    caption: "Morning run ✅ 10km done ! 🏃‍♂️ #fitness #running #sport",
    comments: [
      { id: "c11", username: "marie_mode", text: "Chapeau ! 💪" },
      { id: "c12", username: "sarah_food", text: "Motivant !" },
    ],
    date: "il y a 4 jours",
  },
];
