import express from "express";
import mongoose from "mongoose";
import routes from "./src/routes/index.js"; 

const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/db_demo")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

// Routes
app.use("/api", routes);

// Start server
app.listen(8000, () => {
  console.log("Server running on port 8000");
});
