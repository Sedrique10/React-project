// ============================================================
// PostCard.js
// Ce composant affiche une publication complète (comme une carte).
// C'est l'un des composants les plus importants de l'app.
//
// Ce qu'on apprend ici :
//   - Props : on reçoit toutes les données du post depuis le parent
//   - useState : pour gérer le like (état local au composant)
//   - TouchableOpacity pour les boutons
//   - Image pour afficher des photos
//   - StyleSheet et Flexbox
// ============================================================

import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Dimensions.get("window").width récupère la largeur de l'écran
// pour que l'image du post prenne toute la largeur
const screenWidth = Dimensions.get("window").width;

// --- Le composant PostCard ---
// Il reçoit une prop "post" qui contient toutes les données
// d'une publication (username, avatar, image, likes, etc.)
function PostCard({ post }) {
  // --- useState pour gérer le like ---
  // isLiked : booléen (true si l'utilisateur a liké, false sinon)
  // likesCount : nombre de likes affiché (part de post.likes)
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);

  // --- Fonction appelée quand on appuie sur le coeur ---
  // Elle inverse l'état du like et met à jour le compteur
  function handleLike() {
    if (isLiked) {
      // On retire le like : on décrémente et on passe isLiked à false
      setIsLiked(false);
      setLikesCount(likesCount - 1);
    } else {
      // On ajoute le like : on incrémente et on passe isLiked à true
      setIsLiked(true);
      setLikesCount(likesCount + 1);
    }
  }

  return (
    <View style={styles.card}>
      {/* ===== EN-TÊTE DU POST ===== */}
      {/* Contient la photo de profil, le pseudo et les 3 points */}
      <View style={styles.header}>
        {/* Photo de profil ronde */}
        <Image source={{ uri: post.avatar }} style={styles.avatar} />

        {/* Pseudo de l'auteur */}
        <Text style={styles.username}>{post.username}</Text>

        {/* Bouton 3 points (⋯) à droite */}
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={20} color="#262626" />
        </TouchableOpacity>
      </View>

      {/* ===== IMAGE DU POST ===== */}
      {/* L'image prend toute la largeur de l'écran */}
      <Image
        source={{ uri: post.image }}
        style={styles.postImage}
        resizeMode="cover"
      />

      {/* ===== BARRE D'ACTIONS ===== */}
      {/* Like, commentaire, partage à gauche ; enregistrer à droite */}
      <View style={styles.actionsBar}>
        {/* Groupe gauche : like, commentaire, partage */}
        <View style={styles.leftActions}>
          {/* Bouton Like (coeur) */}
          <TouchableOpacity onPress={handleLike} style={styles.actionButton}>
            <Ionicons
              // Si liké : coeur plein rouge, sinon coeur vide noir
              name={isLiked ? "heart" : "heart-outline"}
              size={26}
              color={isLiked ? "#e1306c" : "#262626"}
            />
          </TouchableOpacity>

          {/* Bouton Commentaire */}
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="chatbubble-outline" size={24} color="#262626" />
          </TouchableOpacity>

          {/* Bouton Partage */}
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="paper-plane-outline" size={24} color="#262626" />
          </TouchableOpacity>
        </View>

        {/* Bouton Enregistrer (signet) à droite */}
        <TouchableOpacity>
          <Ionicons name="bookmark-outline" size={24} color="#262626" />
        </TouchableOpacity>
      </View>

      {/* ===== NOMBRE DE LIKES ===== */}
      <Text style={styles.likesText}>{likesCount} J'aime</Text>

      {/* ===== LÉGENDE DU POST ===== */}
      <View style={styles.captionContainer}>
        {/* Le pseudo en gras suivi de la légende */}
        <Text style={styles.captionText}>
          <Text style={styles.captionUsername}>{post.username} </Text>
          {post.caption}
        </Text>
      </View>

      {/* ===== COMMENTAIRES ===== */}
      {/* On affiche seulement les 2 premiers commentaires */}
      {post.comments.slice(0, 2).map((comment) => (
        <View key={comment.id} style={styles.commentRow}>
          <Text style={styles.commentText}>
            <Text style={styles.commentUsername}>{comment.username} </Text>
            {comment.text}
          </Text>
        </View>
      ))}

      {/* Si il y a plus de 2 commentaires, on affiche un lien */}
      {post.comments.length > 2 && (
        <TouchableOpacity>
          <Text style={styles.viewAllComments}>
            Voir les {post.comments.length} commentaires
          </Text>
        </TouchableOpacity>
      )}

      {/* ===== DATE ===== */}
      <Text style={styles.date}>{post.date}</Text>
    </View>
  );
}

// --- Les styles ---
const styles = StyleSheet.create({
  // Carte principale du post (espace en bas entre les posts)
  card: {
    backgroundColor: "#fff",
    marginBottom: 10,
  },

  // En-tête : avatar + pseudo + bouton 3 points
  header: {
    flexDirection: "row",   // Éléments disposés en ligne horizontale
    alignItems: "center",   // Centrés verticalement
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  // Photo de profil ronde dans l'en-tête
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#dbdbdb",
  },

  // Pseudo de l'auteur
  username: {
    flex: 1,           // Prend tout l'espace disponible
    marginLeft: 10,
    fontWeight: "bold",
    fontSize: 14,
    color: "#262626",
  },

  // Bouton "..." à droite de l'en-tête
  moreButton: {
    padding: 5,
  },

  // Image principale du post (carrée, pleine largeur)
  postImage: {
    width: screenWidth,
    height: screenWidth, // Carré parfait
  },

  // Barre d'actions sous l'image
  actionsBar: {
    flexDirection: "row",
    justifyContent: "space-between", // Gauche et droite séparés
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  // Groupe de boutons à gauche
  leftActions: {
    flexDirection: "row",
    alignItems: "center",
  },

  // Espace entre chaque bouton d'action
  actionButton: {
    marginRight: 14,
  },

  // Texte "X J'aime"
  likesText: {
    fontWeight: "bold",
    fontSize: 14,
    paddingHorizontal: 12,
    marginBottom: 4,
    color: "#262626",
  },

  // Conteneur de la légende
  captionContainer: {
    paddingHorizontal: 12,
    marginBottom: 4,
  },

  // Texte de la légende (normal)
  captionText: {
    fontSize: 14,
    color: "#262626",
    lineHeight: 18,
  },

  // Pseudo en gras dans la légende
  captionUsername: {
    fontWeight: "bold",
  },

  // Une ligne de commentaire
  commentRow: {
    paddingHorizontal: 12,
    marginBottom: 2,
  },

  // Texte d'un commentaire
  commentText: {
    fontSize: 14,
    color: "#262626",
    lineHeight: 18,
  },

  // Pseudo en gras dans un commentaire
  commentUsername: {
    fontWeight: "bold",
  },

  // Lien "Voir tous les commentaires"
  viewAllComments: {
    paddingHorizontal: 12,
    color: "#8e8e8e",
    fontSize: 14,
    marginBottom: 2,
  },

  // Date du post
  date: {
    paddingHorizontal: 12,
    color: "#8e8e8e",
    fontSize: 11,
    marginTop: 2,
    marginBottom: 10,
    textTransform: "uppercase",
  },
});

export default PostCard;
