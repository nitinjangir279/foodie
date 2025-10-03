import React, { useState, useEffect } from "react";
import img1 from "./img1.jpg";
import img2 from "./img2.jpg";
import img3 from "./img3.jpg";
import img4 from "./img4.jpg";
import img5 from "./img5.jpg";

const Slider = () => {
  const images = [img1, img2, img3, img4, img5]; // 5 images array
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto change image every 2 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // smoother: 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Images */}
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`slide-${index}`}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text Content */}
      <div className="absolute left-10 md:left-20 top-1/2 transform -translate-y-1/2 text-left max-w-xl">
        <h1 className="text-3xl md:text-5xl font-bold text-yellow-300 drop-shadow-lg mb-4 transition-all duration-700">
          Delicious Flavors, Anytime Cravings!
        </h1>
        <p className="text-lg md:text-2xl text-gray-200 drop-shadow-md transition-all duration-700">
          Explore recipes, discover restaurants, and satisfy your taste buds 🍔🍰
        </p>
      </div>

      {/* Optional bottom indicator dots */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <span
            key={index}
            className={`h-3 w-3 rounded-full transition-all duration-500 ${
              index === currentIndex ? "bg-yellow-300 scale-125" : "bg-gray-400"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Slider;
