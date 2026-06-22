import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function OnboardingScreen() {
  const [name, setName] = useState("");
  const [section, setSection] = useState("");

  const handleContinue = async () => {
    if (!name || !section) {
      Alert.alert("Required", "Please enter your name and section");
      return;
    }
    await AsyncStorage.setItem("workerName", name);
    await AsyncStorage.setItem("sectionName", section);
    router.replace("/screens/SetPinScreen");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          padding: 24,
        }}
      >
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="package-variant"
            size={48}
            color="#8B4513"
          />
          <Text style={styles.title}>Welcome to ExpireX</Text>
          <Text style={styles.subtitle}>Let's set up your profile</Text>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Your name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Musafir"
            placeholderTextColor="#C4B5A0"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Section name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Dairy & Frozen"
            placeholderTextColor="#C4B5A0"
            value={section}
            onChangeText={setSection}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleContinue}>
          <Text style={styles.buttonText}>Continue →</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F0E8",
    padding: 24,
    justifyContent: "center",
  },
  header: { alignItems: "center", marginBottom: 40 },
  title: { fontSize: 32, fontWeight: "700", color: "#2C1810", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#8B7355", marginBottom: 40 },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 12, color: "#8B7355", marginBottom: 8, letterSpacing: 1 },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8DDD0",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#2C1810",
  },
  button: {
    backgroundColor: "#8B4513",
    padding: 18,
    borderRadius: 50,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
