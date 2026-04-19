let transactions = [];
let budgetLimit = 0; // Default awal 0, nanti diisi user

export const getAllTransactions = () => transactions;

export const setBudgetLimit = (amount) => {
  budgetLimit = Number(amount);
  return budgetLimit;
};

export const addTransaction = (data) => {
  const newTransaction = {
    id: Date.now(),
    date: new Date().toISOString().split("T")[0],
    amount: Number(data.amount),
    type: data.type, // 'income' atau 'expense'
    category: (data.category || "umum").toLowerCase().trim(),
    note: data.note || "",
  };
  transactions.push(newTransaction);
  return newTransaction;
};

export const getBudgetStatus = () => {
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  return {
    totalExpense,
    totalIncome,
    limit: budgetLimit,
    isWarning: budgetLimit > 0 && totalExpense >= budgetLimit * 0.8,
    isOver: budgetLimit > 0 && totalExpense > budgetLimit,
    remaining: budgetLimit - totalExpense,
  };
};

export const getUniqueCategories = () => {
  const defaultCats = ["makan", "transport", "hiburan"];
  const userCats = transactions.map((t) => t.category.toLowerCase());
  // Gabungkan dan hapus duplikat pakai Set
  return [...new Set([...defaultCats, ...userCats])];
};

export const clearData = () => {
  transactions = [];
};
