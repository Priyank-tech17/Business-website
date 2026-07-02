import React, { useEffect, useState } from "react";

const About = () => {

const [designs, setDesigns] = useState(0);//state for embroidery designs

useEffect(() => {
  let number = 0;

  const timer = setInterval(() => {
    number += 5;

    if (number >= 500) {
      number = 500;
      clearInterval(timer);
    }

    setDesigns(number);
  }, 20);

  return () => clearInterval(timer);
}, []);

const [expereince, setexpereince] = useState('')//experience

useEffect(() => {
 let number=0;

 const timer=setInterval(()=>{

  number=number+1;

  if(number>=15){

    number=15;
    clearInterval(timer);

  }
  setexpereince(number);
 },100)


}, [])



const [commitment, setcommitment] = useState(0);

useEffect(() => {
  let number=0;

  const timer=setInterval(()=>{

    number=number+1;

    if(number>=100){
      number=100;
    
setInterval(timer)

    } setcommitment(number);
  },20)


 
}, [])



  return (

    <section className="min-h-screen bg-gray-100  md:py-25 md:px-4">
      <div data-aos="fade-up" className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12 pt mt-10 hover:shadow-blue-400 relative left-25 top-20 mb-30 md:left-0 md:w-650">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          About OM Fashion
        </h1>

        <div className="space-y-6 text-gray-600 leading-8 text-lg">
          <p>
            Welcome to <span className="font-semibold">OM Fashion</span>, a
            Surat-based embroidery design studio dedicated to creating
            high-quality machine embroidery designs for sarees. We specialize
            in transforming fabrics into beautiful creations through elegant
            embroidery patterns that reflect both tradition and modern fashion.
          </p>

          <p>
            With a strong understanding of the textile industry and changing
            fashion trends, we create embroidery designs that add value,
            uniqueness, and visual appeal to saree collections. Every design is
            crafted with attention to detail, precision, and creativity to meet
            the expectations of manufacturers, wholesalers, and traders.
          </p>

          <p>
            Our focus is not only on creating attractive embroidery patterns
            but also on delivering designs that are practical for production and
            suitable for today's competitive textile market. We continuously
            explore new ideas, motifs, and techniques to ensure our designs
            remain fresh, innovative, and relevant.
          </p>

          <p>
            At OM Fashion, we believe that embroidery is more than decoration —
            it is an art that enhances the beauty of every saree. Our goal is
            to help businesses offer products that leave a lasting impression on
            their customers through exceptional craftsmanship and thoughtful
            design.
          </p>

          <p>
            Over the years, we have built our reputation on quality,
            consistency, and customer satisfaction. Whether it is traditional
            embroidery, contemporary patterns, floral motifs, or customized
            design work, we strive to deliver solutions that exceed
            expectations.
          </p>
        </div>

        {/* Highlights */}
        <div className="mt-12 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-4">
              ✓ Specialized in Saree Embroidery Designs
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              ✓ Creative & Trend-Focused Patterns
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              ✓ Precision Machine Embroidery Work
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              ✓ Reliable Quality & Craftsmanship
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              ✓ Customized Design Solutions
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              ✓ Trusted by Textile Businesses
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="text-center bg-gray-50 rounded-2xl p-6">
            <h3 className="text-4xl font-bold text-indigo-600">{designs}+</h3>
            <p className="text-gray-500 mt-2">Embroidery Designs</p>
          </div>

          <div className="text-center bg-gray-50 rounded-2xl p-6">
            <h3 className="text-4xl font-bold text-indigo-600">{expereince}+</h3>
            <p className="text-gray-500 mt-2">Years Experience</p>
          </div>

          <div className="text-center bg-gray-50 rounded-2xl p-6">
            <h3 className="text-4xl font-bold text-indigo-600">{commitment}%</h3>
            <p className="text-gray-500 mt-2">Commitment to Quality</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;