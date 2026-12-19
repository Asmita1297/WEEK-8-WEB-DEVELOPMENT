require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/auth");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Connect frontend with backend
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Parse JSON request bodies
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Task Management API is running");
});

// Public authentication routes
app.use("/api/auth", authRoutes);

// Protected task management routes
app.use("/api/tasks", authMiddleware, taskRoutes);

// Handle routes that do not exist
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// Global error-handling middleware
app.use(errorHandler);

// Server port
const PORT = process.env.PORT || 5001;

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log(`Task API: http://localhost:${PORT}/api/tasks`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();