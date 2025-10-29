import React, { useEffect } from 'react'
import { createContext } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { authDataContext } from './Authcontext'
import axios from "axios"
export const listingDataContext=createContext()
function Listingcontext({children}) {
    let navigate = useNavigate() 
    let [title,setTitle] = useState("")
    let [description,setDescription]=useState("")
    let [frontEndImage1,setFrontEndImage1]=useState(null)
    let [frontEndImage2,setFrontEndImage2]=useState(null)
    let [frontEndImage3,setFrontEndImage3]=useState(null)
    let [backEndImage1,setBackEndImage1]=useState(null)
    let [backEndImage2,setBackEndImage2]=useState(null)
    let [backEndImage3,setBackEndImage3]=useState(null)
    let [rent,setRent]=useState("")
    let [city,setCity]=useState("")
    let [landmark,setLandmark]=useState("")
    let [category,setCategory]=useState("")
    let [adding,setAdding]=useState(false)
    let [updating,setUpdating]=useState(false)
    let [deleting,setDeleting]=useState(false)
    let [listingData,setListingData]=useState([])
    let [newListData,setNewListData]=useState([])
    let [cardDetails,setCardDetails]=useState(null)
    let [searchData,setSearchData]=useState([])

    let {serverUrl} = useContext(authDataContext)
    const handleAddListing=async()=>{
      setAdding(true)
        try{
    let formData=new FormData
    formData.append("title",title)
     formData.append("image1",backEndImage1)
     formData.append("image2",backEndImage2)
     formData.append("image3",backEndImage3)
     formData.append("description",description)
     formData.append("rent",rent)
     formData.append("city",city)
     formData.append("landMark",landmark)
     formData.append("category",category)
     let result=await axios.post(serverUrl+"/api/list/add",formData,{withCredentials:true})
     setAdding(false)
     console.log(result)
    navigate("/")
}
catch(error){
  setAdding(false)
console.log(error)
}
    }
const handleViewCard=async(id)=>{
  try{
let result=await axios.get(serverUrl+`/api/list/findlistingbyid/${id}`,{withCredentials:true})
console.log(result.data)
setCardDetails(result.data)
navigate("/viewcard")
  }
  catch(error){
console.log(error)
  }
}
    const getListing=async()=>{
      try{
let result= await axios.get(serverUrl+"/api/list/get",{withCredentials:true})
setListingData(result.data)
setNewListData(result.data)
      }catch(error){
        console.log(error)
      }
    }
    useEffect(()=>{
      getListing()
    },[adding,updating,deleting])
    let value={
 title,setTitle,
        description,setDescription,
        frontEndImage1,setFrontEndImage1,
        frontEndImage2,setFrontEndImage2,
        frontEndImage3,setFrontEndImage3,
        backEndImage1,setBackEndImage1,
        backEndImage2,setBackEndImage2,
        backEndImage3,setBackEndImage3,
        rent,setRent,
        city,setCity,
        landmark,setLandmark,
        category,setCategory,
        handleAddListing,
        setAdding,adding,
        listingData,setListingData,
    handleViewCard,
        newListData,setNewListData,
        getListing,
        cardDetails,setCardDetails,
        updating,setUpdating,
    deleting,setDeleting
    }
  return (
    <div>
      <listingDataContext.Provider value={value}>
{children}
      </listingDataContext.Provider>
    </div>
  )
}

export default Listingcontext
