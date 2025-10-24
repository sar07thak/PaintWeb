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

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 sm:gap-4">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="bg-white rounded-lg border border-gray-200 p-3 text-center hover:border-gray-300 hover:shadow-md transition-all duration-200 flex flex-col items-center"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-50 rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-full h-full object-contain p-1.5"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/80x80/f9fafb/6b7280?text=" + brand.name.charAt(0);
                    e.target.alt = brand.name;
                  }}
                />
              </div>
              <h3 className="font-medium text-[10px] sm:text-xs text-gray-800 mt-2 line-clamp-2">{brand.name}</h3>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 text-center">
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-blue-600">500+</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Products</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-blue-600">50+</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Brands</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-blue-600">10K+</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Customers</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brands;