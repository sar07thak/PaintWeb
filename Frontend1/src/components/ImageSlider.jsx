import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import theme from '../styles/theme';

// Paint store carousel images
const images = [
  "/images/p1.jpg",
  "/images/wall painter.jpeg",
  "/images/p2.png"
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
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto overflow-hidden relative h-[400px] sm:h-[500px] md:h-[550px] lg:h-[600px] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-2xl group ">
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
                  console.error(`Failed to load image: ${img}`);
                }}
              />
              {/* Modern Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent flex items-center p-4 sm:p-8 md:p-12">
                <div className="max-w-2xl animate-fade-in">
                  {index === 0 && (
                    <>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
                        Premium Paints & Colors
                      </h2>
                      <p className="text-sm sm:text-base md:text-lg text-gray-100 mb-4 sm:mb-6 drop-shadow-md">
                        Transform your walls with our extensive collection of high-quality paints. From vibrant colors to elegant finishes, we have everything you need to bring your vision to life.
                      </p>
                      <button
                        onClick={() => handleButtonClick(index)}
                        className={`${theme.components.button.primary} py-2.5 px-6 sm:py-3 sm:px-8 text-sm sm:text-base`}
                      >
                        Shop Now →
                      </button>
                    </>
                  )}
                  {index === 1 && (
                    <>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
                        Professional Painting Solutions
                      </h2>
                      <p className="text-sm sm:text-base md:text-lg text-gray-100 mb-4 sm:mb-6 drop-shadow-md">
                        Expert-grade paints trusted by professionals. Whether you're a DIY enthusiast or a pro painter, our products deliver superior coverage and lasting beauty.
                      </p>
                      <button
                        onClick={() => handleButtonClick(index)}
                        className={`${theme.components.button.primary} py-2.5 px-6 sm:py-3 sm:px-8 text-sm sm:text-base`}
                      >
                        Explore Products →
                      </button>
                    </>
                  )}
                  {index === 2 && (
                    <>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
                        Quality Tools & Accessories
                      </h2>
                      <p className="text-sm sm:text-base md:text-lg text-gray-100 mb-4 sm:mb-6 drop-shadow-md">
                        Complete your painting projects with our professional-grade tools and accessories. From brushes and rollers to primers and finishes, find everything in one place.
                      </p>
                      <button
                        onClick={() => handleButtonClick(index)}
                        className={`${theme.components.button.primary} py-2.5 px-6 sm:py-3 sm:px-8 text-sm sm:text-base`}
                      >
                        View All Products →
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
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-400 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white p-2.5 sm:p-3.5 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 backdrop-blur-sm hover:scale-110"
          aria-label="Previous slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Next Button */}
        <button
          onClick={goToNext}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-400 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white p-2.5 sm:p-3.5 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 backdrop-blur-sm hover:scale-110"
          aria-label="Next slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Modern Dot Indicators */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2.5 z-10 bg-black/20 backdrop-blur-md px-4 py-2 rounded-full">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-gradient-to-r from-indigo-500 to-blue-500 w-10 shadow-lg"
                  : "bg-white/70 w-2.5 hover:bg-white hover:scale-110"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
