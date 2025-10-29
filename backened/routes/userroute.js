import express from "express"
import { getcurrentuser } from "../controller/usercontroller.js"
import isAuth from "../middleware/middleware.js"
const useroute=express.Router()
useroute.get("/currentuser",isAuth,getcurrentuser)
export default useroute