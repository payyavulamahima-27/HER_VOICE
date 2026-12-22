const jwt = require("jsonwebtoken");
const User = require("../models/user");


const requireAdmin = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication token required"
        });
    }

    const token = authHeader.split(" ")[1];

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            message: "Server configuration error"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

    try {
        if (
            !decoded ||
            typeof decoded.userId !== "string" ||
            !Number.isInteger(decoded.tokenVersion) ||
            !Number.isInteger(decoded.exp)
        ) {
            return res.status(401).json({
                message: "Please login again"
            });
        }

        const user = await User.findById(decoded.userId)
            .select("name email role tokenVersion");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        if (decoded.tokenVersion !== user.tokenVersion) {
            return res.status(401).json({
                message: "Session expired. Login again"
            });
        }

        if (user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(500).json({
            message: "Authorization failed"
        });
    }
};

module.exports = requireAdmin;