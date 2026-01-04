import express from "express";
import { addExpense, deleteExpense, getExpense, getSingleExpense, updateExpense } from "../controllers/expenseControllers.js";
const router = express.Router();

router.post("/insert", addExpense)
router.get("/view-all", getExpense)
router.delete("/delete/:id", deleteExpense)
router.put("/edit/:id", updateExpense)
router.get("/view/:id", getSingleExpense)

export default router
