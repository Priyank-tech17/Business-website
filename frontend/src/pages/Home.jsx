import React, { useEffect, useState } from 'react'
import  { useRef } from "react";
import { motion } from "motion/react"
// import MainNavigation from '../components/MainNavigation'
import Secondpage from '../components/Secondpage'
import video from '../assets/video/video.mp4'
import logo from '../assets/logo.png'
// import ReactDOM from "react-dom/client";
import Hero from '../components/Hero'

const Home = ({}) => {



  return (
    <>
    
         <div  className='min-h-screen  pt-20    '>

        <section className='flex  min-h-screen  ' >

       <div  data-aos="fade-right"
  className="w-[60%]  relative top-20 md:top-0 right-20 md:left-40  md:w-[60%] h-screen flex md:justify-center bg-white min-w-0">
           <div
            // 
         className="w-full px-6 md:relative md:top-34 md:right-15"
           >
            <Hero/>
        {/* <h3 className="text-2xl font-bold text-yellow-">
  WELCOME TO
</h3> */}

<h1  className="text-5xl relative left-20 md:left-0 md:text-7xl font-bold md:mt-2 z-30">
  OM FASHION
</h1>

<p className="relative left-20 md:left-0 text-md md:text-2xl md:mt-4 font-medium z-50">
  Precision in Every Thread, Perfection in Every Design
</p>

<p className="text-gray-600 relative left-20 md:left-0  md:mt-6 md:text-lg md:max-w-xl">
  We specialize in premium embroidery digitizing and custom
  embroidery designs, transforming your ideas into stunning,
  machine-ready creations with exceptional quality and accuracy.
</p>


</div> 
         </div >



         {/* <div className='right'> */}
         
       <div  className="w-[40%] relative top-33 left-15 md:top-0 md:left-0 md:flex  md:w-[40%] bg-white h-screen flex-col items-center">
    <motion.div  md:initial={{ scale: 0 }} md:animate={{ scale: 1 }}   className=' h-60 w-60 md:h-120 md:w-120 md:relative md:top-20 md:left-40 delay-150 bg-gray-800  md:mr-56 
      rounded-bl-3xl rounded-tr-3xl
       hover:rounded-br-4xl hover:rounded-tl-4xl 
   hover:rounded-tr-4xl hover:rounded-bl-4xl    transition-all duration-800 '
  
     >
      <img   
        src={logo}
        alt="logo"
className={
    " w-160 h-160 object-contain  relative bottom-50 md:bottom-20 animate-pulse  transition-all duration-1000 "}
      /> 

      <h2  className="text-white text-2xl md:text-3xl font-bold relative bottom-115 left-10 md:bottom-70 md:left-37 animate-pulse ">
        OM FASHION
      </h2>
      <h4 className='text-gray-200 text-sm md:text-xl relative bottom-116 left-7 md:bottom-70 md:left-36 animate-pulse'>Your trust is our Responsibility</h4>
    </motion.div>
    </div>
    {/* </div> */}
   
        </section>
      

   
     <Secondpage/>



     

      </div>
  
       


    </>
  )
}

export default Home
