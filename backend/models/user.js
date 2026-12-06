const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        required:[true,"Name must be a minimum of 3 letters"]
    },
    email:{
        type:String,
        required:[true,"Email should be unique"],
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{  
        type:String,
        minlength:8,
        required:[true,"Password must contain 8 characters"]

    },
    role:{
        type:String,
        default:"customer"
    }
})
module.exports=mongoose.model("User",userSchema)