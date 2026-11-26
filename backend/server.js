require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const morgan = require("morgan");

const authRoutes = require("./routes/auth");
const complaintRoutes = require("./routes/complaints");
const uploadRoutes = require("./routes/upload");

const app = express();
const PORT = process.env.PORT || 5000;

// middlewares
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

// test route
app.get("/", (req, res) => {
  res.send("CampusCare Backend API is running!");
});

// mount routes
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/upload", uploadRoutes);

// connect to mongodb database
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/campuscare";

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB database successfully!");
    console.log('-'.repeat(50)) ;
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);
  });

// start server
app.listen(PORT, () => {
  console.log('-'.repeat(30)) ;
  console.log(`Server started on port ${PORT}`);
  console.log('-'.repeat(30)) ;
  console.log(`API URL: http://localhost:${PORT}`);
  console.log('-'.repeat(30)) ;
});
