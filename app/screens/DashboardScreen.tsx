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

export default function DashboardScreen() {
  const [workerName, setWorkerName] = useState("");
  const [sectionName, setSectionName] = useState("");
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const name = await AsyncStorage.getItem("workerName");
    const section = await AsyncStorage.getItem("sectionName");
    setWorkerName(name || "");
    setSectionName(section || "");
    const result = db.getAllSync(
      "SELECT * FROM products ORDER BY expiry_date ASC",
    );
    setProducts(result);
  };

  const getDaysLeft = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    return Math.ceil(
      (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );
  };

  const getColor = (days: number) => {
    if (isNaN(days) || days <= 7) return "#E53935";
    if (days <= 14) return "#F57C00";
    return "#2E7D32";
  };

  const expiredToday = products.filter(
    (p) => getDaysLeft(p.expiry_date) <= 0,
  ).length;
  const inThreeDays = products.filter(
    (p) => getDaysLeft(p.expiry_date) > 0 && getDaysLeft(p.expiry_date) <= 3,
  ).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.greeting}>Hello, {workerName}</Text>
        </View>
        <TouchableOpacity
          style={styles.bellBtn}
          onPress={() => Alert.alert("Notifications", "No new notifications")}
        >
          <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.overviewSection}>
        <Text style={styles.overviewLabel}>DAILY OVERVIEW</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>Expired Today</Text>
            <Text style={styles.statNum}>
              {String(expiredToday).padStart(2, "0")}
            </Text>
            <Text style={styles.statSub}>Items</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>In 3 Days</Text>
            <Text style={styles.statNum}>
              {String(inThreeDays).padStart(2, "0")}
            </Text>
            <Text style={styles.statSub}>Items</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Expiries</Text>
          <TouchableOpacity
            onPress={() => router.push("/screens/ProductListScreen")}
          >
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {products.slice(0, 4).map((p) => {
            const days = getDaysLeft(p.expiry_date);
            const color = getColor(days);
            let statusText = `${days} Days Left`;
            if (days <= 0) statusText = "Expired";
            else if (days === 1) statusText = "1 Day Left";
            else if (isNaN(days)) statusText = "Invalid";

            return (
              <View key={p.id} style={styles.productCard}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{p.name}</Text>
                  <View style={styles.productDateRow}>
                    <Ionicons
                      name="calendar-outline"
                      size={12}
                      color="#8B7355"
                    />
                    <Text style={styles.productDate}>
                      {" "}
                      Expires: {p.expiry_date}
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: color + "20" },
                  ]}
                >
                  <Text style={[styles.statusText, { color }]}>
                    {statusText}
                  </Text>
                </View>
              </View>
            );
          })}

          <TouchableOpacity
            style={styles.addProductCard}
            onPress={() => router.push("/screens/AddProductScreen")}
          >
            <Ionicons name="barcode-outline" size={32} color="#8B7355" />
            <Text style={styles.addProductText}>
              Scan new items to track their freshness automatically.
            </Text>
            <View style={styles.addProductBtn}>
              <Text style={styles.addProductBtnText}>+ Add Product</Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.replace("/screens/DashboardScreen")}
        >
          <Ionicons name="home" size={24} color="#8B4513" />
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
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/screens/SettingsScreen")}
        >
          <Ionicons name="person-outline" size={24} color="#8B7355" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2C1810" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: "#2C1810",
  },
  welcomeText: { fontSize: 13, color: "#C4A882", fontWeight: "400" },
  greeting: { fontSize: 22, fontWeight: "700", color: "#FFFFFF", marginTop: 2 },
  bellBtn: { padding: 8 },
  overviewSection: {
    backgroundColor: "#2C1810",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  overviewLabel: {
    fontSize: 11,
    color: "#8B7355",
    letterSpacing: 2,
    fontWeight: "600",
    marginBottom: 12,
  },
  statsRow: { flexDirection: "row", gap: 12 },
  statCard: {
    flex: 1,
    backgroundColor: "#3D2418",
    borderRadius: 16,
    padding: 16,
  },
  statTitle: {
    fontSize: 12,
    color: "#C4A882",
    fontWeight: "500",
    marginBottom: 8,
  },
  statNum: { fontSize: 32, fontWeight: "700", color: "#FFFFFF" },
  statSub: { fontSize: 12, color: "#8B7355", marginTop: 2 },
  body: {
    flex: 1,
    backgroundColor: "#F5F0E8",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: "#2C1810" },
  seeAll: { fontSize: 14, color: "#8B4513", fontWeight: "600" },
  productCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E8DDD0",
  },
  productInfo: { flex: 1 },
  productName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2C1810",
    marginBottom: 4,
  },
  productDateRow: { flexDirection: "row", alignItems: "center" },
  productDate: { fontSize: 12, color: "#8B7355" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: "700" },
  addProductCard: {
    backgroundColor: "#FFF8F0",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8DDD0",
    borderStyle: "dashed",
    marginBottom: 20,
  },
  addProductText: {
    fontSize: 13,
    color: "#8B7355",
    textAlign: "center",
    marginVertical: 12,
    lineHeight: 20,
  },
  addProductBtn: {
    backgroundColor: "#8B4513",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 50,
  },
  addProductBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },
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
