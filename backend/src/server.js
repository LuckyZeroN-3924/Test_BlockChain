import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import { connectDB } from "./config/db.js";
import apiRoutes from "./routes/index.js";
import { errorHandler } from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();

// Kết nối MongoDB
connectDB();

// Middleware chung
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Route chính
app.use("/api", apiRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Scholarship Fund API running" });
});

// Middleware xử lý lỗi cuối cùng
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server started at http://localhost:${PORT}`);
});
