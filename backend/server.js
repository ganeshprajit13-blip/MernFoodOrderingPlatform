const express=require("express");
const dotenv=require("dotenv");
const cors=require("cors");

const connectDB=require("./config/db");
dotenv.config();
connectDB();

const app=express();
app.use(express.json());

app.listen(5001,()=>{
    console.log("Server running on port 5001")
})