import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItemsToCart } from '../features/cart/cartSlice';
import { toast } from 'react-toastify';
import theme from '../styles/theme';

const Product = ({ product }) => {
  const dispatch = useDispatch();
  const [isInWishlist, setIsInWishlist] = useState(false);

  // Check if product is in wishlist on mount
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsInWishlist(wishlist.some(item => item._id === product._id));
  }, [product._id]);

  // Calculate price display based on variants
  const getPriceDisplay = () => {
    if (product.variants && product.variants.length > 0) {
      const prices = product.variants.map(v => v.price).filter(p => p > 0);
      if (prices.length > 0) {
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        if (minPrice === maxPrice) {
          return `₹${minPrice.toFixed(1)}`;
        }
        return `₹${minPrice.toFixed(1)} - ₹${maxPrice.toFixed(1)}`;
      }
    }
    return `₹${Number(product.price).toFixed(1)}`;
  };

  // Get maximum discount from variants
  const getMaxDiscount = () => {
    if (product.variants && product.variants.length > 0) {
      const discounts = product.variants.map(v => v.discount || 0).filter(d => d > 0);
      if (discounts.length > 0) {
        return Math.max(...discounts);
      }
    }
    return 0;
  };

  // Get MRP display (show highest MRP if variants have different MRPs)
  const getMrpDisplay = () => {
    if (product.variants && product.variants.length > 0) {
      const mrps = product.variants.map(v => v.mrp).filter(m => m && m > 0);
      if (mrps.length > 0) {
        const minMrp = Math.min(...mrps);
        const maxMrp = Math.max(...mrps);
        // Only show MRP if it's greater than the price
        const prices = product.variants.map(v => v.price).filter(p => p > 0);
        const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
        if (minMrp > minPrice) {
          if (minMrp === maxMrp) {
            return `₹${minMrp.toFixed(0)}`;
          }
          return `₹${minMrp.toFixed(0)} - ₹${maxMrp.toFixed(0)}`;
        }
      }
    }
    return null;
  };

  // Check if product has stock (considering variants)
  const hasStock = () => {
    if (product.variants && product.variants.length > 0) {
      return product.variants.some(v => v.stock > 0 && v.isAvailable);
    }
    return product.stock > 0;
  };


  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(addItemsToCart({ id: product._id, quantity: 1 }))
      .then((result) => {
        if (result.payload) {
          toast.success('Added to cart!', { autoClose: 1500 });
        } else if (result.error) {
          toast.error(result.error.message || 'Failed to add to cart');
        }
      })
      .catch((error) => {
        toast.error('Failed to add to cart');
      });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

    if (isInWishlist) {
      // Remove from wishlist
      const updatedWishlist = wishlist.filter(item => item._id !== product._id);
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(false);
      toast.info('Removed from wishlist', { autoClose: 1500 });
    } else {
      // Add to wishlist
      wishlist.push(product);
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      setIsInWishlist(true);
      toast.success('Added to wishlist!', { autoClose: 1500 });
    }

    // Dispatch custom event to update Navbar
    window.dispatchEvent(new Event('wishlistUpdated'));
  };

  return (
    <Link
      to={`/product/${product._id}`}
      className={`group flex flex-col ${theme.borderRadius.lg} overflow-hidden ${theme.components.card.elevated} h-full`}
    >
      {/* Image container - Compact size */}
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image[0].url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Badge */}
        {getMaxDiscount() > 0 && (
          <span className={`absolute top-2 left-2 ${theme.components.badge.error} text-[10px] ${theme.shadows.md} z-10`}>
            -{getMaxDiscount()}% OFF
          </span>
        )}
        {(getMaxDiscount() === 0 && product.new) && (
          <span className={`absolute top-2 left-2 ${theme.components.badge.info} text-[10px] ${theme.shadows.md} z-10`}>
            NEW
          </span>
        )}

        {/* Wishlist icon - Always visible on mobile, hover on desktop */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          className={`absolute top-2 right-2 backdrop-blur-sm p-2 ${theme.borderRadius.full} ${theme.shadows.md} sm:opacity-0 sm:group-hover:opacity-100 ${theme.transitions.base} z-10 ${
            isInWishlist
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-white/90 text-gray-600 hover:text-red-500'
          }`}
          title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill={isInWishlist ? "currentColor" : "none"}
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Compact Information container */}
      <div className="p-3 flex flex-col gap-2">
        {/* Product name */}
        <h3 className={`text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-indigo-600 ${theme.transitions.base} leading-tight min-h-[2.5rem]`}>
          {product.name}
        </h3>

        {/* Compact Price section */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <p className="text-lg font-bold text-gray-900">
                {getPriceDisplay()}
              </p>
              {getMrpDisplay() && (
                <span className="text-xs text-gray-400 line-through">
                  {getMrpDisplay()}
                </span>
              )}
            </div>
            {product.variants && product.variants.length > 0 && (
              <span className="text-[10px] text-gray-500">
                {product.variants.length} size{product.variants.length > 1 ? 's' : ''} available
              </span>
            )}
          </div>
          {getMaxDiscount() > 0 && (
            <span className="text-[10px] font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
              Save up to {getMaxDiscount()}%
            </span>
          )}
        </div>

        {/* Reviews count */}
        {product.numofReviews > 0 && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
            </svg>
            <span>{product.numofReviews} reviews</span>
          </div>
        )}

        {/* Cart button */}
        <button
          type="button"
          onClick={handleAddToCart}
          className={`w-full ${theme.gradients.primary} ${theme.gradients.primaryHover} text-white py-2.5 ${theme.borderRadius.md} ${theme.transitions.base} focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 active:scale-95 flex items-center justify-center`}
          title="Add to cart"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </button>
      </div>
    </Link>
  );
};

export default Product;
