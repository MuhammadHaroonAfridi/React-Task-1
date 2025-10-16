import React, { useState, useEffect } from "react";
import img1 from "../assets/logo2.png";
import img2 from "../assets/logo3.png";
import img3 from "../assets/logo4.png";

export default function HeroSection({ currentIndex, setCurrentIndex }) {
  const images = [img1, img2, img3];


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length, setCurrentIndex]);

  return (
    <section className="bg-white flex flex-col items-center justify-center px-6 md:px-12 py-2 w-full border border-white shadow-sm">
      <div className="flex flex-row items-center justify-between w-full md:w-11/12">
    
        <div className="w-1/2 pr-4">
          <h1 className="text-lg md:text-xl text-[#0079C1] mb-1 font-semibold">
            DID YOU KNOW?
          </h1>
          <p className="text-[#0079C1] text-sm leading-snug mb-2">
            PNC Account Verification Services can help you adhere to Nacha WEB
            Debit Account Validation Rule.
          </p>

          <button className="bg-[#0079C1] text-white font-medium px-4 py-1.5 rounded hover:bg-blue-600 transition-colors text-sm">
            Learn More
          </button>
        </div>

        
        <div className="w-1/2 flex justify-center">
          <img
            src={images[currentIndex]}
            alt={`Hero ${currentIndex + 1}`}
            className="w-[80%] md:w-[70%] h-[180px] object-contain transition-all duration-700 ease-in-out border border-white"
          />
        </div>
      </div>
    </section>
  );
}
