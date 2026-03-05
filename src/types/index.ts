export interface Person {
  id: number;
  name: string;
  age: number;
}

export const CategoryPurpose = {
  Expense: 0,
  Income: 1,
  Both: 2,
} as const;

export type CategoryPurposeType =
  (typeof CategoryPurpose)[keyof typeof CategoryPurpose];

export interface Category {
  id: number;
  description: string;
  purpose: CategoryPurposeType;
}

export interface Transaction {
  id: number;
  description: string;
  value: number;
  date: string;
  type: "Expense" | "Income";
  personId: number;
  personName: string;
  categoryId: number;
  categoryDescription: string;
}

export interface TransactionInput {
  description: string;
  value: number;
  date: string;
  type: number;
  personId: number;
  categoryId: number;
}

export interface PersonReport {
  personId: number;
  personName: string;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
