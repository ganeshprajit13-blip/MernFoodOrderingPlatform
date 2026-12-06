const mongoose=require("mongoose")
const connectDB=async()=>{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDb connected")
}
module.exports=connectDB;