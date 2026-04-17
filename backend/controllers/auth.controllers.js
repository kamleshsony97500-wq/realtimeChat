import genToken from "../config/token.js";
import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs"


export const signUp = async (req, res) =>{
     try {
        const {userName, email, password} = req.body;

        const existEmail = await userModel.findOne({email})
        if(existEmail){
            return res.status(400).json({
                message:"email already exist !"
            })
        }

         const existUsername = await userModel.findOne({userName})
        if(existUsername){
            return res.status(400).json({
                message:"userName already exist !"
            })
        }

        if(password.length<8){
            return res.status(400).json({
                message:"password must be at least 8 characters"
            })
        }

        let hashedPassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            userName,
            email,
            password:hashedPassword,
        })

        let token = await genToken(user._id)
        res.cookie("token", token, {
            httpOnly:true,
            maxAge:7*24*60*60*1000,  // convert in milliseconds 1miliseconds=1000
            sameSite:"strict",
            secure:process.env.NODE_ENVIRONMENT==="production"
        })

        return res.status(201).json(user)
        
     } catch (error) {
        return res.status(500).json({
            message:(`create user error ${error}`)
        })
     }
}

export const login = async (req, res) => {
   try {
     const {email, password} = req.body;

        const user = await userModel.findOne({email})
        if(!user){
            return res.status(400).json({
                message:"User does not exist!"
            })
        }

       const isMatch =await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({
                message:"Incorrect password!"
            })
        }
       
        let token = await genToken(user._id)
        res.cookie("token", token, {
            httpOnly:true,
            maxAge:7*24*60*60*1000,  // convert in milliseconds 1miliseconds=1000
            sameSite:"strict",
            secure:process.env.NODE_ENVIRONMENT==="production"
        })

        return res.status(200).json(user)
    
   } catch (error) {
     return res.status(500).json({
        message:(`login user error ${error}`)
      })
   }
}


export const logOut = async (req, res) => {
    try {
        
        res.clearCookie("token")
        return res.status(200).json({
            message:"log out successfully!"
        })


    } catch (error) {
        return res.status(500).json({
        message:(`logOut user error ${error}`)
      }) 
    }
}