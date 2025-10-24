import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify';
import { addItemsToCart, removeErrors, removeItemFromCart, removeMessage } from '../features/cart/cartSlice';

const CartItems = ({ item }) => {

  const [quantity, setQuantity] = useState(item.quantity);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const dispatch = useDispatch();

  const { cartItems, loading, error, message, success } = useSelector((state) => state.cart);

  const handleUpdate = () => {
    if (loading) return;
    if (quantity != item.quantity) {
      dispatch(addItemsToCart({ id: item.product_id, quantity: quantity }))
    }
  }



  //decrease product quantity
  const decreaseQuantity = () => {
    if (quantity <= 1) {
      toast.error("Quantitiy cannot be less than 1 ", { autoClose: 1000, toastId: "quantity-decrease" });
      dispatch(removeErrors());
      return;
    }
    setQuantity((prev) => prev - 1);
  }
  //increase product quantity
  const increaseQuantity = () => {
    if (item.stock <= quantity) {
      toast.error("cannot exceed available stock", { autoClose: 1000, toastId: "quantity-increase" });
      dispatch(removeErrors());
      return;
    }
    setQuantity((prev) => prev + 1)
  }
  //handle remove item from cart - show modal first
  const handleRemoveItem = () => {
    setShowRemoveModal(true);
  }

  // Save to wishlist and remove from cart
  const handleSaveToWishlist = () => {
    if (loading) return;

    // Add to wishlist
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const productData = {
      _id: item.product_id,
      name: item.name,
      price: item.price,
      image: [{ url: item.image }],
      stock: item.stock,
      numofReviews: item.numofReviews || 0
    };

    // Check if already in wishlist
    const isInWishlist = wishlist.some(w => w._id === item.product_id);
    if (!isInWishlist) {
      wishlist.push(productData);
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      window.dispatchEvent(new Event('wishlistUpdated'));
    }

    // Remove from cart
    dispatch(removeItemFromCart(item.product_id));
    toast.success("Item saved to wishlist!", { position: "top-center", autoClose: 1500 });
    setShowRemoveModal(false);
  }

  // Just remove from cart
  const handleRemoveOnly = () => {
    if (loading) return;
    dispatch(removeItemFromCart(item.product_id));
    toast.info("Item removed from cart", { position: "top-center", autoClose: 1000 });
    setShowRemoveModal(false);
  }

  //success message 
  useEffect(() => {
    if (success) {
      toast.success(message, { position: "top-center", autoClose: 1000, toastId: "Update" });
      dispatch(removeMessage());

    }
  }, [dispatch, success, message])

  return (
    <>
      {/* ---  Cart Item --- */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center hover:bg-gray-100 -mx-4 sm:-mx-8 px-4 sm:px-6 py-5 border-b">

        {/* Product Details */}
        <div className="flex w-full lg:w-2/5 mb-4 lg:mb-0">
          <div className="w-20 sm:w-24">
            <img className="h-24" src={item.image} alt={item.name} />
          </div>
          <div className="flex flex-col justify-between ml-4 flex-grow">
            <span className="font-bold text-sm">{item.name}</span>
            <span className="  text-black  text-xs">Quantity: {item.quantity}</span>
            <span className="text-black text-xs">Price: ₹{item.price.toFixed(2)}</span>
          </div>
        </div>
        <div className="w-full lg:w-3/5 flex flex-col lg:flex-row lg:items-center">

          <div className="flex lg:hidden text-xs uppercase text-gray-500 mb-2">
            <h3 className="font-semibold w-1/3 text-center">Quantity</h3>
            <h3 className="font-semibold w-1/3 text-center">Item Total</h3>
            <h3 className="font-semibold w-1/3 text-center">Actions</h3>
          </div>

          <div className="w-full flex items-center justify-between">
            {/* Quantity */}
            <div className="flex justify-center w-1/3 lg:w-1/3">
              <button className="border rounded-md px-2 py-1 text-lg" onClick={decreaseQuantity}>-</button>
              <input className="mx-2 border text-center w-12" type="text" value={quantity} readOnly />
              <button className="border rounded-md px-2 py-1 text-lg" onClick={increaseQuantity}>+</button>
            </div>

            {/* Item Total */}
            <span className="text-center w-1/3 lg:w-1/3 font-semibold text-sm">₹{(item.price * item.quantity).toFixed(2)}</span>

            {/* Actions */}
            <div className="flex flex-col items-center space-y-2 w-1/3 lg:w-1/3">
              <button className="font-semibold   disabled:cursor-not-allowed bg-gray-600 hover:bg-gray-700 text-white text-xs uppercase w-20 py-2 rounded"
                disabled={loading || quantity === item.quantity} onClick={handleUpdate}>
                Update
              </button>
              <button className="font-semibold bg-red-500 hover:bg-red-600
               text-white text-xs uppercase w-20 py-2 rounded"
                onClick={handleRemoveItem}>
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* --- End Cart Item --- */}

      {/* Remove Confirmation Modal */}
      {showRemoveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
            {/* Modal Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Remove from Cart?</h3>
                <p className="text-sm text-gray-600">What would you like to do with this item?</p>
              </div>
              <button
                onClick={() => setShowRemoveModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Product Preview */}
            <div className="bg-gray-50 rounded-lg p-3 mb-5 flex items-center gap-3">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md border border-gray-200" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 line-clamp-2">{item.name}</p>
                <p className="text-sm text-gray-600 mt-1">₹{item.price} × {item.quantity}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                onClick={handleSaveToWishlist}
                disabled={loading}
                className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Save to Wishlist
              </button>

              <button
                onClick={handleRemoveOnly}
                disabled={loading}
                className="w-full bg-white border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Remove Only
              </button>

              <button
                onClick={() => setShowRemoveModal(false)}
                className="w-full text-gray-600 hover:text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default CartItems
