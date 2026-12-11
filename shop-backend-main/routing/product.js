const express = require("express");
const Product = require("../models/product");
const auth = require("../middleware/auth");
const uplode = require("../middleware/upload");
const router = express.Router();
const jwt = require("jsonwebtoken");

// const Product 
router.get("/product", (req, res) => {
    res.send("Product rout is runing")
});
const upload = require("../middleware/upload");

router.post(
    "/Product/enter",
    auth,
    upload.single("image"),
    async (req, res) => {

        console.log(req.file); // Cloudinary ki image

        const product = new Product({
            Name: req.body.Name,
            Category: req.body.Category,
            SellPrice: req.body.SellPrice,
            CostPrice: req.body.CostPrice,
            StockQuantity: req.body.StockQuantity,
            Unit: req.body.Unit,
            HSN: req.body.HSN,
            ProductImage: req.file.path,   // Cloudinary URL
            userID: req.user.id,
            Email: req.user.Email
        });

        await product.save();

        res.json({
            success: true,
            message: "Product Added"
        });
    });
// delete router
router.delete("/products/deleteall", async (req, res) => {
    await Product.deleteMany({});

    res.json({
        success: true,
        message: "All products deleted"
    });
});
// all show product
router.get("/Product/show", async (req, res) => {
    const data = await Product.find();

    res.json(data)
})
//show product by id
router.get("/Product/:id", async (req, res) => {
    const id = req.params.id
    const data = await Product.findById(id);
    data[id]
    console.log(data)
    res.json(data)
})
//show product by id
router.put("/Product/update/:id", async (req, res) => {

})
//show product by id
router.delete("/Product/delete/:id", auth, async (req, res) => {
    try {
        const id = req.params.id;

        const product = await Product.findOne({
            _id: id,
            userID: req.user.id,
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        await Product.findByIdAndDelete(id);

        res.json({
            success: true,
            message: "Product deleted successfully",
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});
//productdata show
// product show in app 
router.post("/product/user/show", auth, async (req, res) => {
    try {
        const products = await Product.find({
            userID: req.user.id
        });
        return res.status(200).json({
            success: true,
            data: products
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
})
module.exports = router;