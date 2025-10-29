import { Signup, SignIn, Logout } from "../controller/authcontroller.js";
import express from "express"
 const router=express.Router()
 router.post("/signup",Signup)
 router.post("/signin",SignIn)
 router.post("/logout", Logout)
 
 export default router