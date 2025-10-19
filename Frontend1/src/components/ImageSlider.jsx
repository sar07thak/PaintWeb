import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Sample image URLs for paint/home improvement store
const images = [
  "https://picsum.photos/1200/400?random=101",  // Demo image for paint-related
  "https://picsum.photos/1200/400?random=102",  // Demo image for home improvement
  "https://picsum.photos/1200/400?random=103"   // Demo image for product showcase
];


const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // change slide every 5 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  const handleButtonClick = (index) => {
    if (index === 0) {
      navigate("/products");
    } else if (index === 1) {
      navigate("/products");
    } else if (index === 2) {
      // Navigate to brands section or products page
      navigate("/products");
    }
  };

  return (
    <div className="w-full max-w-full overflow-hidden relative aspect-video sm:aspect-[5/3] md:aspect-[3/1]">
      {/* Slider Images */}
      <div className="w-full h-full flex transition-all duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, index) => (
          <div key={index} className="min-w-full h-full flex-shrink-0 relative">
            <img
              src={img}
              alt={`Slide ${index}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = `https://picsum.photos/1200/400?random=${index+100}`;
                e.target.alt = `Demo Slide ${index + 1}`;
              }}
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 flex items-center justify-center p-4">
              <div className="text-center w-full max-w-[90%] sm:max-w-2xl">
                {index === 0 && (
                  <>
                    <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-bold text-white mb-2">Quality Paints for Every Surface</h2>
                    <p className="text-sm sm:text-base md:text-lg text-white mb-3">Discover premium quality paints for your home and commercial projects</p>
                    <button 
                      onClick={() => handleButtonClick(index)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 sm:py-2.5 sm:px-4 md:py-3 md:px-6 rounded-lg transition duration-300 cursor-pointer text-xs sm:text-sm md:text-base"
                    >
                      Shop Now
                    </button>
                  </>
                )}
                {index === 1 && (
                  <>
                    <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-bold text-white mb-2">Transform Your Space with Expert Solutions</h2>
                    <p className="text-sm sm:text-base md:text-lg text-white mb-3">Find everything you need for your painting and renovation projects</p>
                    <button 
                      onClick={() => handleButtonClick(index)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 sm:py-2.5 sm:px-4 md:py-3 md:px-6 rounded-lg transition duration-300 cursor-pointer text-xs sm:text-sm md:text-base"
                    >
                      Explore Products
                    </button>
                  </>
                )}
                {index === 2 && (
                  <>
                    <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-bold text-white mb-2">Trusted by Professionals & Homeowners</h2>
                    <p className="text-sm sm:text-base md:text-lg text-white mb-3">Quality products from leading brands at competitive prices</p>
                    <button 
                      onClick={() => handleButtonClick(index)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 sm:py-2.5 sm:px-4 md:py-3 md:px-6 rounded-lg transition duration-300 cursor-pointer text-xs sm:text-sm md:text-base"
                    >
                      View Products
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-blue-500 w-5" : "bg-white bg-opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
