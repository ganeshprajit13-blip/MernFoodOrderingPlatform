const express=require("express");
const dotenv=require("dotenv");
const cors=require("cors");
const limiter = require("./middleware/ratelimitmiddleware"); 
const error = require("./middleware/errorhandling");
const connectDB=require("./config/db");
dotenv.config();

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app=express();
app.use(express.json());
app.use(cors());
app.use(limiter);

app.use("/api/users", authRoutes);
app.use("/api/users", userRoutes);
app.use(error);

const startServer = async () => {
    try {
        await connectDB();
        app.listen(5000,()=>{
            console.log("Server running on port 5000")
        })
    } catch (startupError) {
        console.error("Failed to start server:", startupError.message);
        process.exitCode = 1;
    }
}

startServer();