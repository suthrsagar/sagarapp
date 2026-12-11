const mongoose = require("mongoose");
const userschema = new mongoose.Schema({
    ShopName: {
        type: String,
        require: true
    },
    OwerName: {
        type: String,
        require: true
    },
    Mobile: {
        type: Number,
        require: true,
        unique: true
    },
    Email: {
        type: String,
        require: true,
        unique: true
    },
    Userpassword: {
        type: String,
        require: true

    },
    Address: {
        type: String,
        require: true

    },


});
const user = mongoose.model("user", userschema);
module.exports = user;