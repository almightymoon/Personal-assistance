import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { clearAllTransactions } from "../storage/ledgerStorage";

export default function SettingsScreen() {
  function handleReset() {
    Alert.alert(
      "Reset all data",
      "This will permanently delete all ledger entries stored on this device. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await clearAllTransactions();
            Alert.alert("Done", "All ledger data has been cleared.");
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Data</Text>
        <Text style={styles.sectionDesc}>
          All data is stored locally on this device only. Nothing is sent to a server.
        </Text>
        <TouchableOpacity style={styles.dangerBtn} onPress={handleReset}>
          <Text style={styles.dangerText}>Reset all ledger data</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", padding: 20 },
  title: { fontSize: 26, fontWeight: "800", color: "#1F3864", marginBottom: 20 },
  section: { borderWidth: 1, borderColor: "#EEF1F5", borderRadius: 10, padding: 16 },
  sectionLabel: { fontSize: 15, fontWeight: "700", color: "#1F2933", marginBottom: 6 },
  sectionDesc: { fontSize: 13, color: "#556070", marginBottom: 14 },
  dangerBtn: {
    borderWidth: 1,
    borderColor: "#B91C1C",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  dangerText: { color: "#B91C1C", fontWeight: "700" },
});
