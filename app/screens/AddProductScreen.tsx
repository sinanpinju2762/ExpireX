import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import db from "../database/database";

export default function AddProductScreen() {
  const [name, setName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [quantity, setQuantity] = useState("");
  const [scanning, setScanning] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const handleScan = async () => {
    if (!permission?.granted) {
      await requestPermission();
    }
    setScanning(true);
  };

  const handleBarcode = (result: any) => {
    setScanning(false);
    setName(result.data);
  };

  const saveProduct = () => {
    if (!name || !expiryDate) {
      Alert.alert("Required", "Please enter product name and expiry date");
      return;
    }
    db.runSync(
      "INSERT INTO products (name, expiry_date, quantity) VALUES (?, ?, ?)",
      [name, expiryDate, quantity || "1"],
    );
    Alert.alert("Success", "Product saved!");
    setName("");
    setExpiryDate("");
    setQuantity("");
    router.back();
  };

  if (scanning) {
    return (
      <View style={styles.scanContainer}>
        <CameraView
          style={styles.camera}
          onBarcodeScanned={handleBarcode}
          barcodeScannerSettings={{ barcodeTypes: ["ean13", "ean8", "qr"] }}
        />
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => setScanning(false)}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Dark Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Product</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Scan Box */}
        <TouchableOpacity style={styles.scanBox} onPress={handleScan}>
          <View style={styles.scanCornerTL} />
          <View style={styles.scanCornerTR} />
          <View style={styles.scanCornerBL} />
          <View style={styles.scanCornerBR} />
          <Ionicons name="barcode-outline" size={48} color="#8B7355" />
          <Text style={styles.scanText}>SCAN BARCODE</Text>
        </TouchableOpacity>

        {/* Product Name */}
        <Text style={styles.label}>Product Name</Text>
        <View style={styles.inputWrapper}>
          <Ionicons
            name="basket-outline"
            size={18}
            color="#8B7355"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="e.g. Oat Milk"
            placeholderTextColor="#C4B5A0"
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Expiry Date */}
        <Text style={styles.label}>Expiry Date</Text>
        <View style={styles.inputWrapper}>
          <Ionicons
            name="calendar-outline"
            size={18}
            color="#8B7355"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#C4B5A0"
            value={expiryDate}
            onChangeText={setExpiryDate}
          />
        </View>

        {/* Quantity */}
        <Text style={styles.label}>Quantity</Text>
        <View style={styles.inputWrapper}>
          <Ionicons
            name="layers-outline"
            size={18}
            color="#8B7355"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="1"
            placeholderTextColor="#C4B5A0"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={saveProduct}>
          <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
          <Text style={styles.saveBtnText}>Add Product</Text>
        </TouchableOpacity>
      </ScrollView>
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
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFFFFF" },
  body: {
    flex: 1,
    backgroundColor: "#F5F0E8",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  scanBox: {
    backgroundColor: "#E8E0D5",
    borderRadius: 16,
    height: 180,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    borderWidth: 1.5,
    borderColor: "#C4B5A0",
    borderStyle: "dashed",
    position: "relative",
  },
  scanCornerTL: {
    position: "absolute",
    top: 12,
    left: 12,
    width: 20,
    height: 20,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: "#8B4513",
  },
  scanCornerTR: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 20,
    height: 20,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: "#8B4513",
  },
  scanCornerBL: {
    position: "absolute",
    bottom: 12,
    left: 12,
    width: 20,
    height: 20,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: "#8B4513",
  },
  scanCornerBR: {
    position: "absolute",
    bottom: 12,
    right: 12,
    width: 20,
    height: 20,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: "#8B4513",
  },
  scanText: {
    color: "#8B7355",
    fontSize: 12,
    letterSpacing: 2,
    marginTop: 8,
    fontWeight: "600",
  },
  label: { fontSize: 13, color: "#8B7355", marginBottom: 8, fontWeight: "500" },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E8DDD0",
    marginBottom: 20,
    paddingHorizontal: 14,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, padding: 16, fontSize: 16, color: "#2C1810" },
  saveBtn: {
    backgroundColor: "#8B4513",
    padding: 18,
    borderRadius: 50,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
    marginBottom: 40,
  },
  saveBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  scanContainer: { flex: 1, backgroundColor: "#000" },
  camera: { flex: 1 },
  cancelBtn: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#8B4513",
    padding: 16,
    borderRadius: 50,
    paddingHorizontal: 40,
  },
  cancelText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
