const Expense = require("../models/Expense");
const authMiddleware = require("../middleware/authmiddleware");


router.post("/", authMiddleware, createExpense);
//post api 
const createExpense = async (req, res) => {
    try {
        if (!req.body.title || !req.body.amount) {
            return res.status(400).json({
                message: "Title and amount are required"
            });
        }

        const newExpense = new Expense(req.body);
        await newExpense.save();

        res.status(201).json(newExpense);
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


router.get("/", authMiddleware, getExpenses);
//get apat
const getExpenses = async (req, res) => {
    try {
    //backend read req and get all responses and shows to user that expences in json format data is came 
     // It fetches all expense documents from MongoDB
        const expenses = await Expense.find();
        res.status(200).json(expenses);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


router.put("/:id", authMiddleware, updateExpense);
 //put
 const updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json(expense);
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};



router.delete("/:id", authMiddleware, deleteExpense);
//delete
const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};




module.exports = { createExpense, getExpenses, updateExpense, deleteExpense }
