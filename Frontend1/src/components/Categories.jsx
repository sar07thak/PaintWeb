import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AutoFixHigh, Brush, FormatPaint, DesignServices, Texture, Wallpaper, Opacity, Foundation, Layers, RollerShades, Crop } from '@mui/icons-material';

const Categories = () => {
  const navigate = useNavigate();
  
  const categories = [
    {
      id: 1,
      name: "Distemper",
      icon: <FormatPaint className="text-4xl text-blue-600" />,
      color: "from-blue-500 to-blue-700",
      count: "50+ Products"
    },
    {
      id: 2,
      name: "Enamel",
      icon: <AutoFixHigh className="text-4xl text-red-500" />,
      color: "from-red-500 to-red-700",
      count: "30+ Products"
    },
    {
      id: 3,
      name: "Emulsion",
      icon: <Opacity className="text-4xl text-pink-500" />,
      color: "from-pink-500 to-pink-700",
      count: "40+ Products"
    },
    {
      id: 4,
      name: "Putty",
      icon: <Texture className="text-4xl text-green-500" />,
      color: "from-green-500 to-green-700",
      count: "25+ Products"
    },
    {
      id: 5,
      name: "Wood Polish",
      icon: <DesignServices className="text-4xl text-yellow-500" />,
      color: "from-yellow-500 to-yellow-700",
      count: "20+ Products"
    },
    {
      id: 6,
      name: "Primer",
      icon: <Wallpaper className="text-4xl text-purple-500" />,
      color: "from-purple-500 to-purple-700",
      count: "35+ Products"
    },
    {
      id: 7,
      name: "Roller",
      icon: <RollerShades className="text-4xl text-blue-600" />,
      color: "from-blue-600 to-blue-800",
      count: "25+ Products"
    },
    {
      id: 8,
      name: "Stencils",
      icon: <Crop className="text-4xl text-purple-600" />,
      color: "from-purple-600 to-purple-800",
      count: "18+ Products"
    },
    {
      id: 9,
      name: "Brushes",
      icon: <Brush className="text-4xl text-indigo-500" />,
      color: "from-indigo-500 to-indigo-700",
      count: "40+ Products"
    },
    {
      id: 10,
      name: "Stainer",
      icon: <Opacity className="text-4xl text-orange-500" />,
      color: "from-orange-500 to-orange-700",
      count: "15+ Products"
    },
    {
      id: 11,
      name: "Cement",
      icon: <Foundation className="text-4xl text-gray-600" />,
      color: "from-gray-500 to-gray-700",
      count: "20+ Products"
    },
    {
      id: 12,
      name: "Plaster of Paris",
      icon: <Layers className="text-4xl text-teal-500" />,
      color: "from-teal-500 to-teal-700",
      count: "10+ Products"
    }
  ];

  const handleCategoryClick = (categoryName) => {
    navigate(`/products?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-9 gap-3 sm:gap-4">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => handleCategoryClick(category.name)}
          className="group bg-white rounded-lg border border-gray-200 p-3 sm:p-4 text-center hover:border-blue-400 hover:shadow-lg transition-all duration-200 cursor-pointer"
        >
          <div className="flex justify-center mb-2 text-gray-600 group-hover:scale-110 transition-transform">
            {category.icon}
          </div>
          <h3 className="font-semibold text-xs sm:text-sm text-gray-800 group-hover:text-blue-600 transition-colors">{category.name}</h3>
          <p className="text-[10px] text-gray-500 mt-1">{category.count}</p>
        </button>
      ))}
    </div>
  );
};

export default Categories;