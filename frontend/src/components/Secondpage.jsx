import React, { useState } from 'react'
import machineimage from '../assets/blob.jpg'
import machineimage1 from '../assets/machineimage.png'
import { Outlet } from 'react-router-dom'
const Secondpage = ({isLoggedIn}) => {


const [showMore, setShowMore] = useState(false);



  return (
    <>

       
      <>
      
    <div data-aos="fade-up"
  className="bg-white p-5 relative left-20 ">
        <section className="bg-white md:py-20  md:px-16 ">
      <div className="max-w-7xl mx-auto ">
        
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold  text-gray-900 mb-4">
            Embroidery Excellence in the Heart of Surat
          </h2>

          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Surat is known as the Textile Capital of India, producing thousands
            of designer sarees, dress materials, and garments every day. Behind
            these beautiful creations lies the power of modern embroidery
            technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          <div>
            <img
              src={machineimage}
              alt="Embroidery Machine"
              className=" rounded-2xl shadow-md hover:shadow-2xl hover:shadow-blue-300 transition-all duration-200 h-100 w-auto"
            />
          </div>

          <div>
            <h3 className="text-3xl font-semibold text-gray-900 mb-4">
              About OM Fashion
            </h3>

            <p className="text-gray-600 mb-4 leading-relaxed">
              At OM Fashion, we specialize in advanced embroidery design
              solutions that help textile manufacturers, fashion designers, and
              garment businesses create stunning patterns with precision and
              efficiency.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              From traditional saree embroidery to modern designer wear, our
              embroidery machines are designed to deliver high-quality stitching,
              intricate designs, and reliable performance.
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              We understand the needs of Surat's textile industry and provide
              solutions that improve productivity, reduce manual effort, and
              maintain consistent quality.
            </p>

          {!showMore ?  <button className="bg-black text-white px-8 py-3 rounded-lg active:scale-95 hover:bg-gray-800 transition"   onClick={() => setShowMore(!showMore)}>
  Learn More
</button> :null}
        

{showMore && (
  <div className="mt-6">
    
    {/* Short Description */}
    <div className="border-l-4 border-black pl-4 mb-6">
      <p className="text-gray-700 leading-relaxed">
        Based in Surat, OM Fashion specializes in premium embroidery design
        solutions for sarees and textile products. We focus on creativity,
        precision, and quality to deliver designs that enhance the beauty of
        every fabric.
      </p>
    </div>

    {/* Highlights */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      
      <div className="bg-gray-100 p-4 rounded-xl text-center">
        <h4 className="font-semibold text-lg mb-2">
          Custom Designs
        </h4>
        <p className="text-gray-600 text-sm">
          Unique embroidery patterns tailored to your requirements.
        </p>
      </div>

      <div className="bg-gray-100 p-4 rounded-xl text-center">
        <h4 className="font-semibold text-lg mb-2">
          DST Files
        </h4>
        <p className="text-gray-600 text-sm">
          Production-ready embroidery files for modern machines.
        </p>
      </div>

      <div className="bg-gray-100 p-4 rounded-xl text-center">
        <h4 className="font-semibold text-lg mb-2">
          Quality Service
        </h4>
        <p className="text-gray-600 text-sm">
          Reliable support with attention to every design detail.
        </p>
      </div>

    </div>

  </div>
)}
         
          </div>


        </div>
      </div>
    </section>
    </div>
  </>
  </>
  )
}

export default Secondpage
