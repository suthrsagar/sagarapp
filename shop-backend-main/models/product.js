const mongoose = require("mongoose");
const productschema = new mongoose.Schema({

    Email: {
        type: String,
    },
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        require: true,
    },

    Name: {
        type: String,
        require: true,

    },
    Category: {
        type: String,
        require: true
    },
    HSN: {
        type: String,

    },
    SellPrice: {
        type: String,
        require: true
    },
    CostPrice: {
        type: String,
        require: true
    },
    StockQuantity: {
        type: String,
        require: true
    },
    Unit: {
        type: String,
        require: true
    },
    ProductImage: {
        type: String,
    }

})
const product = mongoose.model("product", productschema);
module.exports = product;