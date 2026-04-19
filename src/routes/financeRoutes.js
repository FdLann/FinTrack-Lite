import express from "express";
import * as financeController from "../controllers/financeController.js";

const router = express.Router();

router.post("/add", financeController.createTransaction);
router.post("/set-budget", financeController.updateBudget);
router.get("/summary", financeController.getSummary);
router.get("/export", financeController.exportToCSV);

export default router;
