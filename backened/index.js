import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import router from "./routes/authroute.js"
import cookieParser from "cookie-parser"
import useroute from "./routes/userroute.js"
import cors from "cors"
import listroute from "./routes/listingroute.js"
dotenv.config()
const app=express()
// parse JSON bodies (middleware)
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use("/api/auth",router)
app.use("/api/user",useroute)
app.use("/api/list",listroute)
app.listen(process.env.PORT,()=>{
    connectDb()
console.log("server started")
})