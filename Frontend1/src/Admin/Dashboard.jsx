import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PageTitle from "../components/PageTitle";
import { FaBox, FaShoppingCart, FaStar, FaRupeeSign, FaExclamationCircle, FaCheckCircle, FaShoppingBag, FaMoneyBillWave, FaBars, FaTimes } from "react-icons/fa";
import { AiOutlineShoppingCart, AiFillShopping, AiFillStar, AiOutlineBarChart, AiFillWarning, AiFillCheckCircle } from "react-icons/ai";
import { GiShoppingCart, GiConfirmed, GiCancel } from "react-icons/gi";
import { FiPackage, FiShoppingBag, FiDollarSign, FiCheckCircle, FiAlertTriangle, FiBarChart2, FiShoppingCart } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminProducts, fetchOrders } from "../features/admin/adminSlice";

const Dashboard = () => {
    const { products, orders, totalAmount } = useSelector((state) => state.admin);
    const dispatch = useDispatch();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        dispatch(fetchAdminProducts());
        dispatch(fetchOrders());
    }, [dispatch]);
    
    const totalproduct = products.length;
    const totalorders = orders.length;
    const outOfStock = products.filter((product) => product.stock === 0).length;
    const inStock = products.filter((product) => product.stock > 0).length;
    const totalReviews = products.reduce((acc, product) => acc + (product.numofReviews || 0), 0);

    // Format price to 1 decimal place
    const formatPrice = (price) => {
        return Number(price || 0).toFixed(1);
    };

    // Format large numbers with commas
    const formatNumber = (num) => {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    // Function to check if the current path matches a specific route
    const isActive = (path) => location.pathname === path;

    return (
        <>
            <Navbar />
            <PageTitle title="Admin Dashboard" />

            <div className="flex min-h-screen bg-gray-50">
                {/* Mobile Sidebar Toggle */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden fixed bottom-4 right-4 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                    {sidebarOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
                </button>

                {/* Sidebar Overlay for Mobile */}
                {sidebarOpen && (
                    <div
                        className="lg:hidden fixed inset-0 bg-black/50 z-30"
                        onClick={() => setSidebarOpen(false)}
                    ></div>
                )}

                {/* Sidebar */}
                <div className={`
                    fixed lg:static inset-y-0 left-0 z-40
                    w-64 bg-gradient-to-b from-gray-800 to-gray-900 text-white
                    flex-shrink-0 shadow-xl transform transition-transform duration-300
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                `}>
                    <div className="p-4 sm:p-5 text-base sm:text-lg font-bold border-b border-gray-700 bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-between">
                        <span>Admin Panel</span>
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="lg:hidden text-white hover:bg-white/10 p-1 rounded"
                        >
                            <FaTimes />
                        </button>
                    </div>
                    <nav className="p-3 sm:p-4 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
                        <div className="mb-4">
                            <p className="text-gray-400 text-xs uppercase font-semibold px-3 mb-2">Products</p>
                            <ul className="space-y-1">
                                <li>
                                    <Link
                                        to="/admin/getallproduct"
                                        onClick={() => setSidebarOpen(false)}
                                        className={`block py-2 px-3 rounded-lg transition text-sm ${isActive('/admin/getallproduct') ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        All Products
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/admin/createproduct"
                                        onClick={() => setSidebarOpen(false)}
                                        className={`block py-2 px-3 rounded-lg transition text-sm ${isActive('/admin/createproduct') ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        Create Product
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="mb-4">
                            <p className="text-gray-400 text-xs uppercase font-semibold px-3 mb-2">Users</p>
                            <ul className="space-y-1">
                                <li>
                                    <Link
                                        to="/admin/getallusers"
                                        onClick={() => setSidebarOpen(false)}
                                        className={`block py-2 px-3 rounded-lg transition text-sm ${isActive('/admin/getallusers') ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        All Users
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="mb-4">
                            <p className="text-gray-400 text-xs uppercase font-semibold px-3 mb-2">Orders</p>
                            <ul className="space-y-1">
                                <li>
                                    <Link
                                        to="/admin/orders"
                                        onClick={() => setSidebarOpen(false)}
                                        className={`block py-2 px-3 rounded-lg transition text-sm ${isActive('/admin/orders') ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        All Orders
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <p className="text-gray-400 text-xs uppercase font-semibold px-3 mb-2">Reviews</p>
                            <ul className="space-y-1">
                                <li>
                                    <Link
                                        to="/admin/review"
                                        onClick={() => setSidebarOpen(false)}
                                        className={`block py-2 px-3 rounded-lg transition text-sm ${isActive('/admin/review') ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        All Reviews
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </nav>
                </div>

                <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full lg:w-auto">
                    <div className="mb-6 sm:mb-8">
                        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                        <p className="text-sm text-gray-600 mt-1">Welcome to your admin dashboard</p>
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {/* Total Products */}
                        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Products</p>
                                    <h3 className="text-4xl font-bold text-gray-900 mt-2">{formatNumber(totalproduct)}</h3>
                                    <p className="text-xs text-gray-400 mt-1">All inventory items</p>
                                </div>
                                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-2xl shadow-lg">
                                    <FaBox className="text-3xl text-white" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                <Link to="/admin/getallproduct" className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center group">
                                    View all products
                                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Orders */}
                        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Orders</p>
                                    <h3 className="text-4xl font-bold text-gray-900 mt-2">{formatNumber(totalorders)}</h3>
                                    <p className="text-xs text-gray-400 mt-1">All time orders</p>
                                </div>
                                <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-2xl shadow-lg">
                                    <FiShoppingCart className="text-3xl text-white" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                <Link to="/admin/orders" className="text-sm font-semibold text-green-600 hover:text-green-700 inline-flex items-center group">
                                    View all orders
                                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Revenue */}
                        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Revenue</p>
                                    <h3 className="text-4xl font-bold text-gray-900 mt-2">₹{formatPrice(totalAmount)}</h3>
                                    <p className="text-xs text-gray-400 mt-1">All time earnings</p>
                                </div>
                                <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-2xl shadow-lg">
                                    <FaMoneyBillWave className="text-3xl text-white" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                <Link to="/admin/orders" className="text-sm font-semibold text-purple-600 hover:text-purple-700 inline-flex items-center group">
                                    View revenue details
                                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Reviews */}
                        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Reviews</p>
                                    <h3 className="text-4xl font-bold text-gray-900 mt-2">{formatNumber(totalReviews)}</h3>
                                    <p className="text-xs text-gray-400 mt-1">Customer feedback</p>
                                </div>
                                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-4 rounded-2xl shadow-lg">
                                    <FaStar className="text-3xl text-white" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                <Link to="/admin/review" className="text-sm font-semibold text-yellow-600 hover:text-yellow-700 inline-flex items-center group">
                                    Manage reviews
                                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Out of Stock */}
                        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Out of Stock</p>
                                    <h3 className="text-4xl font-bold text-gray-900 mt-2">{formatNumber(outOfStock)}</h3>
                                    <p className="text-xs text-gray-400 mt-1">Items need restock</p>
                                </div>
                                <div className="bg-gradient-to-br from-red-500 to-red-600 p-4 rounded-2xl shadow-lg">
                                    <FaExclamationCircle className="text-3xl text-white" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                <Link to="/admin/getallproduct" className="text-sm font-semibold text-red-600 hover:text-red-700 inline-flex items-center group">
                                    Manage inventory
                                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* In Stock */}
                        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">In Stock</p>
                                    <h3 className="text-4xl font-bold text-gray-900 mt-2">{formatNumber(inStock)}</h3>
                                    <p className="text-xs text-gray-400 mt-1">Available products</p>
                                </div>
                                <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-4 rounded-2xl shadow-lg">
                                    <FaCheckCircle className="text-3xl text-white" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                <Link to="/admin/getallproduct" className="text-sm font-semibold text-teal-600 hover:text-teal-700 inline-flex items-center group">
                                    View stock items
                                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
};

export default Dashboard;
