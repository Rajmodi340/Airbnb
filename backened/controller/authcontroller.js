import User from "../models/usermodel.js"
import bcrypt from "bcryptjs"
import gentoken from "../config/token.js"
export const Signup=async(req,res)=>{
    try{
// guard against undefined req.body and validate required fields
const { name, email, password } = req.body || {}
if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email and password are required" })
}
 let existUser = await User.findOne({email})
 if(existUser){
            return res.status(400).json({message:"User is already exist"})
        }
        let hashPassword=bcrypt.hashSync(password,10)
    let user= await User.create({name , email , password:hashPassword})
let token = await gentoken(user._id)
res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENVIRONMENT === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
})

return res.status(201).json(user)
}
    
    catch(error){
 return res.status(500).json({message:`signup error ${error}`})
    }
}
export const SignIn=async(req,res)=>{
    try{
const {email,password}=req.body
let existUser = await User.findOne({email}).populate("listing","title image1 image2 image3 description rent category city landMark isBooked host ratings")

 if(!existUser){
            return res.status(400).json({message:"User is not exist"})
        }
     let ismatch=bcrypt.compare(password,existUser.password)
     if(!ismatch){
        return res.status(400).json({message:"incorrect Password"})
     }
     let token = await gentoken(existUser._id)
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENVIRONMENT === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
 return res.status(200).json(existUser)
       
    }
    catch(err){
return res.status(500).json({message:`login error ${err}`})
    }
}


export const Logout=async(req,res)=>{
     try {
        res.clearCookie("token")
        return res.status(200).json({message:"Logout Successfully"})
    } catch (error) {
        return res.status(500).json({message:`logout error ${error}`})
    }
}
