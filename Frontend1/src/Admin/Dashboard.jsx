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
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                        {/* Total Products */}
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs sm:text-sm opacity-80">Total Products</p>
                                    <h3 className="text-2xl sm:text-3xl font-bold mt-1">{totalproduct}</h3>
                                </div>
                                <div className="bg-white p-3 sm:p-4 rounded-full flex items-center justify-center shadow-lg">
                                    <FaBox className="text-2xl sm:text-3xl text-blue-600" />
                                </div>
                            </div>
                            <div className="mt-3 sm:mt-4">
                                <Link to="/admin/getallproduct" className="text-xs sm:text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View details <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Orders */}
                        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs sm:text-sm opacity-80">Total Orders</p>
                                    <h3 className="text-2xl sm:text-3xl font-bold mt-1">{totalorders}</h3>
                                </div>
                                <div className="bg-white p-3 sm:p-4 rounded-full flex items-center justify-center shadow-lg">
                                    <FiShoppingCart className="text-2xl sm:text-3xl text-green-600" />
                                </div>
                            </div>
                            <div className="mt-3 sm:mt-4">
                                <Link to="/admin/orders" className="text-xs sm:text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View details <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Reviews */}
                        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs sm:text-sm opacity-80">Total Reviews</p>
                                    <h3 className="text-2xl sm:text-3xl font-bold mt-1">{totalReviews}</h3>
                                </div>
                                <div className="bg-white p-3 sm:p-4 rounded-full flex items-center justify-center shadow-lg">
                                    <FaStar className="text-2xl sm:text-3xl text-yellow-600" />
                                </div>
                            </div>
                            <div className="mt-3 sm:mt-4">
                                <Link to="/admin/review" className="text-xs sm:text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View details <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Revenue */}
                        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs sm:text-sm opacity-80">Total Revenue</p>
                                    <h3 className="text-2xl sm:text-3xl font-bold mt-1">₹{totalAmount}</h3>
                                </div>
                                <div className="bg-white p-3 sm:p-4 rounded-full flex items-center justify-center shadow-lg">
                                    <FaMoneyBillWave className="text-2xl sm:text-3xl text-purple-600" />
                                </div>
                            </div>
                            <div className="mt-3 sm:mt-4">
                                <Link to="/admin/orders" className="text-xs sm:text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View details <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Out of Stock */}
                        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs sm:text-sm opacity-80">Out of Stock</p>
                                    <h3 className="text-2xl sm:text-3xl font-bold mt-1">{outOfStock}</h3>
                                </div>
                                <div className="bg-white p-3 sm:p-4 rounded-full flex items-center justify-center shadow-lg">
                                    <FaExclamationCircle className="text-2xl sm:text-3xl text-red-600" />
                                </div>
                            </div>
                            <div className="mt-3 sm:mt-4">
                                <Link to="/admin/getallproduct" className="text-xs sm:text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    Manage inventory <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* In Stock */}
                        <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs sm:text-sm opacity-80">In Stock</p>
                                    <h3 className="text-2xl sm:text-3xl font-bold mt-1">{inStock}</h3>
                                </div>
                                <div className="bg-white p-3 sm:p-4 rounded-full flex items-center justify-center shadow-lg">
                                    <FaCheckCircle className="text-2xl sm:text-3xl text-teal-600" />
                                </div>
                            </div>
                            <div className="mt-3 sm:mt-4">
                                <Link to="/admin/getallproduct" className="text-xs sm:text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View products <span className="ml-1">→</span>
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
