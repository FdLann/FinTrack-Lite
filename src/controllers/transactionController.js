// src/controllers/transactionController.js
const { Parser } = require("json2csv");
const { transactions } = require("../services/financeService");

export const exportCSV = (req, res) => {
  const fields = ["date", "category", "type", "amount", "note"];
  const opts = { fields };

  try {
    const parser = new Parser(opts);
    const csv = parser.parse(transactions);
    res.header("Content-Type", "text/csv");
    res.attachment("laporan-keuangan.csv");
    return res.send(csv);
  } catch (err) {
    res.status(500).send({ error: "Gagal export CSV" });
  }
};
