import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Authcontext from './Context/Authcontext.jsx'
import Usercontext from './Context/Usercontext.jsx'
import Listingcontext from './Context/Listingcontext.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Authcontext>
    <Listingcontext>
    <Usercontext>
    <App />
    </Usercontext>
    </Listingcontext>
    </Authcontext>
 </BrowserRouter>
)
