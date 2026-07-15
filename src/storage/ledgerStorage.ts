import AsyncStorage from "@react-native-async-storage/async-storage";
import { Transaction, LedgerSummary } from "../types/ledger";

const STORAGE_KEY = "@personal_copilot/ledger_transactions";

/**
 * Local-first storage for the manual balance ledger.
 * Everything lives on-device via AsyncStorage — no backend server involved.
 */

export async function getTransactions(): Promise<Transaction[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: Transaction[] = JSON.parse(raw);
    // Most recent first
    return parsed.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch (err) {
    console.error("Failed to load transactions", err);
    return [];
  }
}

export async function addTransaction(
  type: Transaction["type"],
  amount: number,
  reason: string
): Promise<Transaction> {
  const transactions = await getTransactions();
  const newTransaction: Transaction = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    amount: Math.abs(amount),
    reason: reason.trim() || (type === "add" ? "Balance added" : "Unspecified expense"),
    createdAt: new Date().toISOString(),
  };
  const updated = [newTransaction, ...transactions];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newTransaction;
}

export async function removeTransaction(id: string): Promise<void> {
  const transactions = await getTransactions();
  const updated = transactions.filter((t) => t.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function computeSummary(transactions: Transaction[]): LedgerSummary {
  let totalAdded = 0;
  let totalSpent = 0;
  for (const t of transactions) {
    if (t.type === "add") totalAdded += t.amount;
    else totalSpent += t.amount;
  }
  return {
    balance: totalAdded - totalSpent,
    totalAdded,
    totalSpent,
    transactionCount: transactions.length,
  };
}

export async function clearAllTransactions(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
