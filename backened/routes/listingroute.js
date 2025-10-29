import express from "express"
import isAuth from "../middleware/middleware.js"
import upload from "../middleware/multer.js"
import { deleteListing, findListing, updateListing } from "../controller/listingcontroller.js"
import { addListing, getListing } from "../controller/listingcontroller.js"
const listroute=express.Router()
listroute.post("/add",isAuth,upload.fields([
{name:"image1",maxCount:1},
    {name:"image2",maxCount:1},
    {name:"image3",maxCount:1}
]),addListing)
listroute.get("/get",getListing)
listroute.get("/findlistingbyid/:id",isAuth,findListing)

listroute.delete("/delete/:id",isAuth,deleteListing)

listroute.post("/update/:id",isAuth,upload.fields([
{name:"image1",maxCount:1},
    {name:"image2",maxCount:1},
    {name:"image3",maxCount:1}
]),updateListing)
export default listroute