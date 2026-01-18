import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors()); // Untuk allow request dari React Native app
app.use(express.json()); // Untuk parse JSON request body

// Routes
app.use("/api", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Selamat datang ke API saya!",
    creator: "React Native Developer",
    endpoints: {
      users: "/api/users",
      singleUser: "/api/users/:id",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemui",
  });
});

export default app;
