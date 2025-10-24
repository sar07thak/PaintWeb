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
    navigate("/products");
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="w-full max-w-full overflow-hidden relative aspect-[16/7] sm:aspect-[21/7] md:aspect-[21/6] bg-gray-900 group">
      {/* Slider Images */}
      <div className="w-full h-full flex transition-all duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, index) => (
          <div key={index} className="min-w-full h-full flex-shrink-0 relative">
            <img
              src={img}
              alt={`Slide ${index}`}
              className="w-full h-full object-cover opacity-80"
              onError={(e) => {
                e.target.src = `https://picsum.photos/1200/400?random=${index+100}`;
                e.target.alt = `Demo Slide ${index + 1}`;
              }}
            />
            {/* Modern Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-center p-4 sm:p-8 md:p-12">
              <div className="max-w-2xl animate-fade-in">
                {index === 0 && (
                  <>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight">
                      Quality Paints for Every Surface
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-4 sm:mb-6">
                      Discover premium quality paints for your home and commercial projects
                    </p>
                    <button
                      onClick={() => handleButtonClick(index)}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-6 sm:py-3 sm:px-8 rounded-full transition-all duration-300 text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Shop Now →
                    </button>
                  </>
                )}
                {index === 1 && (
                  <>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight">
                      Transform Your Space
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-4 sm:mb-6">
                      Expert solutions for all your painting and renovation needs
                    </p>
                    <button
                      onClick={() => handleButtonClick(index)}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-6 sm:py-3 sm:px-8 rounded-full transition-all duration-300 text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Explore Products →
                    </button>
                  </>
                )}
                {index === 2 && (
                  <>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight">
                      Trusted by Professionals
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-4 sm:mb-6">
                      Leading brands at competitive prices for everyone
                    </p>
                    <button
                      onClick={() => handleButtonClick(index)}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-6 sm:py-3 sm:px-8 rounded-full transition-all duration-300 text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      View Products →
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Previous Button */}
      <button
        onClick={goToPrevious}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 sm:p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
        aria-label="Previous slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next Button */}
      <button
        onClick={goToNext}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 sm:p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
        aria-label="Next slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Modern Dot Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-white w-8"
                : "bg-white/50 w-1.5 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
