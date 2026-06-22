import { Ionicons } from "@expo/vector-icons";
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

export default function ProductListScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const result = db.getAllSync(
      "SELECT * FROM products ORDER BY expiry_date ASC",
    );
    setProducts(result);
  };

  const deleteProduct = (id: number) => {
    Alert.alert("Delete", "Remove this product?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          db.runSync("DELETE FROM products WHERE id = ?", [id]);
          loadProducts();
        },
      },
    ]);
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

  const getLabel = (days: number) => {
    if (isNaN(days)) return "INVALID";
    if (days <= 0) return "URGENT";
    if (days <= 7) return "URGENT";
    if (days <= 14) return "WARNING";
    return "SAFE";
  };

  const filtered = products.filter((p) => {
    const days = getDaysLeft(p.expiry_date);
    if (filter === "expiring") return days <= 7 || isNaN(days);
    if (filter === "warning") return days > 7 && days <= 14;
    if (filter === "safe") return days > 14 && !isNaN(days);
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace("/screens/DashboardScreen")}
        >
          <Ionicons name="menu-outline" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ExpireX</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => router.push("/screens/AddProductScreen")}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>All Products</Text>
        <Text style={styles.subtitle}>
          You have {products.length} items tracked in your inventory
        </Text>

        <View style={styles.filtersRow}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContent}
          >
            {["all", "expiring", "warning", "safe"].map((f) => (
              <TouchableOpacity
                key={f}
                style={[styles.filterBtn, filter === f && styles.filterActive]}
                onPress={() => setFilter(f)}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === f && styles.filterTextActive,
                  ]}
                >
                  {f === "all"
                    ? "All"
                    : f === "expiring"
                      ? "Expiring Soon"
                      : f.charAt(0).toUpperCase() + f.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {filtered.length === 0 ? (
            <Text style={styles.emptyText}>No products found</Text>
          ) : (
            filtered.map((p) => {
              const days = getDaysLeft(p.expiry_date);
              const color = getColor(days);
              const label = getLabel(days);
              let daysText = `Days Left: ${days}`;
              if (days <= 0) daysText = "Expired";
              else if (isNaN(days)) daysText = "Invalid Date";

              return (
                <TouchableOpacity
                  key={p.id}
                  style={styles.card}
                  onLongPress={() => deleteProduct(p.id)}
                >
                  <View style={styles.cardLeft}>
                    <View style={styles.cardTopRow}>
                      <Text style={styles.productName}>{p.name}</Text>
                      <View
                        style={[
                          styles.badge,
                          { backgroundColor: color + "20" },
                        ]}
                      >
                        <Text style={[styles.badgeText, { color }]}>
                          {label}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.cardDateRow}>
                      <Ionicons
                        name="calendar-outline"
                        size={12}
                        color="#8B7355"
                      />
                      <Text style={styles.productDate}>
                        {" "}
                        Exp: {p.expiry_date}
                      </Text>
                    </View>
                    <View style={styles.cardBottomRow}>
                      <View style={styles.qtyBadge}>
                        <Text style={styles.qtyText}>Qty: {p.quantity}</Text>
                      </View>
                      <Text style={[styles.daysLeft, { color }]}>
                        {daysText}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.replace("/screens/DashboardScreen")}
        >
          <Ionicons name="home-outline" size={24} color="#8B7355" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="list" size={24} color="#8B4513" />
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
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
    backgroundColor: "#2C1810",
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#8B4513" },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#8B4513",
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    flex: 1,
    backgroundColor: "#F5F0E8",
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  title: { fontSize: 26, fontWeight: "700", color: "#2C1810" },
  subtitle: { fontSize: 13, color: "#8B7355", marginTop: 4, marginBottom: 16 },
  filtersRow: { marginBottom: 16 },
  filtersContent: { gap: 8, paddingRight: 24 },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8DDD0",
  },
  filterActive: { backgroundColor: "#8B4513", borderColor: "#8B4513" },
  filterText: { fontSize: 13, color: "#8B7355", fontWeight: "600" },
  filterTextActive: { color: "#FFFFFF" },
  scrollContent: { paddingBottom: 20 },
  card: {
    backgroundColor: "#FFFFFF",
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8DDD0",
  },
  cardLeft: { flex: 1 },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  productName: { fontSize: 16, fontWeight: "700", color: "#2C1810", flex: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 11, fontWeight: "700" },
  cardDateRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  productDate: { fontSize: 12, color: "#8B7355" },
  cardBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  qtyBadge: {
    backgroundColor: "#F5F0E8",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  qtyText: { fontSize: 12, color: "#8B7355", fontWeight: "600" },
  daysLeft: { fontSize: 13, fontWeight: "700" },
  emptyText: {
    textAlign: "center",
    color: "#8B7355",
    marginTop: 60,
    fontSize: 16,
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
