import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function PinScreen() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const handlePress = (num: string) => {
    if (pin.length < 4) {
      setPin(pin + num);
      setError(false);
    }
  };

  const handleDelete = () => setPin(pin.slice(0, -1));

  const handleVerify = async () => {
    const savedPin = await AsyncStorage.getItem("pin");
    if (pin === savedPin) {
      router.replace("/screens/DashboardScreen");
    } else {
      setError(true);
      setPin("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter PIN</Text>
      <Text style={styles.subtitle}>Enter your 4-digit PIN to continue</Text>
      <View style={styles.dotsContainer}>
        {[0, 1, 2, 3].map((i) => (
          <View
            key={i}
            style={[styles.dot, i < pin.length && styles.dotFilled]}
          />
        ))}
      </View>
      {error && <Text style={styles.errorText}>Incorrect PIN. Try again.</Text>}
      <View style={styles.keypad}>
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
          <TouchableOpacity
            key={num}
            style={styles.key}
            onPress={() => handlePress(num)}
          >
            <Text style={styles.keyText}>{num}</Text>
          </TouchableOpacity>
        ))}
        <View style={styles.key} />
        <TouchableOpacity style={styles.key} onPress={() => handlePress("0")}>
          <Text style={styles.keyText}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.key} onPress={handleDelete}>
          <Text style={styles.keyText}>⌫</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={[styles.button, pin.length !== 4 && styles.buttonDisabled]}
        onPress={handleVerify}
        disabled={pin.length !== 4}
      >
        <Text style={styles.buttonText}>Unlock →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F0E8",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 28, fontWeight: "700", color: "#2C1810", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#8B7355", marginBottom: 48 },
  dotsContainer: { flexDirection: "row", gap: 20, marginBottom: 16 },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#C4B5A0",
  },
  dotFilled: { backgroundColor: "#8B4513", borderColor: "#8B4513" },
  errorText: { color: "red", fontSize: 13, marginBottom: 16 },
  keypad: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: 280,
    gap: 16,
    marginBottom: 32,
  },
  key: {
    width: 80,
    height: 80,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  keyText: { fontSize: 24, fontWeight: "600", color: "#2C1810" },
  button: {
    backgroundColor: "#8B4513",
    padding: 18,
    borderRadius: 50,
    alignItems: "center",
    width: 280,
  },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
