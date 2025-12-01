import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useAchievements } from "../context/AchievementContext";
import { LOVE_LANGUAGES } from "../constants/loveLanguages";
import { getAchievedMilestones } from "../utils/milestones";

export default function ProfileScreen() {
  const { completedAchievements, totalPoints, currentStreak, longestStreak } =
    useAchievements();

  const getCategoryStats = () => {
    const stats = {};
    Object.values(LOVE_LANGUAGES).forEach((lang) => {
      stats[lang.id] = {
        count: 0,
        points: 0,
        ...lang,
      };
    });

    completedAchievements.forEach((achievement) => {
      if (stats[achievement.category]) {
        stats[achievement.category].count++;
        stats[achievement.category].points += Number(achievement.points) || 0;
      }
    });

    return Object.values(stats).sort((a, b) => b.count - a.count);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `I've completed ${completedAchievements.length} love achievements and earned ${totalPoints} points being a better husband! 💕 Current streak: ${currentStreak} days 🔥`,
      });
    } catch (error) {
      Alert.alert("Error", "Could not share progress");
    }
  };

  const categoryStats = getCategoryStats();
  const milestones = getAchievedMilestones(
    completedAchievements.length,
    longestStreak,
    totalPoints
  );

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={["#667eea", "#764ba2"]} style={styles.header}>
        <Text style={styles.headerTitle}>Your Profile</Text>
        <Text style={styles.headerSubtitle}>Track your journey</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Overall Stats</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>
                {completedAchievements.length}
              </Text>
              <Text style={styles.summaryLabel}>Completed</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totalPoints}</Text>
              <Text style={styles.summaryLabel}>Total Points</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{longestStreak}</Text>
              <Text style={styles.summaryLabel}>Best Streak</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Text style={styles.shareButtonText}>📤 Share Your Progress</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Love Language Breakdown</Text>
        {categoryStats.map((stat) => (
          <View key={stat.id} style={styles.categoryStatCard}>
            <View style={styles.categoryStatHeader}>
              <Text style={styles.categoryStatIcon}>{stat.icon}</Text>
              <View style={styles.categoryStatInfo}>
                <Text style={styles.categoryStatName}>{stat.name}</Text>
                <Text style={styles.categoryStatDetails}>
                  {stat.count} achievements • {stat.points} points
                </Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${
                      completedAchievements.length > 0
                        ? (stat.count / completedAchievements.length) * 100
                        : 0
                    }%`,
                    backgroundColor: stat.color,
                  },
                ]}
              />
            </View>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Milestones</Text>
        <View style={styles.milestonesGrid}>
          {milestones.map((milestone, index) => (
            <View
              key={index}
              style={[
                styles.milestoneCard,
                milestone.achieved && styles.milestoneCardAchieved,
              ]}
            >
              <Text style={styles.milestoneIcon}>{milestone.icon}</Text>
              <Text
                style={[
                  styles.milestoneName,
                  milestone.achieved && styles.milestoneNameAchieved,
                ]}
              >
                {milestone.name}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Keep going! You're doing great! 💪
          </Text>
        </View>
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
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  summaryItem: {
    alignItems: "center",
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#667eea",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  shareButton: {
    backgroundColor: "#667eea",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },
  shareButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    marginTop: 10,
  },
  categoryStatCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryStatHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  categoryStatIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  categoryStatInfo: {
    flex: 1,
  },
  categoryStatName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  categoryStatDetails: {
    fontSize: 12,
    color: "#666",
  },
  progressBar: {
    height: 6,
    backgroundColor: "#e0e0e0",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  milestonesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  milestoneCard: {
    width: "48%",
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    alignItems: "center",
  },
  milestoneCardAchieved: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#667eea",
  },
  milestoneIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  milestoneName: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    fontWeight: "600",
  },
  milestoneNameAchieved: {
    color: "#667eea",
  },
  footer: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});
