import express from "express";
import authRoutes from "./routes/auth";
import taskRoutes from "./routes/tasks";
import cors from "cors";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


app.use("/auth", authRoutes);

app.use("/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Server running");
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});