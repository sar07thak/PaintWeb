import React from 'react';

const Brands = () => {
  const brands = [
    {
      id: 1,
      name: "Asian Paints",
      logo: "/images/asian-paints.webp", // Placeholder for actual logo
      description: "Leading paint manufacturer in India"
    },
    {
      id: 2,
      name: "Berger Paints",
      logo: "/images/berger-paints.webp", // Placeholder for actual logo
      description: "Premium quality paints and coatings"
    },
    {
      id: 3,
      name: "Nerolac Paints",
      logo: "/images/nerolac-paints.webp", // Placeholder for actual logo
      description: "Quality decorative and industrial paints"
    },
    {
      id: 4,
      name: "Kansai Nerolac",
      logo: "/images/kansai-nerolac.webp", // Placeholder for actual logo
      description: "Premium decorative and protective coatings"
    },
    {
      id: 5,
      name: "Dulux",
      logo: "/images/dulux.webp", // Placeholder for actual logo
      description: "Trusted brand for interior and exterior paints"
    },
    {
      id: 6,
      name: "Shalimar Paints",
      logo: "/images/shalimar-paints.webp", // Placeholder for actual logo
      description: "India's first paint company"
    },
    {
      id: 7,
      name: "Indigo Paints",
      logo: "/images/indigo-paints.webp", // Placeholder for actual logo
      description: "Premium interior and exterior solutions"
    },
    {
      id: 8,
      name: "Jotun",
      logo: "/images/jotun.webp", // Placeholder for actual logo
      description: "Norwegian paint brand with global presence"
    }
  ];

  return (
    <div className="py-12 sm:py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Trusted Brands We Feature
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            We partner with leading paint and material manufacturers to bring you quality products
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-4">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow duration-300 flex flex-col items-center min-w-[120px]"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full flex items-center justify-center mb-2 overflow-hidden">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-full h-full object-contain p-1"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/100x100/cccccc/666666?text=" + brand.name.charAt(0);
                    e.target.alt = brand.name;
                  }}
                />
              </div>
              <h3 className="font-semibold text-sm sm:text-base text-gray-900 mt-2">{brand.name}</h3>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-700 mb-6 max-w-3xl mx-auto">
            We take pride in partnering with industry leaders who share our commitment to quality, 
            innovation, and customer satisfaction. These brands represent the best in class for 
            paints, coatings, and related materials.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600">500+</div>
              <div className="text-sm sm:text-base text-gray-600 mt-2">Products Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600">50+</div>
              <div className="text-sm sm:text-base text-gray-600 mt-2">Brand Partners</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600">10K+</div>
              <div className="text-sm sm:text-base text-gray-600 mt-2">Satisfied Customers</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brands;