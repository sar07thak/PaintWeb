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
import theme from '../styles/theme';

const Cart = () => {

    const { cartItems } = useSelector((state) => state.cart);
    const { isAuthenticated,loading } = useSelector((state) => state.user);
    const navigate=useNavigate();

    //cart total
    const subTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subTotal * 0.10;
    const shipping = subTotal > 500 ? 0 : 50;
    const total = subTotal + tax + shipping;

    // Group cart items by category
    const groupedByCategory = cartItems.reduce((acc, item) => {
        const category = item.category || 'Uncategorized';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(item);
        return acc;
    }, {});

    // Get unique categories with their counts
    const categoryStats = Object.entries(groupedByCategory).map(([category, items]) => ({
        category,
        count: items.length,
        total: items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    }));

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
                        <div className={`${theme.layout.page} py-8`}>
                            <div className={theme.layout.container}>

                                {/* Page Header */}
                                <div className={theme.components.pageHeader}>
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="p-3 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl">
                                            <ShoppingCart className="w-7 h-7 text-white" />
                                        </div>
                                        <div>
                                            <h1 className={theme.typography.heading.h2 + " text-gray-900"}>Shopping Cart</h1>
                                            <p className="text-gray-600 text-sm mt-1">
                                                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Category Summary */}
                                {categoryStats.length > 0 && (
                                    <div className="mb-6">
                                        <h3 className="text-sm font-semibold text-gray-700 mb-3">Items by Category</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {categoryStats.map(({ category, count, total }) => (
                                                <div
                                                    key={category}
                                                    className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg px-4 py-2 flex items-center gap-2"
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-semibold text-gray-800">{category}</span>
                                                        <span className="bg-indigo-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                                            {count}
                                                        </span>
                                                    </div>
                                                    <span className="text-xs text-gray-600">•</span>
                                                    <span className="text-sm font-medium text-indigo-600">₹{formatPrice(total)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="flex flex-col lg:flex-row gap-8">

                                    {/* Left Column - Cart Items */}
                                    <div className="w-full lg:w-2/3">
                                        <div className={`${theme.components.card.elevated} overflow-hidden`}>

                                            {/* Cart Items Header */}
                                            <div className={`${theme.gradients.primary} px-6 py-4`}>
                                                <div className="hidden lg:flex text-white text-sm font-bold">
                                                    <div className="w-2/5">Product Details</div>
                                                    <div className="w-1/5 text-center">Quantity</div>
                                                    <div className="w-1/5 text-center">Item Total</div>
                                                    <div className="w-1/5 text-center">Remove</div>
                                                </div>
                                                <div className="lg:hidden text-white font-bold flex items-center gap-2">
                                                    <ShoppingCart fontSize="small" />
                                                    Cart Items
                                                </div>
                                            </div>

                                            {/* Cart Items */}
                                            <div className="divide-y divide-gray-200">
                                                {cartItems.map((item, index) => {
                                                    // Create unique key combining product_id and variantId
                                                    const uniqueKey = item.variantId
                                                        ? `${item.product_id}-${item.variantId}`
                                                        : item.product_id || index;
                                                    return <CartItems key={uniqueKey} item={item} />;
                                                })}
                                            </div>

                                        </div>
                                    </div>

                                    {/* Right Column - Price Summary */}
                                    <div className="w-full lg:w-1/3">
                                        <div className={`${theme.components.card.elevated} overflow-hidden sticky top-4`}>

                                            {/* Summary Header */}
                                            <div className={`${theme.gradients.primary} px-6 py-4`}>
                                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                                    <Receipt className="w-6 h-6" />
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
                                                    className={`w-full ${theme.components.button.primary} py-4 flex items-center justify-center gap-2 group text-base`}
                                                >
                                                    <Payment className="w-5 h-5" />
                                                    Proceed to Checkout
                                                    <ArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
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