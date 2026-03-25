import React, { createContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export const FinanceContext = createContext();

// Mock Data for better showcase
const initialTransactions = [
  {
    id: uuidv4(),
    title: "Salary",
    amount: 85000,
    category: "Income",
    type: "income",
    date: new Date().toISOString(),
    notes: "Monthly salary",
    recurring: true,
  },
  {
    id: uuidv4(),
    title: "Groceries",
    amount: 4500,
    category: "Food",
    type: "expense",
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    notes: "Supermarket",
    recurring: false,
  },
  {
    id: uuidv4(),
    title: "Netflix",
    amount: 649,
    category: "Subscriptions",
    type: "expense",
    date: new Date(Date.now() - 5 * 86400000).toISOString(),
    notes: "Monthly subscript",
    recurring: true,
  },
  {
    id: uuidv4(),
    title: "Rent",
    amount: 18000,
    category: "Rent",
    type: "expense",
    date: new Date(Date.now() - 10 * 86400000).toISOString(),
    notes: "Apartment rent",
    recurring: true,
  },
  {
    id: uuidv4(),
    title: "Freelance work",
    amount: 15000,
    category: "Income",
    type: "income",
    date: new Date(Date.now() - 15 * 86400000).toISOString(),
    notes: "Web design project",
    recurring: false,
  },
];

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("finance_transactions");
    if (saved) return JSON.parse(saved);
    return initialTransactions;
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("finance_budget");
    if (saved) return JSON.parse(saved);
    return { monthlyBudget: 50000 };
  });

  useEffect(() => {
    localStorage.setItem("finance_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("finance_budget", JSON.stringify(budget));
  }, [budget]);

  const addTransaction = (transaction) => {
    setTransactions([{ ...transaction, id: uuidv4() }, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(
      transactions.map((t) => (t.id === id ? { ...t, ...updatedData } : t)),
    );
  };

  const updateBudget = (newBudget) => {
    setBudget({ monthlyBudget: newBudget });
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budget,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        updateBudget,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
