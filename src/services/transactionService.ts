import api from "../api/api";
import type { Transaction, TransactionInput } from "../types";

export const transactionService = {
  getAll: async () => {
    const response = await api.get<Transaction[]>("/Transactions");
    return response.data;
  },

  create: async (transaction: TransactionInput) => {
    const response = await api.post<Transaction>("/Transactions", transaction);
    return response.data;
  },

  update: async (id: number, transaction: TransactionInput) => {
    const response = await api.put<Transaction>(
      `/Transactions/${id}`,
      transaction,
    );
    return response.data;
  },

  delete: async (id: number) => {
    await api.delete(`/Transactions/${id}`);
  },

  getReport: async () => {
    const response = await api.get<any[]>("/Transactions/report");
    return response.data;
  },
};
