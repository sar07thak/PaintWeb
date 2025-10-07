import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import PageTitle from "../components/PageTitle";
import { FaBox, FaShoppingCart, FaStar, FaRupeeSign, FaExclamationCircle, FaCheckCircle, FaShoppingBag, FaMoneyBillWave } from "react-icons/fa";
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
                {/* Sidebar */}
                <div className="w-64 bg-gradient-to-b from-gray-800 to-gray-900 text-white flex-shrink-0 min-h-screen shadow-lg">
                    <div className="p-5 text-xl font-bold border-b border-gray-700 bg-gradient-to-r from-indigo-700 to-purple-700">
                        Admin Dashboard
                    </div>
                    <nav className="p-4 space-y-1">
                        <div className="mb-6">
                            <p className="text-gray-400 text-xs uppercase font-semibold px-3">Products</p>
                            <ul className="mt-2 space-y-1">
                                <li>
                                    <Link 
                                        to="/admin/getallproduct" 
                                        className={`block py-2.5 px-3 rounded-lg transition ${isActive('/admin/getallproduct') ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        All Products
                                    </Link>
                                </li>
                                <li>
                                    <Link 
                                        to="/admin/createproduct" 
                                        className={`block py-2.5 px-3 rounded-lg transition ${isActive('/admin/createproduct') ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        Create Product
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="mb-6">
                            <p className="text-gray-400 text-xs uppercase font-semibold px-3">Users</p>
                            <ul className="mt-2 space-y-1">
                                <li>
                                    <Link 
                                        to="/admin/getallusers" 
                                        className={`block py-2.5 px-3 rounded-lg transition ${isActive('/admin/getallusers') ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        All Users
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="mb-6">
                            <p className="text-gray-400 text-xs uppercase font-semibold px-3">Orders</p>
                            <ul className="mt-2 space-y-1">
                                <li>
                                    <Link 
                                        to="/admin/orders" 
                                        className={`block py-2.5 px-3 rounded-lg transition ${isActive('/admin/orders') ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        All Orders
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        
                        <div>
                            <p className="text-gray-400 text-xs uppercase font-semibold px-3">Reviews</p>
                            <ul className="mt-2 space-y-1">
                                <li>
                                    <Link 
                                        to="/admin/review" 
                                        className={`block py-2.5 px-3 rounded-lg transition ${isActive('/admin/review') ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}
                                    >
                                        All Reviews
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </nav>
                </div>

                <main className="flex-1 p-6 md:p-8">
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                        <p className="text-gray-600">Welcome to your admin dashboard. Here's what's happening today.</p>
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {/* Total Products */}
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm opacity-80">Total Products</p>
                                    <h3 className="text-3xl font-bold mt-1">{totalproduct}</h3>
                                </div>
                                <div className="bg-white bg-opacity-20 p-3 rounded-full">
                                    <FaBox className="text-2xl" />
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link to="/admin/getallproduct" className="text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View details <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Orders */}
                        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm opacity-80">Total Orders</p>
                                    <h3 className="text-3xl font-bold mt-1">{totalorders}</h3>
                                </div>
                                <div className="bg-white bg-opacity-20 p-3 rounded-full">
                                    <FiShoppingCart className="text-2xl" />
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link to="/admin/orders" className="text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View details <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Reviews */}
                        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm opacity-80">Total Reviews</p>
                                    <h3 className="text-3xl font-bold mt-1">{totalReviews}</h3>
                                </div>
                                <div className="bg-white bg-opacity-20 p-3 rounded-full">
                                    <FaStar className="text-2xl" />
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link to="/admin/review" className="text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View details <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Total Revenue */}
                        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm opacity-80">Total Revenue</p>
                                    <h3 className="text-3xl font-bold mt-1">₹{totalAmount}/-</h3>
                                </div>
                                <div className="bg-white bg-opacity-20 p-3 rounded-full">
                                    <FaMoneyBillWave className="text-2xl" />
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link to="/admin/orders" className="text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    View details <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Out of Stock */}
                        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm opacity-80">Out of Stock</p>
                                    <h3 className="text-3xl font-bold mt-1">{outOfStock}</h3>
                                </div>
                                <div className="bg-white bg-opacity-20 p-3 rounded-full">
                                    <FaExclamationCircle className="text-2xl" />
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link to="/admin/getallproduct" className="text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
                                    Manage inventory <span className="ml-1">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* In Stock */}
                        <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm opacity-80">In Stock</p>
                                    <h3 className="text-3xl font-bold mt-1">{inStock}</h3>
                                </div>
                                <div className="bg-white bg-opacity-20 p-3 rounded-full">
                                    <FaCheckCircle className="text-2xl" />
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link to="/admin/getallproduct" className="text-sm font-medium opacity-80 hover:opacity-100 inline-flex items-center">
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
