import express from "express";
import userRoutes from "./routes/user";

const app = express();
app.use(express.json());

app.get("/", (_req, res) => res.send("🚀 Hello from Node.js + Docker + Debian 13!"));
app.use("/users", userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://devnotprod:${PORT}`));