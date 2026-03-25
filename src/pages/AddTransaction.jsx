import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { MdSave } from "react-icons/md";
import { useTransactions } from "../hooks/useTransactions";
import "./AddTransaction.css";

const schema = yup.object().shape({
  title: yup
    .string()
    .required("Title is required")
    .min(3, "Title is too short"),
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .required("Amount is required")
    .positive("Amount must be positive"),
  category: yup.string().required("Please select a category"),
  date: yup.date().required("Date is required").typeError("Invalid date"),
  type: yup.string().oneOf(["income", "expense"]).required("Type is required"),
  notes: yup.string().max(250, "Notes too long"),
  recurring: yup.boolean(),
});

const EXPENSE_CATEGORIES = [
  "Food",
  "Travel",
  "Rent",
  "Shopping",
  "Entertainment",
  "Health",
  "Utilities",
  "Subscriptions",
  "Other",
];
const INCOME_CATEGORIES = [
  "Salary",
  "Freelance",
  "Investments",
  "Gifts",
  "Other",
];

const AddTransaction = () => {
  const { addTransaction } = useTransactions();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: "expense",
      recurring: false,
      date: new Date().toISOString().substring(0, 10),
    },
  });

  const selectedType = watch("type");
  const categories =
    selectedType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const onSubmit = (data) => {
    try {
      addTransaction({
        ...data,
        date: new Date(data.date).toISOString(), // normalize date
      });
      toast.success("Transaction added successfully!");
      reset();
      navigate("/transactions");
    } catch (err) {
      toast.error("Failed to add transaction.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="add-target-container"
    >
      <div className="page-header">
        <h1>Add Transaction</h1>
        <p>Record your income or expense activities.</p>
      </div>

      <div className="form-container glass-panel">
        <form onSubmit={handleSubmit(onSubmit)} className="transaction-form">
          <div className="form-group type-selector">
            <label
              className={`radio-label ${selectedType === "income" ? "active-income" : ""}`}
            >
              <input type="radio" value="income" {...register("type")} />
              Income
            </label>
            <label
              className={`radio-label ${selectedType === "expense" ? "active-expense" : ""}`}
            >
              <input type="radio" value="expense" {...register("type")} />
              Expense
            </label>
          </div>

          <div className="grid-cols-2">
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                placeholder="e.g. Grocery Shopping"
                {...register("title")}
              />
              <span className="error-text">{errors.title?.message}</span>
            </div>

            <div className="form-group">
              <label>Amount (₹)</label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register("amount")}
              />
              <span className="error-text">{errors.amount?.message}</span>
            </div>

            <div className="form-group">
              <label>Category</label>
              <select {...register("category")}>
                <option value="">Select Category...</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <span className="error-text">{errors.category?.message}</span>
            </div>

            <div className="form-group">
              <label>Date</label>
              <input type="date" {...register("date")} />
              <span className="error-text">{errors.date?.message}</span>
            </div>
          </div>

          <div className="form-group">
            <label>Notes (Optional)</label>
            <textarea
              rows="3"
              placeholder="Add some context..."
              {...register("notes")}
            ></textarea>
            <span className="error-text">{errors.notes?.message}</span>
          </div>

          <div className="form-group checkbox-group">
            <label
              className="flex-center"
              style={{
                justifyContent: "flex-start",
                gap: "0.5rem",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                {...register("recurring")}
                className="custom-checkbox"
              />
              <span>
                Mark as recurring transaction (e.g. monthly subscription)
              </span>
            </label>
          </div>

          <div style={{ marginTop: "2rem" }}>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex-center"
              style={{ width: "100%", gap: "0.5rem" }}
            >
              <MdSave size={20} />
              {isSubmitting ? "Saving..." : "Save Transaction"}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default AddTransaction;
