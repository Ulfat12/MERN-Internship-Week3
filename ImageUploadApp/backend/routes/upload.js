const express = require("express");

const upload = require("../middleware/upload");

const router = express.Router();

router.post(

    "/upload",

    upload.single("image"),

    (req, res) => {

        if (!req.file) {

            return res.status(400).json({

                message: "No image uploaded"

            });

        }

        res.json({

            message: "Image uploaded successfully",

            imageUrl: `http://localhost:5000/uploads/${req.file.filename}`

        });

    }

);

module.exports = router;