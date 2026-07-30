const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

    const header = req.header("Authorization");

    if (!header) {

        return res.status(401).json({

            message: "Access Denied"

        });

    }

    const token = header.replace("Bearer ", "");

    try {

        const verified = jwt.verify(

            token,

            process.env.JWT_SECRET

        );

        req.user = verified;

        next();

    }

    catch (error) {

        return res.status(401).json({

            message: "Invalid Token"

        });

    }

};

module.exports = auth;