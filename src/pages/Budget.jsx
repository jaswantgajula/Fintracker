import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { MdAccountBalanceWallet, MdCheckCircle } from "react-icons/md";
import { useBudget } from "../hooks/useBudget";
import { useCurrency } from "../utils/currencyFormatter";
import "./Budget.css";

const Budget = () => {
  const { budget, updateBudget, stats } = useBudget();
  const { formatCurrency } = useCurrency();

  const [newBudget, setNewBudget] = useState(budget);
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveBudget = (e) => {
    e.preventDefault();
    const val = Number(newBudget);
    if (val > 0) {
      updateBudget(val);
      setIsEditing(false);
      toast.success("Budget updated successfully!");
    } else {
      toast.error("Budget must be greater than 0");
    }
  };

  const getProgressColor = (percentage) => {
    if (percentage < 50) return "var(--success)";
    if (percentage < 85) return "var(--warning)";
    return "var(--danger)";
  };

  const progressColor = getProgressColor(stats.percentageUsed);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
    >
      <div className="page-header">
        <h1>Budget Tracking</h1>
        <p>Monitor your monthly spending limits.</p>
      </div>

      <div className="budget-controls glass-panel">
        <div className="bc-header">
          <MdAccountBalanceWallet size={40} color="var(--accent-primary)" />
          <div>
            <h2>Monthly Budget Limit</h2>
            <p>Set a target and stay within your limits.</p>
          </div>
        </div>

        {isEditing ? (
          <form className="budget-form" onSubmit={handleSaveBudget}>
            <input
              type="number"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              autoFocus
            />
            <button
              type="submit"
              className="btn-primary flex-center"
              style={{ gap: "0.4rem" }}
            >
              <MdCheckCircle size={18} /> Save
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </form>
        ) : (
          <div className="budget-display">
            <h2>{formatCurrency(budget)}</h2>
            <button
              className="btn-secondary"
              onClick={() => setIsEditing(true)}
            >
              Change Limit
            </button>
          </div>
        )}
      </div>

      <div className="budget-stats grid-cols-3">
        <div className="glass-panel metric-box">
          <p>Total Spent</p>
          <h3 className="text-danger">{formatCurrency(stats.totalSpent)}</h3>
        </div>
        <div className="glass-panel metric-box">
          <p>Remaining Budget</p>
          <h3 className={stats.remaining >= 0 ? "text-success" : "text-danger"}>
            {formatCurrency(stats.remaining)}
          </h3>
        </div>
        <div className="glass-panel metric-box">
          <p>Usage</p>
          <h3>{stats.percentageUsed.toFixed(1)}%</h3>
        </div>
      </div>

      <div className="glass-panel progress-container">
        <div className="flex-between mb-4">
          <h3>Progress Visualization</h3>
          <span>{stats.percentageUsed.toFixed(0)}% Used</span>
        </div>

        <div className="progress-bar-bg">
          <motion.div
            className="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${stats.percentageUsed}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ backgroundColor: progressColor }}
          />
        </div>

        <p className="progress-note">
          {stats.percentageUsed >= 100
            ? "⚠️ You have exceeded your monthly budget!"
            : stats.percentageUsed > 80
              ? "Warning: You are approaching your budget limit."
              : "You are comfortably within your budget."}
        </p>
      </div>
    </motion.div>
  );
};

export default Budget;
