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
import { LOVE_LANGUAGES } from "../constants/loveLanguages";

export default function AddAchievementScreen({ navigation }) {
  const { addAchievement } = useAchievements();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [points, setPoints] = useState("10");

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Error", "Please enter a title");
      return;
    }
    if (!selectedCategory) {
      Alert.alert("Error", "Please select a love language category");
      return;
    }

    addAchievement({
      title: title.trim(),
      description: description.trim(),
      category: selectedCategory,
      points: parseInt(points) || 10,
    });

    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={["#667eea", "#764ba2"]} style={styles.header}>
        <Text style={styles.headerTitle}>Add New Achievement</Text>
        <Text style={styles.headerSubtitle}>
          What did your wife say she'd love?
        </Text>
      </LinearGradient>

      <View style={styles.form}>
        <Text style={styles.label}>Achievement Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Clean the windows"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Description (optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Add details about this achievement..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
        />

        <Text style={styles.label}>Love Language Category *</Text>
        <View style={styles.categoryContainer}>
          {Object.values(LOVE_LANGUAGES).map((lang) => (
            <TouchableOpacity
              key={lang.id}
              onPress={() => setSelectedCategory(lang.id)}
              style={[
                styles.categoryCard,
                selectedCategory === lang.id && styles.categoryCardSelected,
              ]}
            >
              <LinearGradient
                colors={
                  selectedCategory === lang.id
                    ? lang.gradient
                    : ["#fff", "#fff"]
                }
                style={styles.categoryGradient}
              >
                <Text style={styles.categoryIcon}>{lang.icon}</Text>
                <Text
                  style={[
                    styles.categoryName,
                    selectedCategory === lang.id && styles.categoryNameSelected,
                  ]}
                >
                  {lang.name}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Points Value</Text>
        <TextInput
          style={styles.input}
          placeholder="10"
          value={points}
          onChangeText={setPoints}
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Achievement</Text>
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
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  categoryContainer: {
    marginBottom: 10,
  },
  categoryCard: {
    marginBottom: 10,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "transparent",
  },
  categoryCardSelected: {
    borderColor: "#667eea",
  },
  categoryGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  categoryNameSelected: {
    color: "#fff",
  },
  saveButton: {
    backgroundColor: "#667eea",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
  },
  saveButtonText: {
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
