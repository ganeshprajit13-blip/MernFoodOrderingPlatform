const User = require("../model/student")
const bcrypt = require("bcrypt")
const dotenv = require("dotenv")
dotenv.config()


const registerUser = async(req,res) => {
     try {
        const {name,email,password,age} = req.body
        
        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.state(400).json({
                success:false,
                message : "user already exists ",
                data : email
            })
        }

        const hasedpassword = await bcrypt.hash(password,10);
        const data = new User({
            name,
            email,
            password:hashedpassword,
            age
        })
        await data.save();

        res.status(200).json({
           success : true,
           message : "password saved sceesssfull "
        }
        )




     }catch(error){
        if(error.message ==="validationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            })
        }
        
        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"email alredy existis"
            })
        }
        res.status(500).json({
            success:false,
            message:"registration failed",
            data: error.message
        })


     }


     const loginUser = async(req,res)=>
     {
        try{


          const {email,password} = req.body;
          const user = await User.findOne({email})
          if(!user){
            return res.status(400).json({
                success:false,
                message:"no user id  found"
            })
          }

          const validpassword = await bcrypt.compare(password,user.password)

         if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"password is wrong"
            })
         }



    

         }catch(error){


            res.status(500).json({
                success:false,
                message:error
            })
         }



     }

     const getUser = async(req,res) => {
        try{
            const user =  await User.find().select("-password");
            res.status(200).json({
                success:false,
                message:"data fetched"  
            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:error.message
            })
        }
     }






}

module.exports = {registerUser,loginUser,getUser}