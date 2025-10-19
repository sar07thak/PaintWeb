import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AutoFixHigh, Brush, FormatPaint, DesignServices, Texture, Wallpaper } from '@mui/icons-material';

const Categories = () => {
  const navigate = useNavigate();
  
  const categories = [
    {
      id: 1,
      name: "Paints",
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
      name: "Putty",
      icon: <Texture className="text-4xl text-green-500" />,
      color: "from-green-500 to-green-700",
      count: "25+ Products"
    },
    {
      id: 4,
      name: "Wood Polish",
      icon: <DesignServices className="text-4xl text-yellow-500" />,
      color: "from-yellow-500 to-yellow-700",
      count: "20+ Products"
    },
    {
      id: 5,
      name: "Primer",
      icon: <Wallpaper className="text-4xl text-purple-500" />,
      color: "from-purple-500 to-purple-700",
      count: "35+ Products"
    },
    {
      id: 6,
      name: "Brushes",
      icon: <Brush className="text-4xl text-indigo-500" />,
      color: "from-indigo-500 to-indigo-700",
      count: "40+ Products"
    }
  ];

  const handleCategoryClick = (categoryName) => {
    navigate(`/products?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="py-8 sm:py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Featured Categories
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Browse our top categories and find exactly what you need for your painting projects
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 px-4">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category.name)}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${category.color} p-4 text-white text-center`}>
                <div className="flex justify-center mb-2">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-sm">{category.name}</h3>
              </div>
              <div className="p-3 text-center">
                <p className="text-xs text-gray-600">{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;