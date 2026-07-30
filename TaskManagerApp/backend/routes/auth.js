const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User Authentication APIs
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Registration Successful
 */

router.post("/register", async (req, res) => {

    try {

        const {

            name,

            email,

            password

        } = req.body;

        const existingUser = await User.findOne({

            email: email.toLowerCase()

        });

        if (existingUser) {

            return res.status(400).json({

                message: "Email already exists"

            });

        }

        const hashedPassword = await bcrypt.hash(

            password,

            10

        );

        const user = await User.create({

            name,

            email: email.toLowerCase(),

            password: hashedPassword

        });

        res.status(201).json({

            message: "Registration Successful",

            user: {

                id: user._id,

                name: user.name,

                email: user.email

            }

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login User
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login Successful
 */

router.post("/login", async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;

        const user = await User.findOne({

            email: email.toLowerCase()

        });

        if (!user) {

            return res.status(401).json({

                message: "Invalid Email or Password"

            });

        }

        const validPassword = await bcrypt.compare(

            password,

            user.password

        );

        if (!validPassword) {

            return res.status(401).json({

                message: "Invalid Email or Password"

            });

        }

        const token = jwt.sign(

            {

                id: user._id

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "1d"

            }

        );

        res.json({

            message: "Login Successful",

            token

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});

module.exports = router;