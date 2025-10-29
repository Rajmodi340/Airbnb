import React, { useEffect } from 'react'
import { createContext } from 'react'
export const userDataContext=createContext()
import { authDataContext } from './Authcontext'
import { useContext } from 'react'
import { useState } from 'react'
import axios from "axios"
function Usercontext({children}) {
    let {serverUrl}=useContext(authDataContext)
    let [userData,setUserData]=useState(null)
     const [user, setUser] = useState(null);
    const getCurrentUser=async()=>{
try{
let result=await axios.get(serverUrl+"/api/user/curretuser",{withCredentials:true})
setUserData(result.data)
}
catch(error){
setUserData(null)
console.log(error)
}
    }
    useEffect(()=>{
        getCurrentUser()
    },[])
   
    let value={
userData,setUserData
    }
  return (
    <div>
      <userDataContext.Provider value={value}>
        {children}
      </userDataContext.Provider>
    </div>
  )
}

export default Usercontext
