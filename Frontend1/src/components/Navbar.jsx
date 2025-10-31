import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Close, Menu, PersonAdd, Search, ShoppingCart, Favorite } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import UserDashboard from '../User/UserDashboard';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [wishlist, setWishlist] = useState([]);
    const navigate = useNavigate();
    const {user, isAuthenticated} = useSelector((state) => state.user);
    const {cartItems} = useSelector((state) => state.cart);

    // Load wishlist from localStorage
    useEffect(() => {
        const loadWishlist = () => {
            const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
            setWishlist(savedWishlist);
        };
        loadWishlist();

        // Listen for storage changes (when wishlist is updated from Product component)
        window.addEventListener('storage', loadWishlist);

        // Custom event for same-page updates
        const handleWishlistUpdate = () => loadWishlist();
        window.addEventListener('wishlistUpdated', handleWishlistUpdate);

        return () => {
            window.removeEventListener('storage', loadWishlist);
            window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
        };
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        setIsSearchOpen(false); // auto close search when menu toggled
    };

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if(searchQuery.trim()) {
            navigate(`/products?name=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            navigate("/products");
        }
        setSearchQuery("");
        setIsSearchOpen(false);
    };

    return (
        <>
            <nav className='fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-md z-50 border-b border-gray-100'>
                <div className="max-w-7xl mx-auto px-2 sm:px-4 h-12 sm:h-14 flex items-center justify-between">

                    {/* Logo */}
                    <div className='flex-shrink-0 min-w-0'>
                        <Link to="/" className="flex items-center hover:opacity-80 transition-all duration-300">
                            <img
                                src="/images/logo.png"
                                alt="Tanmay Enterprises Logo"
                                className="h-10 sm:h-12 md:h-14 w-auto"
                            />
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-1">
                        <Link to="/" className="text-gray-700 font-medium hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 text-sm px-3 py-2 rounded-md">Home</Link>
                        <Link to="/products" className="text-gray-700 font-medium hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 text-sm px-3 py-2 rounded-md">Products</Link>
                        <Link to="/services" className="text-gray-700 font-medium hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 text-sm px-3 py-2 rounded-md">Services</Link>
                        <Link to="/aboutus" className="text-gray-700 font-medium hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 text-sm px-3 py-2 rounded-md">About</Link>
                        <Link to="/contactus" className="text-gray-700 font-medium hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 text-sm px-3 py-2 rounded-md">Contact</Link>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">

                        {/* Search Button */}
                        <button
                            onClick={toggleSearch}
                            className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 p-1 sm:p-1.5 rounded-full"
                        >
                            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>

                        {/* Wishlist Icon */}
                        <Link to="/wishlist" className="relative text-gray-700 hover:text-red-500 hover:bg-red-50 transition-all duration-200 p-1 sm:p-1.5 rounded-full">
                            <Favorite className='w-4 h-4 sm:w-5 sm:h-5' />
                            {wishlist.length > 0 && (
                                <span className='absolute -top-1 -right-1 sm:-top-0.5 sm:-right-0.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[8px] sm:text-[9px] font-bold min-w-[12px] sm:min-w-[14px] h-3 sm:h-3.5 rounded-full flex items-center justify-center px-0.5'>
                                    {wishlist.length}
                                </span>
                            )}
                        </Link>

                        {/* Cart Icon */}
                        <Link to="/cart" className="relative text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 p-1 sm:p-1.5 rounded-full">
                            <ShoppingCart className='w-4 h-4 sm:w-5 sm:h-5' />
                            {cartItems.length > 0 && (
                                <span className='absolute -top-1 -right-1 sm:-top-0.5 sm:-right-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[8px] sm:text-[9px] font-bold min-w-[12px] sm:min-w-[14px] h-3 sm:h-3.5 rounded-full flex items-center justify-center px-0.5'>
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>

                        {/* User Profile or Register */}
                        {isAuthenticated ? (
                            <div className="flex-shrink-0">
                                <UserDashboard user={user} />
                            </div>
                        ) : (
                            <Link to="/register" className='text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 p-1 sm:p-1.5 rounded-full'>
                                <PersonAdd className='w-4 h-4 sm:w-5 sm:h-5' />
                            </Link>
                        )}

                        {/* Hamburger Menu - Mobile only */}
                        <button className="md:hidden p-1 sm:p-1.5 hover:bg-gray-100 rounded-full transition-all ml-0.5 sm:ml-1" onClick={toggleMenu}>
                            {isMenuOpen ? <Close className='w-5 h-5 text-gray-700' /> : <Menu className='w-5 h-5 text-gray-700' />}
                        </button>
                    </div>
                </div>

                {/* Modern Search Bar */}
                {isSearchOpen && (
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-3 sm:px-4 py-3 shadow-lg">
                        <form className="flex items-center w-full max-w-2xl mx-auto gap-2" onSubmit={handleSearchSubmit}>
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-base sm:text-lg" />
                                <input
                                    type="text"
                                    className='w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 rounded-lg border-0 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm'
                                    placeholder='Search products...'
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    autoFocus
                                />
                            </div>
                            <button type="submit" className='bg-white text-blue-600 px-4 sm:px-6 py-2 rounded-lg hover:bg-gray-50 font-medium text-xs sm:text-sm transition-all shadow-md hover:shadow-lg whitespace-nowrap'>
                                Search
                            </button>
                        </form>
                    </div>
                )}

                {/* Modern Mobile Menu */}
                {isMenuOpen && (
                    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 to-slate-800  h-screen z-50">
                        <div className="flex flex-col h-full">
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 border-b border-white/10">
                                <img
                                    src="/images/logo.png"
                                    alt="Tanmay Enterprises Logo"
                                    className="h-12 w-auto"
                                />
                                <button
                                    onClick={toggleMenu}
                                    className="text-white hover:bg-white/10 p-2 rounded-full transition-all"
                                >
                                    <Close className="text-xl" />
                                </button>
                            </div>

                            {/* Menu Items */}
                            <div className="flex-1 flex flex-col justify-center px-6 space-y-2">
                                <Link
                                    to="/"
                                    className="text-white text-lg font-medium hover:text-blue-400 transition-all py-3 px-4 rounded-lg hover:bg-white/10 flex items-center gap-3"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                                    </svg>
                                    Home
                                </Link>
                                <Link
                                    to="/products"
                                    className="text-white text-lg font-medium hover:text-blue-400 transition-all py-3 px-4 rounded-lg hover:bg-white/10 flex items-center gap-3"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                                    </svg>
                                    Products
                                </Link>
                                <Link
                                    to="/services"
                                    className="text-white text-lg font-medium hover:text-blue-400 transition-all py-3 px-4 rounded-lg hover:bg-white/10 flex items-center gap-3"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                                    </svg>
                                    Services
                                </Link>
                                <Link
                                    to="/aboutus"
                                    className="text-white text-lg font-medium hover:text-blue-400 transition-all py-3 px-4 rounded-lg hover:bg-white/10 flex items-center gap-3"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                    </svg>
                                    About Us
                                </Link>
                                <Link
                                    to="/contactus"
                                    className="text-white text-lg font-medium hover:text-blue-400 transition-all py-3 px-4 rounded-lg hover:bg-white/10 flex items-center gap-3"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                    </svg>
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
            {/* Spacer for fixed navbar */}
            <div className="h-12 sm:h-14"></div>
        </>
    );
};

export default Navbar;
