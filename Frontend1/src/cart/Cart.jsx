import React from 'react';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import CartItems from './CartItem';
import CartEmpty from "./CartEmpty";
import {
  ShoppingCart,
  LocalShipping,
  Payment,
  Receipt,
  ArrowForward,
  LocalOffer
} from '@mui/icons-material';

const Cart = () => {

    const { cartItems } = useSelector((state) => state.cart);
    const { isAuthenticated,loading } = useSelector((state) => state.user);
    const navigate=useNavigate();
    //cart total
    const subTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subTotal * 0.10;
    const shipping = subTotal > 500 ? 0 : 50;
    const total = subTotal + tax + shipping;

    // Format number to 1 decimal place
    const formatPrice = (price) => {
        return Number(price).toFixed(1);
    };

    const handlecheckout = () => {
        if (!isAuthenticated) {
          navigate("/login");
          toast.error("Login to continue",{autoClose:1000,toastId:"cart-checkout"})
        }
        else{
            navigate("/shipping");
        }
    }
   


    return (
        <>
            <PageTitle title="Your Cart" />
            <Navbar />
            {
                cartItems.length === 0 ? <CartEmpty /> : (
                    <>
                        {/* Main Content */}
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
                            <div className="max-w-7xl mx-auto">

                                {/* Page Header */}
                                <div className="mb-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <ShoppingCart className="w-8 h-8 text-indigo-600" />
                                        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                                    </div>
                                    <p className="text-gray-600">
                                        {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
                                    </p>
                                </div>

                                <div className="flex flex-col lg:flex-row gap-6">

                                    {/* Left Column - Cart Items */}
                                    <div className="w-full lg:w-2/3">
                                        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">

                                            {/* Cart Items Header */}
                                            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4">
                                                <div className="hidden lg:flex text-white text-sm font-semibold">
                                                    <div className="w-2/5">Product Details</div>
                                                    <div className="w-1/5 text-center">Quantity</div>
                                                    <div className="w-1/5 text-center">Item Total</div>
                                                    <div className="w-1/5 text-center">Remove</div>
                                                </div>
                                                <div className="lg:hidden text-white text-sm font-semibold">
                                                    Cart Items
                                                </div>
                                            </div>

                                            {/* Cart Items */}
                                            <div className="divide-y divide-gray-200">
                                                {cartItems.map((item, index) => (
                                                    <CartItems key={item.product_id || index} item={item} />
                                                ))}
                                            </div>

                                        </div>
                                    </div>

                                    {/* Right Column - Price Summary */}
                                    <div className="w-full lg:w-1/3">
                                        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 sticky top-4">

                                            {/* Summary Header */}
                                            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4">
                                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                                    <Receipt className="w-5 h-5" />
                                                    Order Summary
                                                </h2>
                                            </div>

                                            <div className="p-6">

                                                {/* Price Breakdown */}
                                                <div className="space-y-3 mb-6">
                                                    <div className="flex justify-between items-center text-sm">
                                                        <span className="text-gray-600 flex items-center gap-2">
                                                            <LocalOffer className="w-4 h-4 text-gray-400" />
                                                            Subtotal
                                                        </span>
                                                        <span className="font-semibold text-gray-900">₹{formatPrice(subTotal)}</span>
                                                    </div>

                                                    <div className="flex justify-between items-center text-sm">
                                                        <span className="text-gray-600 flex items-center gap-2">
                                                            <Receipt className="w-4 h-4 text-gray-400" />
                                                            Tax (10%)
                                                        </span>
                                                        <span className="font-semibold text-gray-900">₹{formatPrice(tax)}</span>
                                                    </div>

                                                    <div className="flex justify-between items-center text-sm">
                                                        <span className="text-gray-600 flex items-center gap-2">
                                                            <LocalShipping className="w-4 h-4 text-gray-400" />
                                                            Shipping
                                                        </span>
                                                        <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                                                            {shipping === 0 ? 'FREE' : `₹${formatPrice(shipping)}`}
                                                        </span>
                                                    </div>

                                                    {subTotal < 500 && (
                                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-2">
                                                            <p className="text-xs text-blue-800">
                                                                Add ₹{formatPrice(500 - subTotal)} more to get FREE shipping!
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Total */}
                                                <div className="border-t-2 border-gray-200 pt-4 mb-6">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-lg font-bold text-gray-900">Total Amount</span>
                                                        <span className="text-2xl font-bold text-indigo-600">₹{formatPrice(total)}</span>
                                                    </div>
                                                </div>

                                                {/* Checkout Button */}
                                                <button
                                                    onClick={handlecheckout}
                                                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold py-4 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                                                >
                                                    <Payment className="w-5 h-5" />
                                                    Proceed to Checkout
                                                    <ArrowForward className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </button>

                                                {/* Security Info */}
                                                <div className="mt-4 text-center">
                                                    <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                                                            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                        </svg>
                                                        Secure Checkout
                                                    </p>
                                                </div>

                                            </div>

                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </>
                )
            }
            <Footer />
        </>
    );
}

export default Cart;