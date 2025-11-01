import React from 'react';

const Brands = () => {
  const brands = [
    {
      id: 1,
      name: "Nerolac",
      logo: "/images/nerolac.png",
      description: "Quality decorative and industrial paints"
    },
    {
      id: 2,
      name: "Berger Paints",
      logo: "/images/berger.png",
      description: "Premium quality paints and coatings"
    },
    {
      id: 3,
      name: "Nippon Paint",
      logo: "/images/nippon.png",
      description: "Asia's leading paint brand"
    },
    {
      id: 4,
      name: "MRF",
      logo: "/images/mrf.png",
      description: "Trusted paint solutions"
    },
    {
      id: 5,
      name: "British Paints",
      logo: "/images/british.png",
      description: "Heritage paint brand"
    }
  ];

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 md:gap-8 justify-items-center">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="group w-full max-w-[200px]"
            >
              <div className="bg-white rounded-xl border-2 border-gray-200 p-6 sm:p-8 text-center hover:border-blue-400 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center justify-center aspect-square">
                <div className="w-full h-full flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/200x200/f9fafb/6b7280?text=" + brand.name.charAt(0);
                      e.target.alt = brand.name;
                    }}
                  />
                </div>
              </div>
              <h3 className="font-semibold text-sm sm:text-base text-gray-800 mt-3 text-center">{brand.name}</h3>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">120+</div>
              <div className="text-xs sm:text-sm md:text-base text-gray-600 mt-2 font-medium">Products</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">5</div>
              <div className="text-xs sm:text-sm md:text-base text-gray-600 mt-2 font-medium">Top Brands</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">200+</div>
              <div className="text-xs sm:text-sm md:text-base text-gray-600 mt-2 font-medium">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brands;