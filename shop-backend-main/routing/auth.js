// express packeage import
const express = require("express");
const router = express.Router();
// model import 
const User = require('../models/user')
const jwt = require("jsonwebtoken");
const product = require("../models/product");

// register routung 
router.post("/user/register", async (req, res) => {
    const { ShopName, OwerName, Mobile, Email, Userpassword, Address } = req.body;
    const existingUser = await User.findOne({ Email, Mobile });
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: "Email & Mobile already registered"
        });
    }

    // field fill condition
    if (
        !ShopName ||
        !OwerName ||
        !Mobile ||
        !Email ||
        !Userpassword ||
        !Address
    ) {
        return res.status(404).json({
            success: false,
            message: "Fill all fields"
        });
    }


    const user = new User({
        ShopName,
        OwerName,
        Mobile,
        Email,
        Address,
        Userpassword
    });
    await user.save();

    res.json({
        status: "ok",
        status: true,
        message: "account has be created"
    });



})


// login routing 
router.post("/user/login", async (req, res) => {
    const { Email, Userpassword } = req.body;
    const A = req.body;
    console.log(A)
    try {
        const sagar = await User.findOne({ Email });
        if (!sagar) {
            return res.json({
                status: false,
                message: "Invalid Email"
            });
        }


        console.log(req.body);
        if (sagar.Userpassword !== Userpassword) {
            return res.json({
                status: false,
                message: "Wrong Password"
            });
        }
        const jwttoken = jwt.sign({
            id: sagar._id,
            Email: sagar.Email
        },
            "myscrettokencreatebysagar"
        );
        try {
            return res.status(200).json({
                status: "ok",
                message: "Login Successfully",
                token: jwttoken,
            });

        }
        catch (err) {
            console.log(err)
        }

    }
    catch (err) {
        return res.status(500).json({
            status: false,
            message: "server error"
        });
    }
});
// user show by id rounting 
// router.get("/user/:userid", async (req, res) => {

//     const id = req.params.userid;
//     const sagar = await User.findById(id);
//     sagar[id]
//     res.json(sagar);
//     console.log(sagar)
// });

// token verfy routing 
// router.post("/userdata", async (req, res) => {
//     const { token } = req.body;
//     try {
//         const userverfy = jwt.verify(token, "myscrettokencreatebysagar");
//         const useremail = userverfy.Email;
//         User.findOne({ Email: useremail })
//             .then((data) => {
//                 console.log(data)
//                 return res.send({ status: "OK", data: data })
//             });
//     }
//     catch (error) {
//         console.log(error)
//         return res.send({ error: error });

//     }
// });


router.get("/user/userdata", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        console.log("AUTH HEADER:", authHeader);

        if (!authHeader) {
            return res.status(401).json({
                status: false,
                message: "Authorization token is missing",
            });
        }

        // Remove "Bearer "
        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        console.log("ACTUAL TOKEN:", token);

        if (!token) {
            return res.status(401).json({
                status: false,
                message: "Token is missing",
            });
        }

        // Verify ONLY actual JWT
        const userverify = jwt.verify(
            token,
            "myscrettokencreatebysagar"
        );

        console.log("JWT DATA:", userverify);

        // Get user from JWT id
        const user = await User.findById(userverify.id).select(
            "-Userpassword"
        );

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found",
            });
        }

        return res.status(200).json({
            status: true,
            data: user,
        });

    } catch (error) {
        console.log("USERDATA ERROR:", error);

        return res.status(401).json({
            status: false,
            message: "Invalid token",
            error: error.message,
        });
    }
});


// user show routing
router.get("/user", async (req, res) => {
    const users = await User.find();
    return res.json({ users })
});

module.exports = router; 