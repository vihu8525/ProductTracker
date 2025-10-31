import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//  Base route
app.get("/", (req, res) => res.send("Server running "));

//  Product routes
app.use("/api/products", productRoutes);

//  Catch-all route (for invalid endpoints)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

//  Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
