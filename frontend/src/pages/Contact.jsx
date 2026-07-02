import React, { useState } from "react";
import { motion, useScroll } from "motion/react";


import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaMapMarkerAlt,
  FaFileInvoice,
  FaClock,
  
} from "react-icons/fa";
import axios from "axios";

const Contact = () => {


const { scrollYProgress } = useScroll() //motion animation



const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  try{
  e.preventDefault();
  let response = await axios.post("http://localhost:5000/inquiry", formData);
  console.log(response.data);
  console.log("form submitted successfully");
  
setFormData({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
});// after submit the fields make empty

} catch (error) {
    console.error(error);
    alert("Something went wrong");
  }
};


  return (
    <>
    <div style={{ scaleX: scrollYProgress }} className="min-h-screen w-full bg-slate-50 relative left-20 md:left-0 ">

      {/* Hero Section */}
      <section data-aos="fade-up" className="pt-40 pb-20 px-4 bg-gradient-to-br from-slate-100 to-white">
        <div  className="max-w-6xl mx-auto text-center">
          <span className="inline-block px-4 py-2 bg-black text-white rounded-full text-sm font-medium mb-6">
            CONTACT US
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            Let's Work Together
          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-600">
            Whether you need custom embroidery, bulk production, fashion
            manufacturing, or business collaboration, our team is ready to
            assist you.
          </p>
        </div>
      </section>
      

      {/* Contact Cards */}
      <section data-aos="fade-up" className="px-4 -mt-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-white p-7 rounded-3xl shadow-md hover:shadow-xl transition duration-300 hover:shadow-blue-400">
            <FaPhoneAlt className="text-blue-600 text-2xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <a
              href="tel:+919428142176"
              className="text-gray-600 hover:text-blue-600"
            >
              +91 94281 42176
            </a>
          </div>

          <div className="bg-white p-7 rounded-3xl shadow-md hover:shadow-xl transition duration-300  hover:shadow-blue-400">
            <FaEnvelope className="text-blue-600 text-2xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <a
              href="mailto:info@omfashion.com"
              className="text-gray-600 hover:text-blue-600"
            >
              info@omfashion.com
            </a>
          </div>

          <div className="bg-white p-7 rounded-3xl shadow-md hover:shadow-xl transition duration-300  hover:shadow-blue-400">
            <FaInstagram className="text-pink-600 text-2xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Instagram</h3>
            <a
              href="https://instagram.com/PriyankKansodiya"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 hover:text-pink-600"
            >
              @PriyankKansodiya
            </a>
          </div>

          <div className="bg-white p-7 rounded-3xl shadow-md hover:shadow-xl transition duration-300  hover:shadow-blue-400">
            <FaWhatsapp className="text-green-500 text-2xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
            <a
              href="https://wa.me/919428142176"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 hover:text-green-500"
            >
              Chat Instantly
            </a>
          </div>

          <div className="bg-white p-7 rounded-3xl shadow-md hover:shadow-xl transition duration-300  hover:shadow-blue-400">
            <FaFileInvoice className="text-blue-600 text-2xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">GST Number</h3>
            <p className="text-gray-600">24XXXXXXXXXXXXXX</p>
          </div>

          <div className="bg-white p-7 rounded-3xl shadow-md hover:shadow-xl transition duration-300  hover:shadow-blue-400">
            <FaMapMarkerAlt className="text-red-500 text-2xl mb-4" />
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p className="text-gray-600">Surat, Gujarat, India</p>
          </div>

        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <div data-aos="fade-up" className="bg-white rounded-3xl p-10 shadow-md">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose OM Fashion?
            </h2>

            <p className="text-gray-600 leading-8">
              We specialize in premium embroidery work, customized garment
              solutions, fashion manufacturing, and bulk production services.
              With a commitment to quality and timely delivery, we help brands
              bring their designs to life.
            </p>

            <div className="mt-8 flex gap-4">
              <FaClock className="text-blue-600 text-2xl mt-1" />
              <div>
                <h4 className="font-semibold text-lg">
                  Business Hours
                </h4>
                <p className="text-gray-600">
                  Monday - Saturday
                </p>
                <p className="text-gray-600">
                  9:00 AM - 7:00 PM
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/919428142176"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-8 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Right Side Form */}
          <div data-aos="fade-up" className="bg-white rounded-3xl p-10 shadow-md">
            <h2 className="text-3xl font-bold mb-6">
              Send an Inquiry
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black "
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
                className="w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-800 transition active:scale-95"
              >
                Send Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Google Map */}
      <section daata-aos="fade-up" className="px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Our Location
          </h2>

          <div className="overflow-hidden rounded-3xl shadow-xl">
            <iframe
              title="OM Fashion Location"
              src="https://maps.google.com/maps?q=surat&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[450px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

    </div>
    </>
  );
};

export default Contact;