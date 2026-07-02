import React, { useState } from "react";


import axios from "axios";
const Contact = () => {

const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
});

const handleSubmit = async (e) => {
  e.preventDefault();
  let response = await axios.post("http://localhost:5000/inquiry", formData);
  console.log(response.data);
  console.log("form submitted successfully");
};


const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

  return (
    <div className="min-h-screen w-full bg-slate-50">



  
  

          {/* Right Side Form */}
          <div className="bg-white rounded-3xl p-10 shadow-md mt-20">
            <h2 className="text-3xl font-bold mb-6">
              Send an Inquiry
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}
            
            >
              <input
                type="text"
               name="name"
               value={formData.name}
              onChange={handleChange}
               
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
              {/* name */}

              <input
                type="email"
                 name="email"
                  
               value={formData.email}
              onChange={handleChange}
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />

              <input
                type="text"
                 name="phone"
               value={formData.phone}
              onChange={handleChange}
               
                placeholder="Phone Number"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />


              <input
                type="text"
                 name="subject"
                             value={formData.subject}
              onChange={handleChange}
                placeholder="Subject"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />

              <textarea
                rows="5"
                 name="message"
                          value={formData.message}
              onChange={handleChange}
                placeholder="Write Something here..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              ></textarea>
               
             

              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-800 transition"
              >
                Send Inquiry
              </button>
            </form>
          </div>

        </div>
  

   

    
  );
};

export default Contact;