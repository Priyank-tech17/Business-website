import React, { useEffect, useRef } from "react";
import Typed from "typed.js";

const Hero = () => {
  const typedElement = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedElement.current, {
      strings: [
       "Welcome to ",
        "Premium Embroidery Designs",
        "Custom Saree Embroidery",
        "Beautiful Machine Designs",
      ],
      typeSpeed: 100,
      backSpeed: 80,
      backDelay: 400,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className=" relative  md:left-2 left-20 z-70 whitespace-nowrap ">
      <h1 className="text-2xl font-bold ">
        <span ref={typedElement}></span>
      </h1>
    </div>
  );
};

export default Hero;