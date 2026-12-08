const express=require("express");
const dotenv=require("dotenv");
const cors=require("cors");
const limiter = require("./middleware/ratelimitmiddleware"); 
const error = require("./middleware/errorhandling");
const connectDB=require("./config/db");
dotenv.config();
connectDB();

const userRoutes = require("./routes/userRoutes")

const app=express();
app.use(express.json());
app.use(cors());
app.use(error);

app.use("/api/users", userRoutes);
app.use(limiter);


app.listen(5000,()=>{
    console.log("Server running on port 5000")
})