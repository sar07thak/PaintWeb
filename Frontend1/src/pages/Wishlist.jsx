import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItemsToCart } from '../features/cart/cartSlice';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { Favorite, FavoriteBorder, ShoppingCart, Delete } from '@mui/icons-material';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Load wishlist from localStorage
  useEffect(() => {
    const loadWishlist = () => {
      const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      setWishlist(savedWishlist);
    };
    loadWishlist();

    // Listen for wishlist updates
    const handleWishlistUpdate = () => loadWishlist();
    window.addEventListener('wishlistUpdated', handleWishlistUpdate);

    return () => {
      window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
    };
  }, []);

  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter(item => item._id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    setWishlist(updatedWishlist);
    toast.info('Removed from wishlist', { autoClose: 1500 });
    window.dispatchEvent(new Event('wishlistUpdated'));
  };

  const handleAddToCart = (product) => {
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

  const moveAllToCart = () => {
    let successCount = 0;
    wishlist.forEach((product) => {
      dispatch(addItemsToCart({ id: product._id, quantity: 1 }))
        .then((result) => {
          if (result.payload) {
            successCount++;
            if (successCount === wishlist.length) {
              toast.success('All items added to cart!', { autoClose: 2000 });
            }
          }
        });
    });
  };

  return (
    <>
      <Navbar />
      <PageTitle title="My Wishlist" />

      <div className="min-h-screen bg-gray-50 py-6">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">

          {/* Header Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <Favorite className="text-red-500" />
                  My Wishlist
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
                </p>
              </div>

              {wishlist.length > 0 && (
                <button
                  onClick={moveAllToCart}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg text-sm font-semibold flex items-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add All to Cart
                </button>
              )}
            </div>
          </div>

          {/* Empty State */}
          {wishlist.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 sm:p-12 text-center">
              <div className="max-w-md mx-auto">
                <div className="relative inline-block mb-4">
                  <FavoriteBorder className="w-20 h-20 text-gray-300" />
                  <div className="absolute -bottom-1 -right-1 bg-gray-100 rounded-full p-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Your Wishlist is Empty</h2>
                <p className="text-gray-600 mb-6">
                  Save your favorite items here and shop them later
                </p>
                <button
                  onClick={() => navigate('/products')}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg font-semibold"
                >
                  Start Shopping
                </button>
              </div>
            </div>
          ) : (
            /* Wishlist Grid */
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
              {wishlist.map((product) => (
                <div
                  key={product._id}
                  className="group bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col relative"
                >
                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromWishlist(product._id)}
                    className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-md hover:bg-red-50 hover:text-red-600 transition-all z-10 text-gray-600"
                    title="Remove from wishlist"
                  >
                    <Delete className="w-4 h-4" />
                  </button>

                  {/* Product Image */}
                  <Link
                    to={`/product/${product._id}`}
                    className="relative overflow-hidden bg-gray-50 aspect-square"
                  >
                    <img
                      src={product.image[0]?.url}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Badge */}
                    {product.discount && (
                      <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md">
                        -{product.discount}%
                      </span>
                    )}
                    {(!product.discount && product.new) && (
                      <span className="absolute top-2 left-2 bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md">
                        NEW
                      </span>
                    )}
                  </Link>

                  {/* Product Info */}
                  <div className="p-3 flex flex-col gap-2 flex-1">
                    <Link to={`/product/${product._id}`}>
                      <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight min-h-[2.5rem]">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <p className="text-lg font-bold text-gray-900">
                          ₹{product.price}
                        </p>
                        {product.originalPrice && (
                          <p className="text-xs text-gray-400 line-through">
                            ₹{product.originalPrice}
                          </p>
                        )}
                      </div>
                      {product.originalPrice && (
                        <span className="text-[10px] font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                          {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                        </span>
                      )}
                    </div>

                    {/* Reviews */}
                    {product.numofReviews > 0 && (
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                          <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                        </svg>
                        <span>{product.numofReviews}</span>
                      </div>
                    )}

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-md hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 active:scale-95 flex items-center justify-center gap-2 mt-auto"
                      title="Add to cart"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span className="text-xs font-medium">Add to Cart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Continue Shopping Link */}
          {wishlist.length > 0 && (
            <div className="mt-8 text-center">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm hover:gap-3 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Continue Shopping
              </Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Wishlist;
