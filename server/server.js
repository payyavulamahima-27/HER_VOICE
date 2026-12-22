
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Import user routes
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Connect user API routes
app.use("/api/users", userRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("HER VOICE Backend is Running!");
});

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(process.env.PORT || 5000, () => {
      console.log("HER VOICE Backend is Running!");
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });
