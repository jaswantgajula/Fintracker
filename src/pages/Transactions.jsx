import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { MdSearch, MdFilterList, MdAdd } from "react-icons/md";
import { useTransactions } from "../hooks/useTransactions";
import { useDebounce } from "../hooks/useDebounce";
import TransactionCard from "../components/TransactionCard";
import "./Transactions.css";

const Transactions = () => {
  const { transactions, deleteTransaction } = useTransactions();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);

  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterDate, setFilterDate] = useState("all"); // 'all', 'this_month', 'last_month'

  const [sortBy, setSortBy] = useState("date_desc");

  const filteredAndSorted = useMemo(() => {
    let result = [...transactions];

    // Search
    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(lowerSearch) ||
          (t.notes && t.notes.toLowerCase().includes(lowerSearch)),
      );
    }

    // Filter Type
    if (filterType !== "all") {
      result = result.filter((t) => t.type === filterType);
    }

    // Filter Category
    if (filterCategory !== "all") {
      result = result.filter((t) => t.category === filterCategory);
    }

    // Filter Date Range (very basic logic for showcase)
    if (filterDate !== "all") {
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      result = result.filter((t) => {
        const tDate = new Date(t.date);
        if (filterDate === "this_month") {
          return (
            tDate.getMonth() === currentMonth &&
            tDate.getFullYear() === currentYear
          );
        }
        if (filterDate === "last_month") {
          const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
          const year = currentMonth === 0 ? currentYear - 1 : currentYear;
          return tDate.getMonth() === lastMonth && tDate.getFullYear() === year;
        }
        return true;
      });
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "date_desc") return new Date(b.date) - new Date(a.date);
      if (sortBy === "date_asc") return new Date(a.date) - new Date(b.date);
      if (sortBy === "amount_desc") return b.amount - a.amount;
      if (sortBy === "amount_asc") return a.amount - b.amount;
      if (sortBy === "category") return a.category.localeCompare(b.category);
      return 0;
    });

    return result;
  }, [
    transactions,
    debouncedSearch,
    filterType,
    filterCategory,
    filterDate,
    sortBy,
  ]);

  // Extract unique categories for filter dropdown
  const allCategories = useMemo(() => {
    return Array.from(new Set(transactions.map((t) => t.category)));
  }, [transactions]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      deleteTransaction(id);
    }
  };

  const handleEdit = (t) => {
    // For a real app, route to edit form: navigate(`/transactions/new?id=${t.id}`)
    // We will just alert for now as edit wasn't fully fleshed out in AddForm
    toast.info("Edit mode can be wired directly to AddTransaction component");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
    >
      <div className="page-header flex-between mb-0">
        <div>
          <h1>Transactions</h1>
          <p>Review and filter all your past activities.</p>
        </div>
        <Link
          to="/transactions/new"
          className="btn-primary flex-center"
          style={{ gap: "0.5rem" }}
        >
          <MdAdd size={20} />
          <span>Add New</span>
        </Link>
      </div>

      <div className="controls-bar glass-panel">
        <div className="search-box">
          <MdSearch size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search by title or notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters-group">
          <div className="filter-item">
            <MdFilterList size={18} />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="filter-item">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {allCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-item">
            <select
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            >
              <option value="all">All Time</option>
              <option value="this_month">This Month</option>
              <option value="last_month">Last Month</option>
            </select>
          </div>

          <div className="filter-item">
            <span
              style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}
            >
              Sort by:
            </span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date_desc">Latest First</option>
              <option value="date_asc">Oldest First</option>
              <option value="amount_desc">Highest Amount</option>
              <option value="amount_asc">Lowest Amount</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>
      </div>

      <div className="transactions-container">
        {filteredAndSorted.length > 0 ? (
          filteredAndSorted.map((t) => (
            <TransactionCard
              key={t.id}
              transaction={t}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <div className="glass-panel empty-state">
            <p>No transactions match your criteria.</p>
            <button
              className="btn-secondary"
              onClick={() => {
                setSearchTerm("");
                setFilterType("all");
                setFilterCategory("all");
                setFilterDate("all");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Transactions;
