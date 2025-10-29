import Listing from "../models/listingmodel.js";
import uploadOnCloudinary from "../config/cloudinary.js";
 import User from "../models/usermodel.js";
export const addListing =async(req,res)=>{
    try{
let host=req.userId;
 let {title,description,rent,city,landMark,category} = req.body
        let image1 = await uploadOnCloudinary(req.files.image1[0].path)
        let image2 = await uploadOnCloudinary(req.files.image2[0].path)
        let image3 = await uploadOnCloudinary(req.files.image3[0].path)

        let listing = await Listing.create({
            title,
            description,
            rent,
            city,
            landMark,
            category,
            image1,
            image2,
            image3,
            host
        })
       
        let user =await User.findByIdAndUpdate(host,{$push:{listing:listing._id}},{new:true})
        if(!user){
             return  res.status(404).json({message:"user is not found "})
        }
         return res.status(201).json(listing)
    }
    catch(error){
 return res.status(500).json({message:`Addlisting error ${error}`})
    }
}
export const getListing=async(req,res)=>{
    try{
let listing =await Listing.find().sort({createdAt:-1})
res.status(200).json(listing)
    }
    catch(error){
return res.status(500).json({message:`getListing error ${error}`})
    }
}