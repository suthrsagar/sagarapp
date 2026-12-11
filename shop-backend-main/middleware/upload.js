const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary.js");
const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "products",
        allowed_fromats: ["jpg", "jpeg", "Png"]
    },

});
const uplode = multer({
    storage,
});
module.exports = uplode;