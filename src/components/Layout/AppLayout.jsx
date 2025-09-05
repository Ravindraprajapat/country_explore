import React from 'react'
import Headers from '../UI/Headers'
import Footers from '../UI/Footers'
import { Outlet } from 'react-router-dom'
const AppLayout = () => {
  return (
   <>
   <Headers/>
       <Outlet />
    <Footers/>
   </>
    
  )
}

export default AppLayout
// 🔴 Case: Outlet missing

// React Router nested routes को render कहीं भी नहीं करेगा।

// मतलब /about, /contact, /country जैसे routes call तो होंगे, लेकिन screen पर कुछ दिखाई नहीं देगा (सिर्फ Header और Footer ही बार-बार दिखेंगे)।