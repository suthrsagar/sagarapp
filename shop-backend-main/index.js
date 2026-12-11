
// expreess packenge import 
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const User = require('./models/user.js');
const authRoutes = require('./routing/auth.js');
const productRoutes = require('./routing/product.js')
const custmerroutes = require('./routing/custumer.js')
const billRoutes = require('./routing/bill.js')
const app = express();
app.use(express.json());

const MONGODB_URL ="mongodb://sagarsagar81846_db_user:Sagar123@ac-qotifqb-shard-00-00.arts5qv.mongodb.net:27017,ac-qotifqb-shard-00-01.arts5qv.mongodb.net:27017,ac-qotifqb-shard-00-02.arts5qv.mongodb.net:27017/?ssl=true&replicaSet=atlas-c1gi0r-shard-0&authSource=admin"

// MongoDB Connection
mongoose.connect(MONGODB_URL)
    .then(() => { console.log("Database Connected"); })
    .catch((err) => { console.log("Database Error:", err.message); });

// Home Route
app.get("/", (req, res) => {
    res.send("Server runing port 5000")

});
// auth routing calling 
app.use(authRoutes);
app.use(productRoutes);
app.use(custmerroutes);
app.use(billRoutes);
// user show rounting



// Server Start
app.listen(5000, () => {
    console.log("Server running at 5000");
});