import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
export default function SplashScreen() {
  useEffect(() => {
    const checkUser = async () => {
      const name = await AsyncStorage.getItem("workerName");
      const pin = await AsyncStorage.getItem("pin");
      setTimeout(() => {
        if (!name || !pin) {
          router.replace("/screens/OnboardingScreen");
        } else {
          router.replace("/screens/PinScreen");
        }
      }, 2500);
    };
    checkUser();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <View style={styles.iconBox}>
          <MaterialCommunityIcons
            name="package-variant"
            size={64}
            color="#2C1810"
          />
        </View>
        <Text style={styles.title}>ExpireX</Text>
        <View style={styles.underline} />
        <Text style={styles.tagline}>TRACK. ALERT. STAY FRESH.</Text>
      </View>
      <Text style={styles.version}>VERSION 1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F0E8",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 60,
  },
  centerContent: { alignItems: "center", justifyContent: "center", flex: 1 },
  iconBox: { marginBottom: 16 },
  iconText: { fontSize: 40 },
  title: {
    fontSize: 48,
    fontWeight: "800",
    color: "#2C1810",
    letterSpacing: -1,
  },
  underline: {
    width: 80,
    height: 3,
    backgroundColor: "#8B4513",
    borderRadius: 10,
    marginTop: 8,
  },
  tagline: { fontSize: 12, color: "#8B7355", letterSpacing: 4, marginTop: 20 },
  version: { fontSize: 11, color: "#8B7355", letterSpacing: 2 },
});
