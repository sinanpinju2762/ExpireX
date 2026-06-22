import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import db from "../database/database";

export default function SettingsScreen() {
  const [workerName, setWorkerName] = useState("");
  const [sectionName, setSectionName] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const name = await AsyncStorage.getItem("workerName");
    const section = await AsyncStorage.getItem("sectionName");
    setWorkerName(name || "");
    setSectionName(section || "");
  };

  const clearAllData = () => {
    Alert.alert(
      "Clear All Data",
      "This will delete all products. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            db.runSync("DELETE FROM products");
            await AsyncStorage.clear();
            router.replace("/");
          },
        },
      ],
    );
  };

  const changePin = () => {
    router.push("/screens/SetPinScreen");
  };

  const SettingRow = ({ icon, label, value, onPress, showArrow }: any) => (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <View style={styles.rowLeft}>
        <View style={styles.rowIconBox}>
          <Ionicons name={icon} size={20} color="#8B4513" />
        </View>
        <View>
          <Text style={styles.rowLabel}>{label}</Text>
          {value ? <Text style={styles.rowValue}>{value}</Text> : null}
        </View>
      </View>
      {showArrow && (
        <Ionicons name="chevron-forward" size={20} color="#C4B5A0" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ExpireX</Text>
        <TouchableOpacity
          onPress={() => router.replace("/screens/DashboardScreen")}
        >
          <Ionicons name="home-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {workerName ? workerName.charAt(0).toUpperCase() : "M"}
            </Text>
          </View>
          <Text style={styles.profileName}>{workerName}</Text>
          <View style={styles.sectionBadge}>
            <Text style={styles.sectionBadgeText}>{sectionName}</Text>
          </View>
        </View>

        <View style={styles.listContainer}>
          <SettingRow
            icon="notifications-outline"
            label="Notifications"
            value="Enabled • Daily Reports"
            onPress={() =>
              Alert.alert("Notifications", "Notification settings coming soon!")
            }
            showArrow
          />
          <SettingRow
            icon="storefront-outline"
            label="Store Info"
            value={sectionName}
            onPress={() => Alert.alert("Store Info", `Section: ${sectionName}`)}
            showArrow
          />
          <SettingRow
            icon="lock-closed-outline"
            label="Security PIN"
            value="Last updated recently"
            onPress={changePin}
            showArrow
          />
          <SettingRow
            icon="sync-outline"
            label="Data Status"
            value="Local Only"
          />
        </View>

        <TouchableOpacity style={styles.clearBtn} onPress={clearAllData}>
          <Ionicons name="log-out-outline" size={20} color="#E53935" />
          <Text style={styles.clearBtnText}>Clear All Data & Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Version 1.0.0 (Stable Build)</Text>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.replace("/screens/DashboardScreen")}
        >
          <Ionicons name="home-outline" size={24} color="#8B7355" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/screens/ProductListScreen")}
        >
          <Ionicons name="list-outline" size={24} color="#8B7355" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navScanBtn}
          onPress={() => router.push("/screens/AddProductScreen")}
        >
          <Ionicons name="barcode-outline" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => Alert.alert("History", "Coming soon!")}
        >
          <Ionicons name="time-outline" size={24} color="#8B7355" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person" size={24} color="#8B4513" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2C1810" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
    backgroundColor: "#2C1810",
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#8B4513" },
  body: { flex: 1, backgroundColor: "#F5F0E8" },
  profileSection: {
    alignItems: "center",
    paddingVertical: 32,
    backgroundColor: "#F5F0E8",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#8B4513",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  avatarText: { fontSize: 32, fontWeight: "700", color: "#FFFFFF" },
  profileName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2C1810",
    marginBottom: 8,
  },
  sectionBadge: {
    backgroundColor: "#E8DDD0",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  sectionBadgeText: { fontSize: 13, color: "#8B7355", fontWeight: "600" },
  listContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8DDD0",
    marginBottom: 24,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F0E8",
    backgroundColor: "#FFFFFF",
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  rowIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFF8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: { fontSize: 15, fontWeight: "600", color: "#2C1810" },
  rowValue: { fontSize: 12, color: "#8B7355", marginTop: 2 },
  clearBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#E53935",
    marginHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    marginBottom: 16,
  },
  clearBtnText: { color: "#E53935", fontSize: 15, fontWeight: "700" },
  version: {
    textAlign: "center",
    color: "#C4B5A0",
    fontSize: 12,
    marginBottom: 32,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingTop: 12,
    paddingBottom: 24,
    paddingHorizontal: 16,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E8DDD0",
  },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navScanBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#8B4513",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
});
