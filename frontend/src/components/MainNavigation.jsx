import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Login from '../pages/Login'

const MainNavigation = ({}) => {


const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem("token") ? true : false
);
 

  return (
    <>
      <Navbar
    isLoggedIn={isLoggedIn}
    setIsLoggedIn={setIsLoggedIn}
   
  />
{/* we weite like this because we have to send the use state to a both files so we send as a props */}


      <Outlet/>


      <Footer  />

  
      <Login
    setIsLoggedIn={setIsLoggedIn}
  />
  
    </>
  )
}

export default MainNavigation