import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Transaction } from "../types/ledger";

interface Props {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) +
    " · " +
    d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

export default function TransactionItem({ transaction, onDelete }: Props) {
  const isAdd = transaction.type === "add";
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <View style={[styles.badge, isAdd ? styles.badgeAdd : styles.badgeSpend]}>
          <Text style={styles.badgeText}>{isAdd ? "+" : "-"}</Text>
        </View>
        <View style={styles.textCol}>
          <Text style={styles.reason} numberOfLines={1}>
            {transaction.reason}
          </Text>
          <Text style={styles.date}>{formatDate(transaction.createdAt)}</Text>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={[styles.amount, isAdd ? styles.amountAdd : styles.amountSpend]}>
          {isAdd ? "+" : "-"}
          {transaction.amount.toLocaleString()}
        </Text>
        <TouchableOpacity onPress={() => onDelete(transaction.id)} hitSlop={10}>
          <Text style={styles.delete}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1F5",
  },
  left: { flexDirection: "row", alignItems: "center", flex: 1, marginRight: 8 },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  badgeAdd: { backgroundColor: "#E3F5E7" },
  badgeSpend: { backgroundColor: "#FDEAEA" },
  badgeText: { fontWeight: "700", fontSize: 15, color: "#333" },
  textCol: { flexShrink: 1 },
  reason: { fontSize: 15, fontWeight: "600", color: "#1F2933" },
  date: { fontSize: 12, color: "#8A97A6", marginTop: 2 },
  right: { alignItems: "flex-end" },
  amount: { fontSize: 15, fontWeight: "700", marginBottom: 4 },
  amountAdd: { color: "#2E7D32" },
  amountSpend: { color: "#B91C1C" },
  delete: { fontSize: 12, color: "#B45309" },
});
