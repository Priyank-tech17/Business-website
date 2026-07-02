import React, { useState } from 'react';
import { NavLink } from "react-router-dom";

import { IoReorderThreeOutline } from "react-icons/io5";

const Navbar = ({ isLoggedIn, setIsLoggedIn}) => {


const [hamburger, sethamburger] = useState(false)

const handlehamburger=()=>{
  sethamburger(!hamburger)
}

// important thing we have to use same usestate in to two files but cannot direclty use it so we wrote into parent file the parent file is mainnavigation.jsx so we wrote there and pass it as props and use in those both files

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    window.location.reload();
  };




  

  return (
    <>
    <nav className="fixed top-0 left-0 w-full h-20 bg-black text-white z-50">
      <div className="h-full flex items-center justify-between px-8">

        <h1 className="font-bold text-4xl">
          OM FASHION
        </h1>

        <ul className="hidden md:flex gap-8  ">
          <li className='hidden md:block'>
            <NavLink  className={({ isActive }) =>
    isActive
        ? "border-l-4 border-yellow-500 pl-2"
    : ""

  } to="/">
              Home
            </NavLink>
          </li>
{isLoggedIn ? (
  <> 
   <li className='hidden md:block'>
            <NavLink  className={({ isActive }) =>
    isActive
        ? "border-l-4 border-yellow-500 pl-2"
    : ""

  } to="/CustomEmbroidery">
              Custom Embroidery
            </NavLink>
          </li>

          <li  className='hidden md:block'>
            <NavLink  className={({ isActive }) =>
    isActive
         ? "border-l-4 border-yellow-500 pl-2"
    : ""

  } to="/About"> 
              About
            </NavLink>
          </li>

          <li  className='hidden md:block'>
            <NavLink  className={({ isActive }) =>
    isActive
          ? "border-l-4 border-yellow-500 pl-2"
    : ""

  } to="/Contact">
              Contact
            </NavLink>
          </li>
</>
):null}
      {isLoggedIn ? (
  <li className='hidden md:block'
    onClick={handleLogout}
    
  >
    Logout
  </li>
) : (
  <li
    onClick={() =>
      document.getElementById("loginDialog").showModal()
    }
    className="cursor-pointer hidden md:block"
  >
    Login
  </li>
  
 
)}
</ul>





<div className='block text-5xl md:hidden '>
<button onClick={handlehamburger} className='relative text-5xl  '>
  
 <IoReorderThreeOutline /> 
  </button>





{(hamburger) ? 
<div className='bg-gray-600 h-115 w-50 relative top-60 left-10 text-center text-2xl z-30  '>
  
  <ul onClick={handlehamburger} className="flex  flex-col gap-8 text-white relative top-12 ">
          <li className='bg-white/10'>
            <NavLink  className={({ isActive }) =>
    isActive
        ? "border-l-4 border-yellow-500 pl-2"
    : ""

  } to="/">
              Home
            </NavLink>
          </li>
{isLoggedIn ? (
  <> 
   <li className='bg-white/10'>
            <NavLink  className={({ isActive }) =>
    isActive
        ? "border-l-4 border-yellow-500 pl-2"
    : ""

  } to="/CustomEmbroidery">
              Custom Embroidery
            </NavLink>
          </li>

          <li  className='bg-white/10'>
            <NavLink  className={({ isActive }) =>
    isActive
         ? "border-l-4 border-yellow-500 pl-2"
    : ""

  } to="/About"> 
              About
            </NavLink>
          </li>

          <li  className='bg-white/10'>
            <NavLink  className={({ isActive }) =>
    isActive
          ? "border-l-4 border-yellow-500 pl-2"
    : ""

  } to="/Contact">
              Contact
            </NavLink>
          </li>
</>
):null}
      {isLoggedIn ? (
  <li className=''
    onClick={handleLogout}
    
  >
    Logout
  </li>
) : (
  <li
    onClick={() =>
      document.getElementById("loginDialog").showModal()
    }
    className="cursor-pointer bg-white/10 "
  >
    Login
  </li>
)}</ul>
</div>
:null
}

   </div>

         
      
        
        
      </div>
    </nav>
    </>
  )
  }
  



export default Navbar;