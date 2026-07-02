import React, { useState } from "react";
import { TiArrowMaximise } from "react-icons/ti";//icon for open dialog box
import { TiArrowMinimise } from "react-icons/ti";//icon for close dialog box
import {motion} from "motion/react"

const designs = [
  {
    id: 1,
    image: "../src/assets/image2.png",
    title: "Floral Embroidery",
    description: "Elegant floral pattern suitable for saree borders."
  },
  {
    id: 2,
    image: "../src/assets/image2.png",
    title: "Traditional Design",
    description: "Classic embroidery inspired by traditional motifs."
  },
  {
    id: 3,
    image: "../src/assets/image3.png",
    title: "Peacock Collection",
    description: "Premium embroidery specially crafted for bridal sarees."
  },
  {
    id: 4,
    image:  "../src/assets/image8.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 5,
    image: "../src/assets/image5.png",
    title: "Wedding Collection",
    description: "Premium embroidery specially crafted for bridal sarees."
  },
  {
    id: 6,
    image: "../src/assets/image8.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 7,
    image: "../src/assets/image6.png",
    title: "Royal Collection",
    description: "Premium embroidery specially crafted for bridal sarees."
  },
  {
    id: 8,
    image: "../src/assets/image1.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 9,
    image: "../src/assets/image1.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 8,
    image: "../src/assets/image1.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 10,
    image: "../src/assets/image1.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 11,
    image: "../src/assets/image1.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 12,
    image: "../src/assets/image1.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 13,
    image: "../src/assets/image1.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  },
   {
    id: 14,
    image: "../src/assets/image1.png",
    title: "Modern Pattern",
    description: "Contemporary embroidery design with unique detailing."
  }

];



const EmbroideryDesigns = () => {


  
  









const [isOpen, setisOpen] = useState(false); //for dialog box

const [selectedDesign, setSelectedDesign] = useState(null); //for selected design


const openDialog = (design) =>{

  setisOpen(true);
  
  setSelectedDesign(design)
  // console.log("dialog box is open........")
}

const closeDialog = () =>{
  setisOpen(false);
}







  return (
    <>
  

    <div   className='min-h-screen   flex '>
      <div className='relative pl-40 md:justify-center md:pl-10 items-center px-13   pt-25 '>
      <div className='text-center'>
        
        <h1 className=" text-black text-5xl font-bold hover:text-gray-700 ">Embroidery Designs</h1>
        <p 
        className="inline-block relative top-3 hover:border-b  ">
            Explore our exclusive collection of custom embroidery designs for sarees.
 
       
        </p>
        
      </div>

      <div   className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative top-10 pb-20   ">
        {designs.map((design) => (
          <div onClick={()=>{openDialog(design)}} 
            key={design.id}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300   "
          >
            <img
              src={design.image}
              alt={design.title}
              className="w-full h-72 object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-semibold">
                {design.title}
              </h2>

              <p className="text-gray-600 mt-2">
                {design.description}
              </p>

           
         
            </div>
          </div> 
        ))}
    </div>
      </div>


 
    </div>
   

{isOpen && (
  <div id='dialog'   onClick={closeDialog} className="fixed inset-0 bg-black/50 flex justify-center items-center">
    <div className="bg-white h-110 w-110 p-6 rounded-lg shadow-lg shadow-blue-200">

      <img
        src={selectedDesign.image}
        alt={selectedDesign.title}
        className="w-full h-64 object-cover rounded-lg"
      />

      <h2 className="text-2xl font-bold mt-4">
        {selectedDesign.title}
      </h2>

      <p className="mt-2 text-gray-600">
        {selectedDesign.description}
      </p>


      
       
      

    </div> 
  </div> 
)} 
    
</>
  
  );
  
  

  

};

export default EmbroideryDesigns;