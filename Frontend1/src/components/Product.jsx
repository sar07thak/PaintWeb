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
      className="w-full max-w-[250px] mx-auto my-2 sm:my-4 flex flex-col rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-gray-800 no-underline h-full"
    >
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={product.image[0].url}
          alt={product.name}
          className="w-full h-40 sm:h-48 object-contain p-2 bg-gray-50"
        />
      </div>

      <div className="p-3 sm:p-4 flex flex-col items-center text-center flex-grow">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1 line-clamp-1">
          {product.name}
        </h3>

        <p className="text-xs sm:text-sm text-gray-500 mb-2 line-clamp-2">
          {product.description?.slice(0, 60) || "No description"}
        </p>

        <p className="text-base sm:text-lg font-bold text-blue-600 mb-2">
          ₹{product.price}/-
        </p>

        <div className="flex items-center justify-center text-yellow-500 text-xs sm:text-sm mb-1">
          ★★★★★
        </div>

        <span className="text-xs text-gray-400 mb-3">
          ({product.numofReviews} Review)
        </span>

        <button
          type="button"
          onClick={handleAddToCart}
          className="bg-blue-600 text-white text-xs sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-md hover:bg-blue-700 transition w-full mt-auto"
        >
          Add To Cart
        </button>
      </div>
    </Link>
  );
};

export default Product;
