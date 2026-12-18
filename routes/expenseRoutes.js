const express = require("express");
const Expense = require("../models/Expense");

const {
    createExpense,
    getExpenses,
    updateExpense,
    deleteExpense
} = require("../Controllers/expenseController");

//for temporaray dat store empty array for post 
let expenses = [];


//for create defferent routes and mange like post,get,put
const router = express.Router();

//GET API
router.get("/", getExpenses);

//Post API 
router.post("/", createExpense);

//put api 
router.put("/:id", updateExpense);

//delete api 
router.delete("/:id", deleteExpense);




module.exports = router;
