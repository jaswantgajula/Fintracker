import { useContext, useMemo } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { isSameMonth, parseISO } from 'date-fns';

export const useBudget = () => {
  const context = useContext(FinanceContext);
  
  if (!context) {
    throw new Error('useBudget must be used within a FinanceProvider');
  }
  
  const { budget, updateBudget, transactions } = context;
  
  const budgetStats = useMemo(() => {
    const now = new Date();
    
    // Filter for current month's expenses
    const currentMonthExpenses = transactions.filter(t => {
      const isExpense = t.type === 'expense';
      const isThisMonth = t.date ? isSameMonth(parseISO(t.date), now) : true;
      return isExpense && isThisMonth;
    });
    
    const totalSpent = currentMonthExpenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
    const remaining = budget.monthlyBudget - totalSpent;
    const percentageUsed = budget.monthlyBudget > 0 
      ? Math.min(100, (totalSpent / budget.monthlyBudget) * 100) 
      : 0;

    return {
      totalSpent,
      remaining,
      percentageUsed
    };
  }, [transactions, budget]);

  return {
    budget: budget.monthlyBudget,
    updateBudget,
    stats: budgetStats
  };
};
