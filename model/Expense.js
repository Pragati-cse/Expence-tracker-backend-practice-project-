const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
          title: {
    type: String,
    required: true
},
amount: {
    type: Number,
    required: true,
    min:1
},
category: {
    type: String
},
date: {
    type: Date,
    default: Date.now
},

userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
}
});



const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;