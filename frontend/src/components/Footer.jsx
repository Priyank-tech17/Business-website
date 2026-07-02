import React from 'react'

const Footer = () => {
  return (
    <div data-aos="fade-up" className='h-65 w-145 flex   justify-center items-center bg-black text-white md:w-screen'>
        <footer className="bg-black text-white py-10">
  <div className="max-w-7xl mx-auto px-6 text-center">
    
    <h2 className="text-3xl font-bold mb-4">
      OM FASHION
    </h2>

    <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
      Crafting elegant embroidery designs that add value to every saree,
      garment, and textile creation. Inspired by Surat's rich textile
      heritage and powered by modern embroidery technology.
    </p>

    <div className="w-24 h-[1px] bg-gray-700 mx-auto my-6"></div>

    <p className="text-sm text-gray-500">
      © {new Date().getFullYear()} OM Fashion | Designed with Excellence
    </p>

  </div>
</footer>
    </div>
  )
}

export default Footer