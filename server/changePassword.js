require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("node:readline/promises");
const { Writable } = require("node:stream");

let hidden = false;

const output = new Writable({
    write(chunk, encoding, callback) {
        if (!hidden) process.stdout.write(chunk);
        callback();
    }
});

const rl = readline.createInterface({
    input: process.stdin,
    output: output,
    terminal: true
});

async function askPassword(message) {
    process.stdout.write(message);
    hidden = true;

    try {
        return await rl.question("");
    } finally {
        hidden = false;
        console.log();
    }
}

async function changePassword() {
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

        const currentPassword = await askPassword(
            "Enter current password: "
        );

        const isValid = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isValid) {
            console.log("Incorrect current password");
            return;
        }

        const newPassword = await askPassword(
            "Enter new password: "
        );

        if (newPassword.length < 12 ||
            Buffer.byteLength(newPassword, "utf8") > 72) {
            console.log(
                "Use at least 12 characters and at most 72 UTF-8 bytes"
            );
            return;
        }

        if (newPassword === currentPassword) {
            console.log("Choose a different password");
            return;
        }

        const confirmPassword = await askPassword(
            "Confirm new password: "
        );

        if (newPassword !== confirmPassword) {
            console.log("Passwords do not match");
            return;
        }

        const hashedPassword = await bcrypt.hash(newPassword, 12);

        const result = await User.updateOne(
            { _id: user._id, password: user.password },
            {
                $set: { password: hashedPassword },
                $inc: { tokenVersion: 1 }
            }
        );

        if (result.modifiedCount !== 1) {
            console.log("Password update failed. Try again.");
            return;
        }

        console.log("Password changed successfully!");
        console.log("Your role:", user.role);

    } catch (error) {
        console.log("Error:", error.name);
    } finally {
        rl.close();
        await mongoose.disconnect();
    }
}

const User = require("./models/user");

changePassword();