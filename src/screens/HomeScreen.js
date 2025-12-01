import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useAchievements } from "../context/AchievementContext";
import { getCategoryByIdOrDefault } from "../components/CategoryIcon";
import { getMilestone, calculateProgress } from "../utils/milestones";

const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  const { achievements, totalPoints, currentStreak, longestStreak, isLoading } =
    useAchievements();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
      </View>
    );
  }

  const milestone = getMilestone(totalPoints);
  const progress = calculateProgress(totalPoints, milestone.next);

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={["#667eea", "#764ba2"]} style={styles.header}>
        <Text style={styles.headerTitle}>Love Achievements</Text>
        <Text style={styles.headerSubtitle}>Be the husband she deserves</Text>
      </LinearGradient>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{totalPoints}</Text>
          <Text style={styles.statLabel}>Total Points</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{currentStreak} 🔥</Text>
          <Text style={styles.statLabel}>Current Streak</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{longestStreak}</Text>
          <Text style={styles.statLabel}>Best Streak</Text>
        </View>
      </View>

      <View style={styles.milestoneCard}>
        <Text style={styles.milestoneIcon}>{milestone.icon}</Text>
        <Text style={styles.milestoneName}>{milestone.name}</Text>
        {milestone.next && (
          <>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {totalPoints} / {milestone.next} points to next milestone
            </Text>
          </>
        )}
      </View>

      <Text style={styles.sectionTitle}>Your Achievements</Text>

      {achievements.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🎯</Text>
          <Text style={styles.emptyText}>No achievements yet</Text>
          <Text style={styles.emptySubtext}>
            Add your first achievement to get started
          </Text>
        </View>
      ) : (
        achievements.map((achievement) => {
          const category = getCategoryByIdOrDefault(achievement.category);

          return (
            <TouchableOpacity
              key={achievement.id}
              style={styles.achievementCard}
              onPress={() =>
                navigation.navigate("CompleteAchievement", { achievement })
              }
            >
              <LinearGradient
                colors={category.gradient}
                style={styles.achievementGradient}
              >
                <Text style={styles.achievementIcon}>{category.icon}</Text>
                <View style={styles.achievementContent}>
                  <Text style={styles.achievementTitle}>
                    {achievement.title}
                  </Text>
                  {achievement.description && (
                    <Text style={styles.achievementDescription}>
                      {achievement.description}
                    </Text>
                  )}
                  <Text style={styles.achievementPoints}>
                    +{achievement.points} points
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          );
        })
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddAchievement")}
      >
        <Text style={styles.addButtonText}>+ Add New Achievement</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  header: {
    padding: 30,
    paddingTop: 60,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#fff",
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: -30,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    minWidth: width / 3.5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  milestoneCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  milestoneIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  milestoneName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#667eea",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: "#666",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginHorizontal: 20,
    marginBottom: 15,
  },
  emptyState: {
    alignItems: "center",
    marginVertical: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 15,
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
  achievementCard: {
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  achievementGradient: {
    flexDirection: "row",
    padding: 20,
    alignItems: "center",
  },
  achievementIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  achievementDescription: {
    fontSize: 14,
    color: "#fff",
    opacity: 0.9,
    marginBottom: 5,
  },
  achievementPoints: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
  },
  addButton: {
    backgroundColor: "#667eea",
    marginHorizontal: 20,
    marginVertical: 20,
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
