const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
        required: true
    },

    tokenVersion: {
        type: Number,
        default: 0,
        required: true,
        min: 0
    },

    password: {
        type: String,
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);