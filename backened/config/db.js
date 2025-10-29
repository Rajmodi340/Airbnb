import mongoose from "mongoose";
const connectDb=async()=>{
    try{
  const db=await mongoose.connect(process.env.MONGO)
  console.log("db connected")
    }
    catch(error){
      console.log(error)
    }
}
export default connectDb