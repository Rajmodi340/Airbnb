import React from 'react'
import logo from "../assets/logo.png"
import { FiSearch } from "react-icons/fi";
import { GiHamburgerMenu } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { MdWhatshot } from "react-icons/md";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { MdOutlinePool } from "react-icons/md";
import { GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaK, FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios"
import { useContext } from 'react';
import { authDataContext } from '../Context/Authcontext';
import { userDataContext } from '../Context/Usercontext';
import { listingDataContext } from '../Context/Listingcontext';
function Nav() {
     let [showpopup,setShowpopup]= useState(false)
     let navigate=useNavigate()
     let [cate,setCate]=useState()
     const {serverUrl}=useContext(authDataContext)
     
      let {userData,setUserData}=useContext(userDataContext)
      const {listingData,setListingData,newListData,setNewListData}=useContext(listingDataContext)
     const handleLogOut=async()=>{
try{
let result=await axios.post(serverUrl+"/api/auth/logout",{withCredentials:true})
setUserData(null)
console.log(result)
}
catch(error){
console.log(error)
}
     }
     const handlecategory=(category)=>{
        if(category=="trending"){
            setNewListData(listingData)
        }
        else{
setCate(category)
setNewListData(listingData.filter((list)=>list.category==category))}
     }
  return (
     <div className='fixed top-0 bg-[white] z-[20]'>
            <div className='w-[100vw] min-h-[80px]  border-b-[1px] border-[#dcdcdc] px-[20px] flex items-center justify-between md:px-[40px] '>
                <div><img src={logo} alt="" className='w-[130px]' /></div>

                <div className='w-[35%] relative hidden md:block '>
                    <input type="text" className='w-[100%] px-[30px] py-[10px] border-[2px] border-[#bdbaba] outline-none overflow-auto rounded-[30px] text-[17px]' placeholder='Any Where  |  Any Location  |  Any City '/>
                    <button className='absolute p-[10px] rounded-[50px] bg-[red] right-[3%] top-[5px]'><FiSearch className='w-[20px] h-[20px] text-[white]' /></button>
                </div>
                <div className='flex items-center justify-center    gap-[10px] relative'>
                    <span className='text-[18px] cursor-pointer rounded-[50px] hover:bg-[#ded9d9] px-[8px] py-[5px] hidden md:block'onClick={()=>navigate("/listingpage1")}>List your home</span>
                    <button className='px-[20px] py-[10px] flex items-center justify-center gap-[5px] border-[1px] border-[#8d8c8c] rounded-[50px] hover:shadow-lg' onClick={()=>setShowpopup(prev =>!prev)}>
                        <span><GiHamburgerMenu className='w-[20px] h-[20px]' /></span>
                        {userData==null&&<span><CgProfile className='w-[23px] h-[23px]' /></span>}
                         {userData!=null&&<span className='w-[30px] h-[30px] bg-[#080808] text-[white] rounded-full flex items-center justify-center'>{userData?.name.slice(0,1)}</span>}
                    </button>
                    {showpopup && <div className='w-[220px] h-[250px] absolute bg-slate-50 top-[110%] right-[3%] border-[1px] border-[#aaa9a9] z-10 rounded-lg md:right-[10%]'>
                        <ul className='w-[100%] h-[100%] text-[17px] flex items-start justify-around flex-col py-[10px]'>
                             {!userData&&<li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer' onClick={()=>{navigate("/signin");setShowpopup(false)}}>Login</li>}
                            {userData&&<li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer' onClick={()=>{handleLogOut();setShowpopup(false)}}>Logout</li>}
                            <div className='w-[100%] h-[1px] bg-[#c1c0c0]'></div>
                            <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer' onClick={()=>{navigate("/listingpage1");setShowpopup(false)}}>List your Home</li>
                            <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer'onClick={()=>{navigate("/mylisting");setShowpopup(false)}}>My Listing</li>
                            <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer'  onClick={()=>{navigate("/mybooking");setShowpopup(false)}}>MY Booking</li>
                        </ul>

                    </div>}
                </div>
               {/* {searchData?.length>0 && <div className='w-[100vw] h-[450px]  flex flex-col gap-[20px] absolute top-[50%]  overflow-auto left-[0]   justify-start  items-center'>
                    <div className='max-w-[700px] w-[100vw] h-[300px] overflow-hidden  flex flex-col bg-[#fefdfd] p-[20px] rounded-lg border-[1px] border-[#a2a1a1] cursor-pointer'>
                        {
                            searchData.map((search)=>(
                            <div className='border-b border-[black] p-[10px]' onClick={()=>handleClick(search._id)}>
                                {search.title} in {search.landMark},{search.city}
                                 </div>
                            ))

                        }
                    </div>
                </div>} */}
               
               

            </div>
            <div className='w-[100%] h-[60px] flex items-center justify-center  md:hidden 
            '>
                <div className='w-[80%] relative '>
                    <input type="text" className='w-[100%] px-[30px] py-[10px] border-[2px] border-[#bdbaba] outline-none overflow-auto rounded-[30px] text-[17px]' placeholder='Any Where  |  Any Location  |  Any City ' />
                    <button className='absolute p-[10px] rounded-[50px] bg-[red] right-[3%] top-[5px]'><FiSearch className='w-[20px] h-[20px] text-[white]' /></button>
                </div>
                </div>

          
           
                
                <div className='w-[100vw] h-[85px] bg-white flex items-center justify-start cursor-pointer gap-[40px] overflow-auto md:justify-center px-[15px] '>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] ${cate=="trending"?"border-b-[1px] border-[#a6a5a5]":""}`}onClick={()=>handlecategory("trending")}>
<MdWhatshot className='w-[30px] h-[30px] text-black'></MdWhatshot>
<h3 className='text-lg'>Trending</h3>
                    </div>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] ${cate=="villa"?"border-b-[1px] border-[#a6a5a5]":""}`}onClick={()=>handlecategory("villa")}>
< GiFamilyHouse className='w-[30px] h-[30px] text-black'></ GiFamilyHouse>
<h3 className='text-lg'>Villa</h3>
                    </div>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] ${cate=="rooms"?"border-b-[1px] border-[#a6a5a5]":""}`}onClick={()=>handlecategory("rooms")}>
<MdBedroomParent className='w-[30px] h-[30px] text-black'></MdBedroomParent>
<h3 className='text-lg'>Rooms</h3>
                    </div>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] text-nowrap ${cate=="poolHouse"?"border-b-[1px] border-[#a6a5a5]":""}`}onClick={()=>handlecategory("poolHouse")}> 
<MdOutlinePool className='w-[30px] h-[30px] text-black'></MdOutlinePool>
<h3 className='text-lg'>Pool House</h3>
                    </div>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] ${cate=="cabin"?"border-b-[1px] border-[#a6a5a5]":""}`}onClick={()=>handlecategory("cabin")}>
<GiWoodCabin  className='w-[30px] h-[30px] text-black'></GiWoodCabin>
<h3 className='text-lg'>Cabins</h3>
                    </div>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] ${cate=="shops"?"border-b-[1px] border-[#a6a5a5]":""}`}onClick={()=>handlecategory("shops")}>
<SiHomeassistantcommunitystore className='w-[30px] h-[30px] text-black'></SiHomeassistantcommunitystore>
<h3 className='text-lg'>Shops</h3>
                    </div>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] ${cate=="pg"?"border-b-[1px] border-[#a6a5a5]":""}`} onClick={()=>handlecategory("pg")}>
<IoBedOutline className='w-[30px] h-[30px] text-black'></IoBedOutline>
<h3 className='text-lg'>PG</h3>
                    </div>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] ${cate=="flat"?"border-b-[1px] border-[#a6a5a5]":""}`} onClick={()=>handlecategory("flat")}>
<BiBuildingHouse className='w-[30px] h-[30px] text-black'></BiBuildingHouse>
<h3 className='text-lg'>Flat</h3>
                    </div>
                    <div className={`flex items-center justify-center flex-col hover:border-b-[1px] border-[#a6a5a5] text-[13px] text-nowrap ${cate=="farmHouse"?"border-b-[1px] border-[#a6a5a5]":""}`} onClick={()=>handlecategory("farmHouse")}>
<FaTreeCity className='w-[30px] h-[30px] text-black'></FaTreeCity>
<h3 className='text-lg'>Farm House</h3>
                    </div>
                </div>
                </div>
    
  )
}

export default Nav
