import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTransactions } from "../hooks/useTransactions";
import { useCurrency } from "../utils/currencyFormatter";
import TransactionCard from "../components/TransactionCard";
import {
  MdTrendingUp,
  MdTrendingDown,
  MdAccountBalanceWallet,
  MdStar,
} from "react-icons/md";
import CurrencyWidget from "../components/CurrencyWidget";
import "./Dashboard.css";

const Dashboard = () => {
  const { transactions } = useTransactions();
  const { formatCurrency } = useCurrency();

  const metrics = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((acc, curr) => acc + Number(curr.amount), 0);

    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, curr) => acc + Number(curr.amount), 0);

    const netBalance = totalIncome - totalExpenses;

    // Top Category
    const categoryTotals = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        categoryTotals[t.category] =
          (categoryTotals[t.category] || 0) + Number(t.amount);
      });

    let topCategory = "None";
    let maxSpent = 0;

    Object.entries(categoryTotals).forEach(([cat, amount]) => {
      if (amount > maxSpent) {
        maxSpent = amount;
        topCategory = cat;
      }
    });

    return { totalIncome, totalExpenses, netBalance, topCategory };
  }, [transactions]);

  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
    >
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Your financial overview at a glance.</p>
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid grid-cols-4">
        <div className="metric-card glass-panel">
          <div
            className="mc-icon"
            style={{
              background: "rgba(59, 130, 246, 0.1)",
              color: "var(--info)",
            }}
          >
            <MdAccountBalanceWallet size={24} />
          </div>
          <p>Net Balance</p>
          <h3>{formatCurrency(metrics.netBalance)}</h3>
        </div>

        <div className="metric-card glass-panel">
          <div className="mc-icon income-icon">
            <MdTrendingUp size={24} />
          </div>
          <p>Total Income</p>
          <h3 className="text-success">
            {formatCurrency(metrics.totalIncome)}
          </h3>
        </div>

        <div className="metric-card glass-panel">
          <div className="mc-icon expense-icon">
            <MdTrendingDown size={24} />
          </div>
          <p>Total Expenses</p>
          <h3 className="text-danger">
            {formatCurrency(metrics.totalExpenses)}
          </h3>
        </div>

        <div className="metric-card glass-panel">
          <div
            className="mc-icon"
            style={{
              background: "rgba(139, 92, 246, 0.1)",
              color: "var(--accent-secondary)",
            }}
          >
            <MdStar size={24} />
          </div>
          <p>Top Spends (Category)</p>
          <h3>{metrics.topCategory}</h3>
        </div>
      </div>

      <div className="dashboard-sections grid-cols-2">
        <div className="recent-transactions">
          <div className="flex-between mb-4">
            <h2>Recent Transactions</h2>
            <Link
              to="/transactions"
              className="btn-secondary"
              style={{ padding: "0.4rem 1rem", fontSize: "0.9rem" }}
            >
              View All
            </Link>
          </div>

          <div className="transaction-list">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((t) => (
                <TransactionCard key={t.id} transaction={t} />
              ))
            ) : (
              <div
                className="glass-panel"
                style={{
                  padding: "2rem",
                  textAlign: "center",
                  color: "var(--text-secondary)",
                }}
              >
                No recent transactions found.
              </div>
            )}
          </div>
        </div>

        <div
          className="dashboard-charts"
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          <div>
            <div className="flex-between mb-4">
              <h2>Quick Insights</h2>
              <Link
                to="/analytics"
                className="btn-secondary"
                style={{ padding: "0.4rem 1rem", fontSize: "0.9rem" }}
              >
                Full Analytics
              </Link>
            </div>
            <div
              className="glass-panel flex-center"
              style={{
                height: "300px",
                flexDirection: "column",
                color: "var(--text-tertiary)",
              }}
            >
              <MdTrendingUp
                size={48}
                style={{ marginBottom: "1rem", opacity: 0.5 }}
              />
              <p>Go to Analytics page for detailed charts.</p>
            </div>
          </div>

          <CurrencyWidget />
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
