import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItemsToCart } from '../features/cart/cartSlice';
import { toast } from 'react-toastify';

const Product = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent link navigation when clicking button
    e.stopPropagation(); // Prevent the link click event
    
    // Add to cart with default quantity of 1
    dispatch(addItemsToCart({ id: product._id, quantity: 1 }))
      .then((result) => {
        if (result.payload) {
          toast.success(`${product.name} added to cart successfully!`);
        } else if (result.error) {
          toast.error(result.error.message || 'Failed to add item to cart');
        }
      })
      .catch((error) => {
        toast.error('Failed to add item to cart');
      });
  };

  return (
    <Link
      to={`/product/${product._id}`}
      className="group flex flex-col rounded-xl border border-gray-200 overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full"
    >
      {/* Image container - 65% of card height on larger screens, fixed height on smaller screens */}
      <div className="h-48 sm:h-40 md:h-[65%] relative overflow-hidden">
        <img
          src={product.image[0].url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Badge for special offers or new products */}
        {product.discount && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
            {product.discount}% OFF
          </span>
        )}
        {(!product.discount && product.new) && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
            NEW
          </span>
        )}
        
        {/* Quick add to cart button on hover */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white text-blue-600 p-1.5 sm:p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-blue-50 z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>

      {/* Information container with specific height allocation */}
      <div className="p-3 flex flex-col flex-grow">
        {/* Product info section - allocate space but allow scrolling if needed */}
        <div className="flex-grow overflow-hidden mb-2">
          <h3 className="text-sm font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 mt-1 line-clamp-1">
            {product.description?.slice(0, 40) || "No description"}
          </p>
          
          <div className="flex items-center justify-between mt-1">
            <div>
              <p className="text-sm font-bold text-gray-900">
                ₹{product.price}/-
              </p>
              {product.originalPrice && (
                <p className="text-xs text-gray-500 line-through">
                  ₹{product.originalPrice}
                </p>
              )}
            </div>

            <div className="flex flex-col items-end">
              <div className="flex items-center">
                <span className="text-yellow-400">★</span>
                <span className="text-xs ml-1 font-medium text-gray-700">{product.ratings || '5.0'}</span>
              </div>
              <span className="text-xs text-gray-400">
                ({product.numofReviews || '0'})
              </span>
            </div>
          </div>
        </div>

        {/* Add to Cart button - fixed at the bottom */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-medium py-1.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 shadow-sm hover:shadow-md"
        >
          Add to Cart
        </button>
      </div>
    </Link>
  );
};

export default Product;
