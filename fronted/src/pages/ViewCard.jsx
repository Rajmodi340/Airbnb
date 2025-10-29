import React from 'react'
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { listingDataContext } from '../Context/Listingcontext';
import { userDataContext } from '../Context/Usercontext';
import { RxCross2 } from "react-icons/rx";
import { useState } from 'react';
import axios from "axios"
import { authDataContext } from '../Context/Authcontext';
import { toast } from 'react-toastify';
function ViewCard() {
    let navigate=useNavigate()
    let {cardDetails,updating,setUpdating,deleting,setDeleting}=useContext(listingDataContext)
    let {userData}=useContext(userDataContext)
     let [backEndImage1,setBackEndImage1]=useState(null)
        let [backEndImage2,setBackEndImage2]=useState(null)
        let [backEndImage3,setBackEndImage3]=useState(null)
        const {serverUrl}=useContext(authDataContext)
     let [updatePopUp,setUpdatePopUp]= useState(false)
      let [rent,setRent]=useState(cardDetails.rent)
        let [city,setCity]=useState(cardDetails.city)
        let [landmark,setLandmark]=useState(cardDetails.landMark)
         let [title,setTitle] = useState(cardDetails.title)
        let [description,setDescription]=useState(cardDetails.description)
      const handleUpdateListing =async () => {
         setUpdating(true)
        try {

            let formData = new FormData()
     formData.append("title", title)
     if(backEndImage1){formData.append("image1", backEndImage1)}
     if(backEndImage2){formData.append("image2", backEndImage2)}
     if(backEndImage3){formData.append("image3", backEndImage3)}
     formData.append("description", description)
     formData.append("rent", rent)
     formData.append("city", city)
     formData.append("landMark", landmark)
     formData.append("category", cardDetails.category) // Add category from existing details
    
        
        let result = await axios.post( serverUrl + `/api/list/update/${cardDetails._id}` ,formData, {withCredentials:true}  )
        setUpdating(false)
        console.log(result)
        toast.success("Lising Updated")
        navigate("/")
        setTitle("")
        setDescription("")
      
       setBackEndImage1(null)
       setBackEndImage2(null)
       setBackEndImage3(null)
       setRent("")
       setCity("")
       setLandmark("")
       
            
        } catch (error) {
            setUpdating(false)
            console.log(error)
            toast.error(error.response.data.message)
        }
        
     }
     const handleDeleteListing = async () => {
        setDeleting(true)
        try {
            let result = await axios.delete( serverUrl + `/api/list/delete/${cardDetails._id}`, {withCredentials:true}  )
            console.log(result.data)
            navigate("/")
            toast.success("Listing Delete")
            setDeleting(false)
        } catch (error) {
            console.log(error)
            setDeleting(false)
            toast.error(error.response.data.message)
        }
        
     }
      const handleImage1 = (e)=>{
        let file = e.target.files[0]
        setBackEndImage1(file)
        
    }
    const handleImage2 = (e)=>{
        let file = e.target.files[0]
        setBackEndImage2(file)
        
    }
    const handleImage3 = (e)=>{
        let file = e.target.files[0]
        setBackEndImage3(file)
        
    }
  return (
   <div className='w-[100%] h-[100vh] bg-[white] flex items-center justify-center gap-[10px] flex-col overflow-auto  relative'>
            <div className='w-[50px] h-[50px] bg-[red] cursor-pointer absolute top-[5%] left-[20px] rounded-[50%] flex items-center justify-center' onClick={()=>navigate("/")}><FaArrowLeftLong className='w-[25px] h-[25px] text-[white]' /></div>
   
            <div className='w-[95%]  flex items-start justify-start text-[25px] md:w-[80%] mb-[10px]'>
               <h1 className='text-[20px]  text-[#272727] md:text-[30px] text-ellipsis text-nowrap overflow-hidden px-[70px] md:px-[0px]'>
                    {`In ${cardDetails.landMark.toUpperCase()} , ${cardDetails.city.toUpperCase()}`}
               </h1>
            </div>
   
            <div className='w-[95%] h-[400px] flex items-center justify-center flex-col md:w-[80%] md:flex-row '>
               <div className='w-[100%]  h-[65%]  md:w-[70%] md:h-[100%] overflow-hidden flex items-center justify-center border-[2px] border-[white] '>
                   <img src={cardDetails.image1} alt="" className='w-[100%]' />
               </div>
               <div className='w-[100%] h-[50%]  flex  items-center justify-center md:w-[50%] md:h-[100%] md:flex-col '>
                   <div className='w-[100%] h-[100%]  overflow-hidden  flex items-center justify-center border-[2px] '>
                   <img src={cardDetails.image2} alt="" className='w-[100%]' />
                   </div>
                   <div className='w-[100%] h-[100%]  overflow-hidden  flex items-center justify-center border-[2px] '>
                   <img src={cardDetails.image3} alt="" className='w-[100%]' />
                   </div>
               </div>
              
            </div>
            <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px]'> {`${cardDetails.title.toUpperCase()} ${cardDetails.category.toUpperCase()} , ${cardDetails.landMark.toUpperCase()}`}</div>
            <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px] text-gray-800'>{cardDetails.description}</div>
            <div className='w-[95%] flex items-start justify-start text-[18px] md:w-[80%] md:text-[25px]'>{`Rs.${cardDetails.rent}/day`}</div>
   
            <div className='w-[95%] h-[50px] flex items-center justify-start px-[110px]'>{cardDetails.host==userData._id&&<button className='px-[50px] py-[10px] bg-[red] text-[white] text-[18px] md:px-[100px] rounded-lg text-nowrap 'onClick={()=>setUpdatePopUp(prev=>!prev)}> Edit Listing
             
            </button>}
            
            
           {cardDetails.host!=userData._id&&<button className='px-[50px] py-[10px] bg-[red] text-[white] text-[18px] md:px-[100px] rounded-lg text-nowrap '> Booking
             
            </button>}
            
            </div>
         {/* Update the listing page */}
         {updatePopUp&&<div className='w-[100%] h-[100%] flex items-center justify-center  bg-[#000000c6] absolute top-[0px] z-[100] backdrop-blur-sm'>
            <RxCross2 className='w-[40px] h-[40px] bg-[red] cursor-pointer absolute top-[5%] left-[20px] rounded-[50%] flex items-center justify-center'onClick={()=>setUpdatePopUp(false)}></RxCross2>
             <form action="" className='max-w-[900px] w-[90%] h-[550px] flex items-center justify-start flex-col rounded-lg gap-[10px] overflow-auto mt-[50px] text-white bg-[#75a1c7] p-[20px]' onSubmit={(e)=>{e.preventDefault()
                        }
                    }>
                        {/* <div className='w-[50px] h-[50px] bg-[red] cursor-pointer absolute top-[5%] left-[20px] rounded-[50%] flex items-center justify-center' onClick={()=>navigate("/")}><FaArrowLeftLong className='w-[25px] h-[25px] text-[white]' /></div> */}
                        <div className='w-[200px] h-[50px] text-[20px] bg-[#f14242] text-[white] flex items-center justify-center rounded-[30px] absolute top-[5%] right-[10px] shadow-lg'>
                            Update your details
                        </div>
                        <div className='w-[90%] flex items-start justify-start flex-col gap-[10px]'>
                          <label htmlFor="title" className='text-[20px]'>Title</label>
                          <input type="text" id='title' className='w-[90%] h-[40px] border-[2px] border-[#555656] rounded-lg text-[18px] px-[20px] text-[black]'  placeholder='_bhk house or best title ' onChange={(e)=>setTitle(e.target.value)} value={title}/>
                        </div> 
            
                        <div className='w-[90%] flex items-start justify-start flex-col gap-[10px]'>
                          <label htmlFor="des" className='text-[20px]'>Description</label>
                          <textarea name="" id="des" className='w-[90%] h-[80px] border-[2px] border-[#555656] rounded-lg text-[18px] px-[20px] text-[black]' onChange={(e)=>setDescription(e.target.value)} value={description} ></textarea>
                        </div> 
            
                        <div className='w-[90%] flex items-start justify-center flex-col gap-[10px]'>
                          <label htmlFor="img1" className='text-[20px]'>Image1</label>
                          <div className='flex items-center justify-start  w-[90%] h-[40px] border-[#555656] border-2 rounded-[10px] '><input type="file" id='img1' className='w-[100%] text-[15px] px-[10px] text-[black] ' required onChange={handleImage1}  />
                          </div>
                        </div> 
            
                        <div className='w-[90%] flex items-start justify-center flex-col gap-[10px]'>
                          <label htmlFor="img2" className='text-[20px]'>Image2</label>
                          <div className='flex items-center justify-start  w-[90%] h-[40px] border-[#555656] border-2 rounded-[10px]'><input type="file" id='img2' className='w-[100%] text-[15px] px-[10px] text-[black]'  required onChange={handleImage2} />
                          </div>
                        </div> 
            
                        <div className='w-[90%] flex items-start justify-center flex-col gap-[10px]'>
                          <label htmlFor="img3" className='text-[20px]'>Image3</label>
                          <div className='flex items-center justify-start  w-[90%] h-[40px] border-[#555656] border-2 rounded-[10px]'><input type="file" id='img3' className='w-[100%] text-[15px] px-[10px] text-[black]'  required onChange={handleImage3}/>
                          </div>
                        </div> 
            
                        <div className='w-[90%] flex items-start justify-start flex-col gap-[10px]'>
                          <label htmlFor="rent" className='text-[20px]'>Rent</label>
                          <input type="number" id='rent' className='w-[90%] h-[40px] border-[2px] border-[#555656] rounded-lg text-[18px] px-[20px] text-[black]' placeholder='Rs.______/day' onChange={(e)=>setRent(e.target.value)} value={rent}/>
                        </div> 
            
                        <div className='w-[90%] flex items-start justify-start flex-col gap-[10px]'>
                          <label htmlFor="city" className='text-[20px]'>City</label>
                          <input type="text" id='city' className='w-[90%] h-[40px] border-[2px] border-[#555656] rounded-lg text-[18px] px-[20px] text-[black]'  placeholder='city,country' onChange={(e)=>setCity(e.target.value)} value={city}/>
                        </div> 
            
                        <div className='w-[90%] flex items-start justify-start flex-col gap-[10px]'>
                          <label htmlFor="landmark" className='text-[20px]'>Landmark</label>
                          <input type="text" id='landmark' className='w-[90%] h-[40px] border-[2px] border-[#555656] rounded-lg text-[18px] px-[20px] text-[black]' onChange={(e)=>setLandmark(e.target.value)} value={landmark}/>
            
                        </div> 
            
                      <button className='px-[10px] py-[10px] bg-[red] text-[white] text-[15px] md:px-[100px] rounded-lg md:text-[18px] text-nowrap  ' onClick={handleUpdateListing} disabled={updating}>{updating?"updating...":"Update Listing"}</button>
                             <button className='px-[10px] py-[10px] bg-[red] text-[white] text-[15px] md:px-[100px] md:text-[18px] rounded-lg  text-nowrap ' onClick={handleDeleteListing} disabled={deleting}>{deleting?"deleting...":"Delete Listing"}</button>
            
            
            
            
                    </form>
            </div>}
       </div>
  )
}

export default ViewCard
