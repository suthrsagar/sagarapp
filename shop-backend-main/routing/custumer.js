const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const Custmer = require('../models/custumer')
// test route


router.get("/custmer/show", async (req, res) => {
    const data = await Custmer.find();

    console.log(data)
    res.json(data)
});
router.delete("/custmer/alldelete", async (req, res) => {
    await Custmer.deleteMany({});
    res.json({
        message: 'custumer deleted'
    })
})
// custmer add router
router.post("/custmer/add", auth, async (req, res) => {

    try {
        const custmer = new Custmer({
            CustomerName: req.body.CustomerName,
            MobileNumber: req.body.MobileNumber,
            Email: req.body.Email,
            Address: req.body.Address,
            City: req.body.City,
            Pincode: req.body.Pincode,
        });
        await custmer.save();

        res.json({
            success: true,
            message: "Custmer Added"
        });
    } catch (err) {
        console.log(err)
    }

});



module.exports = router;