require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const readline = require("node:readline/promises");
const User = require("./models/user");

async function makeAdmin() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        const email = await rl.question("Enter your email: ");

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            console.log("User not found");
            return;
        }

        if (user.role === "admin") {
            console.log("Already an administrator");
            return;
        }

        console.log("Database:", mongoose.connection.name);
        console.log("Account:", user.email);

        const confirm = await rl.question(
            "Type YES to reset password and make admin: "
        );

        if (confirm !== "YES") {
            console.log("Cancelled");
            return;
        }

        const newPassword = crypto.randomBytes(16).toString("hex");

        user.password = await bcrypt.hash(newPassword, 12);
        user.role = "admin";
        user.tokenVersion = (user.tokenVersion || 0) + 1;

        await user.save();

        console.log("Admin created successfully!");
        console.log("New password:", newPassword);
        console.log("Save this password privately.");

    } catch (error) {
        console.log("Admin setup failed:", error.name);
    } finally {
        rl.close();
        await mongoose.disconnect();
    }
}

makeAdmin();