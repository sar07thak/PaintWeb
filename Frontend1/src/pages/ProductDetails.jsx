import React, { useEffect, useState } from 'react';
import PageTitle from '../components/PageTitle';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../components/loader';
import { createReview, getProductDetails, removeErrors, removeSuccess } from '../features/products/productSlice';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addItemsToCart, removeMessage } from '../features/cart/cartSlice';

const ProductDetails = () => {
    // --- All your existing hooks and state management ---
    const { product, error, loading, reviewSuccess, reviewLoading } = useSelector((state) => state.product);
    const { loading: cartLoading, error: cartError, success, message } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const [quantity, setQuantity] = useState(1);
    const { id } = useParams();
    const [comment, setComment] = useState("");
    const [selectedImage, setSelectedImage] = useState("");
    const [isInWishlist, setIsInWishlist] = useState(false);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const navigate = useNavigate();

    // --- All your existing useEffects and helper functions ---
    useEffect(() => {
        if (id) {
            dispatch(getProductDetails(id));
        }
    }, [dispatch, id]);

    // Get unique colors from variants
    const getUniqueColors = () => {
        if (!product?.variants || product.variants.length === 0) return [];

        const uniqueColors = [];
        const seenHex = new Set();

        product.variants.forEach(variant => {
            if (variant.color && variant.color.hex && !seenHex.has(variant.color.hex)) {
                seenHex.add(variant.color.hex);
                uniqueColors.push(variant.color);
            }
        });

        return uniqueColors;
    };

    // Get available sizes for the selected color
    const getAvailableSizesForColor = (color) => {
        if (!color || !product?.variants) return [];

        return product.variants
            .filter(v => v.color && v.color.hex === color.hex)
            .map(v => ({ size: v.size, variant: v }));
    };

    useEffect(() => {
        if (product?.image?.length > 0) {
            setSelectedImage(product.image[0].url);
        }

        // Auto-select first color if product has colors in variants
        const uniqueColors = getUniqueColors();
        if (uniqueColors.length > 0) {
            setSelectedColor(uniqueColors[0]);
            // Auto-select first available size for that color
            const sizesForColor = getAvailableSizesForColor(uniqueColors[0]);
            if (sizesForColor.length > 0) {
                const firstAvailable = sizesForColor.find(s => s.variant.isAvailable && s.variant.stock > 0);
                setSelectedVariant(firstAvailable ? firstAvailable.variant : sizesForColor[0].variant);
            }
        } else {
            // No colors, just select first variant
            if (product?.variants && product.variants.length > 0) {
                const firstAvailable = product.variants.find(v => v.isAvailable && v.stock > 0);
                setSelectedVariant(firstAvailable || product.variants[0]);
            } else {
                setSelectedVariant(null);
            }
            setSelectedColor(null);
        }
    }, [product]);

    // Handle color selection
    const handleColorSelect = (color) => {
        setSelectedColor(color);
        // Auto-select first available size for the new color
        const sizesForColor = getAvailableSizesForColor(color);
        if (sizesForColor.length > 0) {
            const firstAvailable = sizesForColor.find(s => s.variant.isAvailable && s.variant.stock > 0);
            setSelectedVariant(firstAvailable ? firstAvailable.variant : sizesForColor[0].variant);
        }
        setQuantity(1); // Reset quantity when changing color
    };

    // Check if product is in wishlist
    useEffect(() => {
        if (product?._id) {
            const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
            setIsInWishlist(wishlist.some(item => item._id === product._id));
        }
    }, [product]);

    // Listen for wishlist updates
    useEffect(() => {
        const handleWishlistUpdate = () => {
            if (product?._id) {
                const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
                setIsInWishlist(wishlist.some(item => item._id === product._id));
            }
        };

        window.addEventListener('wishlistUpdated', handleWishlistUpdate);
        return () => window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
    }, [product]);

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(removeErrors());
        }
        if (cartError) {
            toast.error(cartError);
            dispatch(removeErrors());
        }
        if (success) {
            toast.success(message, { autoClose: 1000 });
            dispatch(removeMessage());
        }
        if (reviewSuccess) {
            toast.success("Review Submitted Successfully");
            setComment("");
            dispatch(removeSuccess());
            dispatch(getProductDetails(id));
        }
    }, [dispatch, error, cartError, success, message, reviewSuccess, id]);

    // Get current price based on variant selection
    const getCurrentPrice = () => {
        if (selectedVariant) return selectedVariant.price;
        return product?.price;
    };

    // Get current stock based on variant selection
    const getCurrentStock = () => {
        if (selectedVariant) return selectedVariant.stock;
        return product?.stock || 0;
    };

    // Get current MRP based on variant selection
    const getCurrentMrp = () => {
        if (selectedVariant && selectedVariant.mrp && selectedVariant.mrp > selectedVariant.price) {
            return selectedVariant.mrp;
        }
        return null;
    };

    // Get current discount based on variant selection
    const getCurrentDiscount = () => {
        if (selectedVariant && selectedVariant.discount && selectedVariant.discount > 0) {
            return selectedVariant.discount;
        }
        return 0;
    };

    // Handle variant selection
    const handleVariantSelect = (variant) => {
        setSelectedVariant(variant);
        setQuantity(1); // Reset quantity when changing variants
    };

    const handleAddToCart = () => {
        const cartData = selectedVariant
            ? { id, quantity, variantId: selectedVariant._id, size: selectedVariant.size }
            : { id, quantity };
        dispatch(addItemsToCart(cartData));
    };

    const decreaseQuantity = () => quantity > 1 && setQuantity(quantity - 1);
    const increaseQuantity = () => getCurrentStock() > quantity && setQuantity(quantity + 1);

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        dispatch(createReview({ productId: id, comment }));
    };

    const handleToggleWishlist = () => {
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

    if (loading) {
        return <Loader />;
    }

    return (
        <>
            <PageTitle title={`${product?.name || 'Product'} Details`} />
            <Navbar />
            
            <div className="bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
                {/* Main product container */}
                <div className="max-w-7xl mx-auto">
                    {/* Back Button */}
                    <button
                        onClick={() => navigate(-1)}
                        className="mb-4 inline-flex items-center gap-2 text-gray-700 hover:text-blue-600 font-medium transition-colors group"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                        </svg>
                        Back
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

                        {/* Left Side: Image Gallery */}
                        <div className="lg:sticky top-20 self-start">
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                                <img
                                    src={selectedImage}
                                    alt={product?.name}
                                    className="w-full h-auto max-h-[400px] object-contain rounded-lg mb-3"
                                />
                                <div className="flex items-center justify-center gap-2 flex-wrap">
                                    {product?.image?.map((img) => (
                                        <img
                                            key={img.public_id}
                                            src={img.url}
                                            alt="Thumbnail"
                                            onClick={() => setSelectedImage(img.url)}
                                            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover cursor-pointer border-2 transition-all hover:scale-105 ${
                                                selectedImage === img.url ? 'border-blue-600 ring-2 ring-blue-200' : 'border-gray-200'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Product Information */}
                        <div className="space-y-4">
                            {/* Product Details Card */}
                            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                                <h1 className="text-xl md:text-2xl font-bold text-gray-900">{product?.name}</h1>
                                {product?.brand && (
                                    <p className="text-sm text-gray-500 mt-1">Brand: {product.brand}</p>
                                )}
                                <p className="text-gray-600 mt-2 text-sm leading-relaxed">{product?.description}</p>

                                {/* Color Selection */}
                                {getUniqueColors().length > 0 && (
                                    <div className="mt-4">
                                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Available Colors:</h3>
                                        <div className="flex flex-wrap gap-3">
                                            {getUniqueColors().map((color, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => handleColorSelect(color)}
                                                    className={`relative group transition-all ${
                                                        selectedColor?.hex === color.hex
                                                            ? 'ring-2 ring-blue-600 ring-offset-2'
                                                            : 'hover:scale-105'
                                                    }`}
                                                    title={color.name}
                                                >
                                                    <div className="flex flex-col items-center">
                                                        <div
                                                            className="w-12 h-12 rounded-full border-2 border-gray-300 shadow-sm"
                                                            style={{ backgroundColor: color.hex }}
                                                        ></div>
                                                        <span className="text-xs mt-1 text-gray-700 font-medium max-w-[60px] truncate">
                                                            {color.name}
                                                        </span>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                        {selectedColor && (
                                            <div className="mt-2 p-2 bg-blue-50 rounded-lg inline-block">
                                                <span className="text-xs text-gray-600">Selected Color: </span>
                                                <span className="text-xs font-semibold text-blue-700">{selectedColor.name}</span>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Size/Variant Selection */}
                                {(() => {
                                    // If a color is selected, show only sizes for that color
                                    const variantsToShow = selectedColor
                                        ? getAvailableSizesForColor(selectedColor)
                                        : product?.variants && product.variants.length > 0
                                            ? product.variants.map(v => ({ size: v.size, variant: v }))
                                            : [];

                                    return variantsToShow.length > 0 && (
                                        <div className="mt-4">
                                            <h3 className="text-sm font-semibold text-gray-700 mb-2">
                                                {selectedColor ? `Sizes for ${selectedColor.name}:` : 'Select Size:'}
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {variantsToShow.map(({ size, variant }) => (
                                                    <button
                                                        key={variant._id}
                                                        onClick={() => handleVariantSelect(variant)}
                                                        disabled={!variant.isAvailable || variant.stock === 0}
                                                        className={`px-4 py-2 rounded-lg border-2 transition-all font-medium text-sm ${
                                                            selectedVariant?._id === variant._id
                                                                ? 'border-blue-600 bg-blue-50 text-blue-700'
                                                                : variant.isAvailable && variant.stock > 0
                                                                ? 'border-gray-300 hover:border-blue-400 text-gray-700'
                                                                : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                                                        }`}
                                                    >
                                                        <div className="flex flex-col items-center">
                                                            <span>{size}</span>
                                                            <div className="flex items-center gap-1 mt-0.5">
                                                                <span className="text-xs">₹{variant.price}</span>
                                                                {variant.mrp && variant.mrp > variant.price && (
                                                                    <span className="text-[10px] text-gray-400 line-through">₹{variant.mrp}</span>
                                                                )}
                                                            </div>
                                                            {variant.discount > 0 && (
                                                                <span className="text-[10px] text-green-600 font-semibold">
                                                                    {variant.discount}% OFF
                                                                </span>
                                                            )}
                                                            {variant.stock > 0 && variant.stock <= 5 && (
                                                                <span className="text-[10px] text-orange-600 mt-0.5">
                                                                    Only {variant.stock} left
                                                                </span>
                                                            )}
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })()}

                                <div className="mt-4">
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <p className="text-3xl font-bold text-gray-900">₹{getCurrentPrice()}</p>
                                        {getCurrentMrp() && (
                                            <span className="text-lg text-gray-400 line-through">₹{getCurrentMrp()}</span>
                                        )}
                                        {getCurrentDiscount() > 0 && (
                                            <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                                                {getCurrentDiscount()}% OFF
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-sm text-gray-500">({product?.numOfReviews || 0} Reviews)</span>
                                    {getCurrentMrp() && (
                                        <p className="text-sm text-green-600 mt-1">
                                            You save ₹{(getCurrentMrp() - getCurrentPrice()).toFixed(0)}
                                        </p>
                                    )}
                                </div>

                                <div className="mt-3 flex items-center justify-between">
                                    <div>
                                        {getCurrentStock() > 0 ? (
                                            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                In Stock ({getCurrentStock()} available)
                                            </div>
                                        ) : (
                                            <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-3 py-1.5 rounded-full text-sm font-medium">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                </svg>
                                                Out of Stock
                                            </div>
                                        )}
                                    </div>

                                    {/* Wishlist Button for Out of Stock */}
                                    {getCurrentStock() === 0 && (
                                        <button
                                            onClick={handleToggleWishlist}
                                            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow-md flex items-center gap-1.5 ${
                                                isInWishlist
                                                    ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600'
                                                    : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500'
                                            }`}
                                            title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill={isInWishlist ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                            <span className="hidden sm:inline">{isInWishlist ? 'Saved' : 'Save'}</span>
                                        </button>
                                    )}
                                </div>

                                {getCurrentStock() > 0 && (
                                    <div className="mt-5 space-y-3">
                                        <div className="flex items-center gap-3">
                                            <span className="font-medium text-sm text-gray-700">Quantity:</span>
                                            <div className="flex items-center gap-2">
                                                <button onClick={decreaseQuantity} className="w-8 h-8 rounded-lg border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center font-medium">-</button>
                                                <input type="text" value={quantity} readOnly className="w-14 h-8 text-center border-2 border-gray-300 rounded-lg font-medium" />
                                                <button onClick={increaseQuantity} className="w-8 h-8 rounded-lg border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center font-medium">+</button>
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={handleAddToCart}
                                                disabled={cartLoading}
                                                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                                </svg>
                                                {cartLoading ? "Adding..." : "Add To Cart"}
                                            </button>
                                            <button
                                                onClick={handleToggleWishlist}
                                                className={`px-4 py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${
                                                    isInWishlist
                                                        ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600'
                                                        : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500'
                                                }`}
                                                title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={isInWishlist ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                </svg>
                                                <span className="hidden sm:inline">{isInWishlist ? 'Wishlisted' : 'Wishlist'}</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Write Review Card */}
                            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                                <h3 className="text-base font-bold text-gray-900 mb-3">Write a Review</h3>
                                <form onSubmit={handleReviewSubmit} className="space-y-3">
                                    <textarea
                                        placeholder="Share your experience with this product..."
                                        className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                        rows="3"
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        required
                                    ></textarea>
                                    <button
                                        type="submit"
                                        disabled={reviewLoading}
                                        className="bg-gray-800 text-white py-2 px-5 rounded-lg hover:bg-gray-900 transition-colors text-sm font-medium disabled:opacity-50"
                                    >
                                        {reviewLoading ? "Submitting..." : "Submit Review"}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Customer Reviews Section */}
                    <div className="mt-8 bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Customer Reviews</h3>
                        {product?.reviews && product.reviews.length > 0 ? (
                            <div className="space-y-4">
                                {product.reviews.map((review) => (
                                    <div key={review._id} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                                        <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                                        <p className="text-gray-600 mt-1 text-sm">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm">No reviews yet. Be the first to review this product!</p>
                        )}
                    </div>
                </div>
            </div>
            
            <Footer />
        </>
    );
};

export default ProductDetails;