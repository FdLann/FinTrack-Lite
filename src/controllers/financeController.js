import * as financeService from "../services/financeService.js";
import { Parser } from "json2csv";

export const createTransaction = (req, res) => {
  const { amount, type, category } = req.body;

  if (!amount || !type) {
    return res.status(400).json({ message: "Amount dan Type wajib diisi" });
  }

  const transaction = financeService.addTransaction(req.body);
  const budgetStatus = financeService.getBudgetStatus();

  res.status(201).json({
    message: budgetStatus.isOver
      ? "Transaksi berhasil, tapi budget melebihi limit!"
      : "Berhasil simpan",
    data: transaction,
    budgetStatus,
  });
};

export const exportToCSV = (req, res) => {
  const data = financeService.getAllTransactions();

  try {
    const parser = new Parser();
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment("laporan-keuangan.csv");
    return res.send(csv);
  } catch (err) {
    res.status(500).json({ error: "Gagal generate CSV" });
  }
};

export const getSummary = (req, res) => {
  res.json({
    transactions: financeService.getAllTransactions(),
    status: financeService.getBudgetStatus(),
  });
};

export const updateBudget = (req, res) => {
  const { limit } = req.body;
  if (limit === undefined || limit < 0) {
    return res.status(400).json({ message: "Limit budget tidak valid" });
  }
  const newLimit = financeService.setBudgetLimit(limit);
  res.json({ message: "Budget limit diperbarui", limit: newLimit });
};
