import React, { useState } from 'react'
import { useRef } from "react";
import { IoCloseSharp } from "react-icons/io5";
import axios from "axios";
import { IoEye } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";

const Login = ({ setIsLoggedIn }) => {

  const [click, setclick] = useState(false)//use for showing login and singup change
  const [login, setlogin] = useState(false)//it is usefull for login and and singup here login is false when we click on button run that function then it gives !setlogin measn if login then not login

  const [message, setMessage] = useState("");///for showing response on screen
const [showpassword, setshowpassword] = useState(false)

const pass=()=>{
  setshowpassword(!showpassword)
}

const handlelogin=()=>{
  setlogin(!login)
}

const [formData, setFormData] = useState({
email: "",
password: ""
});

const handleChange = async(e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};




  const handleSubmit = async(e) => {
   e.preventDefault()
    try {

      const url = (login)
  ? "http://localhost:5000/signup"
  : "http://localhost:5000/login"
  console.log(url)
    const response = await axios.post(
     url,
      formData
    );
    localStorage.setItem("token", response.data.token);
    // window.location.reload();
    setIsLoggedIn(true);
    document.getElementById("loginDialog").close();//after successfully login close the dialog

    console.log(response.data);
    setMessage(response.data.message);



    console.log(response.data);
  } catch (error) {
    console.log(error);
    setMessage(error.response.data.message)
  }}

  const onhilo = () => {
    setclick(!click)
    setlogin(!login)
    console.log("clicked")
  }

  const close = () => {
    document.getElementById("loginDialog").close();

  }

  return (
    <>

      <dialog  id="loginDialog" className=' h-150 w-150  justify-center relative md:top-20 top-30 left-25 md:left-0 md:items-center m-auto p-6 rounded-2xl hover:shadow-blue-600 shadow-2xl shadow-blue-300  border-black bg-white-'
      >
        <div className='flex  flex-col items-center justify-center h-full '>
          <h2 className='text-4xl font-bold absolute top-20 right-35 rounded-2xl w-50 '>{(click) ? "Signup" : "Login"}</h2>
          <div onClick={close} className='absolute top-5 right-5 shadow-2xl text-3xl text-black hover:text-red-500 transition-all duration-700 drop-shadow-black cursor-pointer active:scale-95 '>
            <IoCloseSharp /></div>
           
          <form onSubmit={handleSubmit}>
            <div className='relative top-6'>
            <label className='relative bottom-8 left-11 ' >Name:</label>
            <input name='email' value={formData.email} onChange={handleChange} className='w-80 border rounded px-2 py-2 hover:shadow-xl' type="email" placeholder="Enter your email address" />

            <br /><br />
            <br></br>
            {/* <div className='relative'> */}
            <label className='relative bottom-8 left-11'>Password:</label>
            <input  type={(showpassword) ? "text" :"password"} 
            name='password'
             value={formData.password} 
             onChange={handleChange}
              className='hover:border w-80 border rounded px-2 py-2 relative right-6 hover:shadow-xl' 
              
               placeholder="Enter your password" />

           <div onClick={pass} className='relative bottom-7 left-85 hover:text-gray-700 transition-all duration-900 cursor-pointer active:scaale-95'>
          {(showpassword) ?   <IoEye />  :<FaEyeSlash /> }
            </div></div>
            <br /><br />


<div className='flex justify-center '>
            <button className='bg-black w-20 text-white px-4 py-1 rounded hover:bg-gray-700 active:scale-95 cursor-pointer ' >
              {(!click) ? "Login" : "Signup"}
            </button></div>
            <div onClick={onhilo}  className='flex  justify-center relative top-3 hover:text-gray-700 hover:shadow-2xl shadow-blue-950 cursor-pointer'>
              <p  className='transition all ease-in-out duration-600'>{(!click) ? "Don’t have an account?  Sign up here." : "Already have an account? Login."}</p>
         
            </div>
            <br></br>
            <div className='flex justify-center'>
              <p className='relative top-1 text-red-500'>{message}</p>
          </div>
          </form>
        </div>
       
      </dialog>
    </>
  );
}


export default Login

