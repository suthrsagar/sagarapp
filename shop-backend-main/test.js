const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Backend is Running");
});
app.post("/user", async (req, res) => {
    // const data = {
    //     name: "jangid",
    //     age: 10
    // };
    const Data = req.body;

    const user = new User(Data);
    user.save();
    res.json({
        message: "data send"
    })
    console.log(Data)
})
app.listen(5000, () => {
  console.log("Server Started on Port 5000");
});