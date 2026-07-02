import React, { useState } from 'react'
import Home from './pages/Home.jsx' //page
import About from './pages/About.jsx' //page
import Contact from './pages/Contact.jsx' //its a page
import Login from '../src/pages/Login.jsx' //its a page
import CustomEmbroidery from '../src/pages/CustomEmbroidery.jsx' //its a page
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainNavigation from '../src/components/MainNavigation.jsx' //component
import AOS from "aos";  //for scrolling animation
import "aos/dist/aos.css"; //animation
import { useEffect } from "react";
import ProtectedRoute from "../src/components/ProtectedRoute.jsx";



 



const App = () => {

 





const router = createBrowserRouter([
   {
   path:"/",
   element:<MainNavigation />,children:[
  {
    path: "/",
    element: <Home  />,
  },
  {
    path: "/About",
    element: (
    <ProtectedRoute>
      <About/>
    </ProtectedRoute>
  ),
  },
{
    path: "/Contact",
    element: (
    <ProtectedRoute>
      <Contact/>
    </ProtectedRoute>
  ),
  },
  {
    path: "/CustomEmbroidery",
 element: (
    <ProtectedRoute>
      <CustomEmbroidery/>
    </ProtectedRoute>
  ),
  }
]}
]);







 useEffect(() => {
    AOS.init({
      duration: 2000,
      once: true,
    });
  }, []);


     return <RouterProvider router={router} />;
  
}

export default App
