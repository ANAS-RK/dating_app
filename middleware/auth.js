const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

    try {

        const authHeader = req.header("Authorization");

        if (!authHeader) {
            return res.status(401).json({
                message: "Access Denied"
            });
        }

        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        const verified = jwt.verify(token, "secretkey");

        req.user = verified;

        next();

    } catch (err) {

        res.status(400).json({
            message: "Invalid Token"
        });

    }

};

module.exports = auth;