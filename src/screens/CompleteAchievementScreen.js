import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useAchievements } from "../context/AchievementContext";
import { getCategoryByIdOrDefault } from "../components/CategoryIcon";

export default function CompleteAchievementScreen({ route, navigation }) {
  const { achievement } = route.params;
  const { completeAchievement } = useAchievements();
  const [notes, setNotes] = useState("");
  const [partnerRating, setPartnerRating] = useState(null);

  const category = getCategoryByIdOrDefault(achievement.category);

  const handleComplete = () => {
    completeAchievement(achievement.id, notes, partnerRating);
    Alert.alert(
      "Achievement Completed! 🎉",
      `You earned ${achievement.points} points!`,
      [{ text: "Awesome!", onPress: () => navigation.navigate("Home") }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={category.gradient} style={styles.header}>
        <Text style={styles.headerIcon}>{category.icon}</Text>
        <Text style={styles.headerTitle}>{achievement.title}</Text>
        {achievement.description && (
          <Text style={styles.headerDescription}>
            {achievement.description}
          </Text>
        )}
        <Text style={styles.headerPoints}>+{achievement.points} points</Text>
      </LinearGradient>

      <View style={styles.form}>
        <Text style={styles.label}>How did it go? (optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Add notes about this achievement..."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Partner Feedback (optional)</Text>
        <Text style={styles.sublabel}>
          Ask your wife to rate how much she appreciated this
        </Text>
        <View style={styles.ratingContainer}>
          {[1, 2, 3, 4, 5].map((rating) => (
            <TouchableOpacity
              key={rating}
              onPress={() => setPartnerRating(rating)}
              style={styles.ratingButton}
            >
              <Text style={styles.ratingEmoji}>
                {partnerRating >= rating ? "❤️" : "🤍"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.completeButton}
          onPress={handleComplete}
        >
          <Text style={styles.completeButtonText}>Complete Achievement</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    padding: 30,
    paddingTop: 60,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
  },
  headerDescription: {
    fontSize: 16,
    color: "#fff",
    opacity: 0.9,
    textAlign: "center",
    marginBottom: 15,
  },
  headerPoints: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
    marginTop: 15,
  },
  sublabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  ratingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  ratingButton: {
    padding: 10,
  },
  ratingEmoji: {
    fontSize: 36,
  },
  completeButton: {
    backgroundColor: "#667eea",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  completeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  cancelButton: {
    padding: 18,
    alignItems: "center",
    marginTop: 10,
  },
  cancelButtonText: {
    color: "#666",
    fontSize: 16,
  },
});
