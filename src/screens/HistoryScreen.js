import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useAchievements } from "../context/AchievementContext";
import { getCategoryByIdOrDefault } from "../components/CategoryIcon";
import { formatDate } from "../utils/dateHelpers";

export default function HistoryScreen() {
  const { completedAchievements } = useAchievements();

  const sortedAchievements = [...completedAchievements].sort(
    (a, b) => new Date(b.completedAt) - new Date(a.completedAt)
  );

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={["#667eea", "#764ba2"]} style={styles.header}>
        <Text style={styles.headerTitle}>Achievement History</Text>
        <Text style={styles.headerSubtitle}>
          {completedAchievements.length} achievements completed
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        {sortedAchievements.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyText}>No completed achievements yet</Text>
            <Text style={styles.emptySubtext}>
              Start completing achievements to see your history
            </Text>
          </View>
        ) : (
          sortedAchievements.map((achievement, index) => {
            const category = getCategoryByIdOrDefault(achievement.category);

            return (
              <View
                key={`${achievement.id}-${index}`}
                style={styles.historyCard}
              >
                <View style={styles.historyHeader}>
                  <View style={styles.historyHeaderLeft}>
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <View>
                      <Text style={styles.historyTitle}>
                        {achievement.title}
                      </Text>
                      <Text style={styles.historyDate}>
                        {formatDate(achievement.completedAt)}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.historyPoints}>
                    +{achievement.points}
                  </Text>
                </View>

                {achievement.notes && (
                  <Text style={styles.historyNotes}>{achievement.notes}</Text>
                )}

                {achievement.partnerRating && (
                  <View style={styles.ratingContainer}>
                    <Text style={styles.ratingLabel}>Partner Rating: </Text>
                    {[...Array(5)].map((_, i) => (
                      <Text key={i} style={styles.ratingEmoji}>
                        {i < achievement.partnerRating ? "❤️" : "🤍"}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            );
          })
        )}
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
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#fff",
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  historyCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  historyHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  categoryIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 12,
    color: "#666",
  },
  historyPoints: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#667eea",
  },
  historyNotes: {
    fontSize: 14,
    color: "#666",
    marginTop: 10,
    fontStyle: "italic",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  ratingLabel: {
    fontSize: 14,
    color: "#666",
    marginRight: 5,
  },
  ratingEmoji: {
    fontSize: 16,
    marginRight: 2,
  },
});
