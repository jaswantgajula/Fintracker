import React from "react";
import { format } from "date-fns";
import { MdEdit, MdDelete } from "react-icons/md";
import { useCurrency } from "../utils/currencyFormatter";
import "./TransactionCard.css";

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
  const { formatCurrency } = useCurrency();
  const isIncome = transaction.type === "income";

  return (
    <div className="transaction-card glass-panel">
      <div className="tc-left">
        <div className={`tc-icon ${isIncome ? "income-icon" : "expense-icon"}`}>
          {isIncome ? "↓" : "↑"}
        </div>
        <div className="tc-details">
          <h4>{transaction.title}</h4>
          <span className="tc-category">{transaction.category}</span>
          <span className="tc-date">
            {format(new Date(transaction.date), "MMM dd, yyyy")}
          </span>
        </div>
      </div>

      <div className="tc-right">
        <div
          className={`tc-amount ${isIncome ? "text-success" : "text-danger"}`}
        >
          {isIncome ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </div>
        <div className="tc-actions">
          {onEdit && (
            <button
              className="btn-icon"
              onClick={() => onEdit(transaction)}
              aria-label="Edit"
            >
              <MdEdit size={18} />
            </button>
          )}
          {onDelete && (
            <button
              className="btn-icon text-danger"
              onClick={() => onDelete(transaction.id)}
              aria-label="Delete"
            >
              <MdDelete size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;
