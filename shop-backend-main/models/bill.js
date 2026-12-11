const mongoose = require("mongoose");

const billschema = new mongoose.Schema({
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    CustomerID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "custmer",
        required: true,
    },
    CustomerName: {
        type: String,
        required: true,
    },
    ProductID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true,
    },
    ProductName: {
        type: String,
        required: true,
    },
    Quantity: {
        type: Number,
        required: true,
    },
    SellPrice: {
        type: Number,
        required: true,
    },
    TotalPrice: {
        type: Number,
        required: true,
    },
    PaidAmount: {
        type: Number,
        default: 0,
    },
    RemainingAmount: {
        type: Number,
        default: 0,
    },
    Status: {
        type: String,
        required: true,
    },
    Method: {
        type: String,
        default: "Cash",
    },
    Date: {
        type: Date,
        default: Date.now,
    },
});

const Bill = mongoose.model("bill", billschema);
module.exports = Bill;

