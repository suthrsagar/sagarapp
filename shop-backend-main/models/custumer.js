const mongoose = require("mongoose");
const Custmershema = new mongoose.Schema({
    CustomerName: {
        type: String,
        require: true
    },
    MobileNumber: {
        type: Number,
        require: true
    },
    Email: {
        type: String,

    },
    Address: {
        type: String,
        require: true
    },
    City: {
        type: String,
        require: true
    },
    Pincode: {
        type: Number,
        require: true
    },

});
const Custmer = mongoose.model("custmer", Custmershema);
module.exports = Custmer;