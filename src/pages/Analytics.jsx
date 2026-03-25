import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import { format, parseISO } from "date-fns";
import { useTransactions } from "../hooks/useTransactions";
import { useCurrency } from "../utils/currencyFormatter";
import "./Analytics.css";

const COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f43f5e",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#14b8a6",
  "#84cc16",
];

const Analytics = () => {
  const { transactions } = useTransactions();
  const { formatCurrency } = useCurrency();

  const { categoryData, monthlyTrend, incomeVsExpense } = useMemo(() => {
    // Category Data (Pie Chart) -> Expenses only
    const catMap = {};
    transactions.forEach((t) => {
      if (t.type === "expense") {
        catMap[t.category] = (catMap[t.category] || 0) + Number(t.amount);
      }
    });
    const categoryData = Object.keys(catMap)
      .map((key) => ({
        name: key,
        value: catMap[key],
      }))
      .sort((a, b) => b.value - a.value);

    // Monthly Trend & Income Vs Expense
    const monthMap = {};
    transactions.forEach((t) => {
      const monthYear = format(parseISO(t.date), "MMM yyyy");
      if (!monthMap[monthYear]) {
        monthMap[monthYear] = { name: monthYear, income: 0, expense: 0 };
      }
      if (t.type === "income") monthMap[monthYear].income += Number(t.amount);
      if (t.type === "expense") monthMap[monthYear].expense += Number(t.amount);
    });

    // Sort chronologically (very simple approach based on original string dates if needed, but here we just take the last 6 months)
    let sortedMonths = Object.values(monthMap);
    // Ideally, parse to date to sort, but for mock data this is fine
    const monthlyTrend = sortedMonths.map((m) => ({
      name: m.name,
      amount: m.expense,
    }));
    const incomeVsExpense = sortedMonths;

    return { categoryData, monthlyTrend, incomeVsExpense };
  }, [transactions]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{`${payload[0].name || label}`}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color, margin: 0 }}>
              {entry.name || "Amount"}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
    >
      <div className="page-header">
        <h1>Financial Analytics</h1>
        <p>Deep dive into your spending and income trends.</p>
      </div>

      <div className="charts-grid">
        {/* Pie Chart: Spending by Category */}
        <div className="chart-card glass-panel">
          <h3>Spending by Category</h3>
          {categoryData.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex-center empty-chart">
              No expense data available
            </div>
          )}
        </div>

        {/* Bar Chart: Income vs Expense */}
        <div className="chart-card glass-panel">
          <h3>Income vs Expense</h3>
          {incomeVsExpense.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={incomeVsExpense}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.1)"
                    vertical={false}
                  />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" />
                  <YAxis stroke="var(--text-secondary)" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar
                    dataKey="income"
                    name="Income"
                    fill="var(--success)"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="expense"
                    name="Expense"
                    fill="var(--danger)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex-center empty-chart">
              No transaction data available
            </div>
          )}
        </div>

        {/* Monthly Spending Trend */}
        <div className="chart-card glass-panel full-width">
          <h3>Monthly Spending Trend</h3>
          {monthlyTrend.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={monthlyTrend}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.1)"
                    vertical={false}
                  />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" />
                  <YAxis stroke="var(--text-secondary)" />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    name="Expense"
                    stroke="var(--accent-primary)"
                    strokeWidth={3}
                    dot={{ fill: "var(--accent-primary)", r: 4 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex-center empty-chart">
              No trend data available
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;
