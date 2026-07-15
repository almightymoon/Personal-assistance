export type TransactionType = "add" | "spend";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  reason: string;
  createdAt: string; // ISO timestamp
}

export interface LedgerSummary {
  balance: number;
  totalAdded: number;
  totalSpent: number;
  transactionCount: number;
}
