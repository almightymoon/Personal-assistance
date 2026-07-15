import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  SafeAreaView,
} from "react-native";
import {
  getTransactions,
  addTransaction,
  removeTransaction,
  computeSummary,
} from "../storage/ledgerStorage";
import { Transaction, TransactionType, LedgerSummary } from "../types/ledger";
import TransactionItem from "../components/TransactionItem";

export default function LedgerScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<LedgerSummary>({
    balance: 0,
    totalAdded: 0,
    totalSpent: 0,
    transactionCount: 0,
  });
  const [type, setType] = useState<TransactionType>("spend");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const data = await getTransactions();
    setTransactions(data);
    setSummary(computeSummary(data));
  }, []);

  useEffect(() => {
    (async () => {
      await refresh();
      setLoading(false);
    })();
  }, [refresh]);

  async function handleSubmit() {
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0) {
      Alert.alert("Enter a valid amount", "Amount must be a number greater than 0.");
      return;
    }
    await addTransaction(type, parsedAmount, reason);
    setAmount("");
    setReason("");
    await refresh();
  }

  function handleDelete(id: string) {
    Alert.alert("Remove entry", "Delete this transaction?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await removeTransaction(id);
          await refresh();
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <Text style={styles.headerLabel}>Current Balance</Text>
          <Text
            style={[
              styles.balance,
              summary.balance < 0 ? styles.balanceNegative : styles.balancePositive,
            ]}
          >
            {summary.balance.toLocaleString()}
          </Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryItem}>
              Added: <Text style={styles.summaryValueAdd}>+{summary.totalAdded.toLocaleString()}</Text>
            </Text>
            <Text style={styles.summaryItem}>
              Spent: <Text style={styles.summaryValueSpend}>-{summary.totalSpent.toLocaleString()}</Text>
            </Text>
          </View>
        </View>

        <View style={styles.form}>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[styles.toggleBtn, type === "add" && styles.toggleBtnActiveAdd]}
              onPress={() => setType("add")}
            >
              <Text style={[styles.toggleText, type === "add" && styles.toggleTextActive]}>
                + Add Balance
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, type === "spend" && styles.toggleBtnActiveSpend]}
              onPress={() => setType("spend")}
            >
              <Text style={[styles.toggleText, type === "spend" && styles.toggleTextActive]}>
                - Spend
              </Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Amount"
            placeholderTextColor="#9AA5B1"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <TextInput
            style={styles.input}
            placeholder={type === "add" ? "Reason (e.g. Salary, Gift)" : "Reason (e.g. Groceries, Rent)"}
            placeholderTextColor="#9AA5B1"
            value={reason}
            onChangeText={setReason}
          />
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitText}>
              {type === "add" ? "Add to Balance" : "Log Expense"}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          style={styles.list}
          data={transactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TransactionItem transaction={item} onDelete={handleDelete} />
          )}
          ListEmptyComponent={
            !loading ? (
              <View style={styles.empty}>
                <Text style={styles.emptyText}>
                  No entries yet. Add your first balance or expense above.
                </Text>
              </View>
            ) : null
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },
  flex: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1F5",
  },
  headerLabel: { fontSize: 13, color: "#8A97A6", marginBottom: 4 },
  balance: { fontSize: 36, fontWeight: "800" },
  balancePositive: { color: "#1F3864" },
  balanceNegative: { color: "#B91C1C" },
  summaryRow: { flexDirection: "row", marginTop: 8 },
  summaryItem: { fontSize: 13, color: "#556070", marginRight: 20 },
  summaryValueAdd: { color: "#2E7D32", fontWeight: "700" },
  summaryValueSpend: { color: "#B91C1C", fontWeight: "700" },
  form: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  toggleRow: { flexDirection: "row", marginBottom: 10 },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D8DEE6",
    alignItems: "center",
    marginRight: 8,
  },
  toggleBtnActiveAdd: { backgroundColor: "#2E7D32", borderColor: "#2E7D32" },
  toggleBtnActiveSpend: { backgroundColor: "#B91C1C", borderColor: "#B91C1C" },
  toggleText: { fontSize: 14, fontWeight: "600", color: "#556070" },
  toggleTextActive: { color: "#FFFFFF" },
  input: {
    borderWidth: 1,
    borderColor: "#D8DEE6",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 15,
    color: "#1F2933",
  },
  submitBtn: {
    backgroundColor: "#2E74B5",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 4,
  },
  submitText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
  list: { flex: 1, marginTop: 4 },
  empty: { padding: 30, alignItems: "center" },
  emptyText: { color: "#8A97A6", textAlign: "center", fontSize: 14 },
});
