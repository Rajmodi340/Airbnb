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
export const findListing=async(req,res)=>{
    try{
let {id}=req.params
let listing=await Listing.findById(id)
if(!listing){
    res.status(404).json({message:"listing not found"})
}
res.status(200).json(listing)
    }
    catch(error){
res.status(500).json({message:`${error}`})
    }
}
export const updateListing = async(req,res) => {
    try {
        const { id } = req.params;
        const { title, description, rent, city, landMark, category } = req.body;
        
        // Create update object with basic fields
        const updateFields = {
            title,
            description,
            rent,
            city,
            landMark,
            category
        };

        // Only update images if new files are provided
        if (req.files?.image1) {
            updateFields.image1 = await uploadOnCloudinary(req.files.image1[0].path);
        }
        if (req.files?.image2) {
            updateFields.image2 = await uploadOnCloudinary(req.files.image2[0].path);
        }
        if (req.files?.image3) {
            updateFields.image3 = await uploadOnCloudinary(req.files.image3[0].path);
        }

        // Find and update the listing
        const listing = await Listing.findByIdAndUpdate(
            id,
            updateFields,
            { new: true }
        );

        if (!listing) {
            return res.status(404).json({ message: "Listing not found" });
        }

        return res.status(200).json(listing);
    } catch (error) {
        console.error("Update listing error:", error);
        return res.status(500).json({ message: `Update error: ${error.message}` });
    }
}
export const deleteListing=async(req,res)=>{
    try {
        let {id} = req.params
        let listing = await Listing.findByIdAndDelete(id)
        let user = await User.findByIdAndUpdate(listing.host,{
            $pull:{listing:listing._id}
        },{new:true})
        if(!user){
            return res.status(404).json({message:"user is not found"})
        }
        return res.status(201).json({message:"Listing deleted"})
    } catch (error) {
        return res.status(500).json({message:`DeleteListing Error ${error}`})
    }
}