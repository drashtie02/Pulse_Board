import express from "express";
import dotenv from "dotenv";
import  authRoutes from "./routes/auth.routes";

const app = express();
dotenv.config();

app.use(express.json());
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server is running on port number "+ PORT);
})

