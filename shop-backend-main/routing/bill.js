const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Bill = require("../models/bill");

router.post("/bill/create", auth, async (req, res) => {
    try {
        const {
            CustomerID,
            CustomerName,
            ProductID,
            ProductName,
            Quantity,
            SellPrice,
            TotalPrice,
            PaidAmount,
            RemainingAmount,
            Status,
            Method,
        } = req.body;

        const bill = new Bill({
            userID: req.user.id,
            CustomerID,
            CustomerName,
            ProductID,
            ProductName,
            Quantity,
            SellPrice,
            TotalPrice,
            PaidAmount,
            RemainingAmount,
            Status,
            Method,
        });

        const savedBill = await bill.save();

        return res.status(200).json({
            success: true,
            message: "Bill created successfully",
            data: savedBill,
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
});

router.post("/bill/user/show", auth, async (req, res) => {
    try {
        const bills = await Bill.find({
            userID: req.user.id,
        }).sort({ Date: -1 });

        return res.status(200).json({
            success: true,
            data: bills,
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
});

module.exports = router;

