import { Route, RouterProvider, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Signin from "./pages/Signin"
import Signup from "./pages/Signup"
import Listingpage from "./pages/Listingpage"
import ListingPage2 from "./pages/Listingpage2"
import ListingPage3 from "./pages/Listingpage3"
import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { userDataContext } from "./Context/Usercontext"
import MyListing from "./pages/Mylisting"
import ViewCard from "./pages/ViewCard"
function App() {
 let {userData} = useContext(userDataContext)

  return (
    <>
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/signin" element={<Signin></Signin>}></Route>
      <Route path="/signup" element={<Signup></Signup>}></Route>
      <Route path="/listingpage1" element={userData!=null?<Listingpage></Listingpage>:<Navigate to={"/"}></Navigate>}></Route>
       <Route path="/listingpage2" element={userData!=null?<ListingPage2></ListingPage2>:<Navigate to={"/"}></Navigate>}></Route>
      <Route path="/listingpage3" element={userData!=null?<ListingPage3></ListingPage3>:<Navigate to={"/"}></Navigate>}></Route>
      <Route path="/mylisting" element={userData!=null?<MyListing></MyListing>:<Navigate to={"/"}></Navigate>}></Route>
       <Route path="/viewcard" element={userData!=null?<ViewCard></ViewCard>:<Navigate to={"/"}></Navigate>}></Route>
    </Routes>
    </>
  )
}

export default App
