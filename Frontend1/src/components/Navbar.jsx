import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Close, Menu, PersonAdd, Search, ShoppingCart } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import UserDashboard from '../User/UserDashboard';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();
    const {user, isAuthenticated} = useSelector((state) => state.user);
    const {cartItems} = useSelector((state) => state.cart);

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
            <nav className='fixed top-0 w-full bg-white shadow-lg z-50 border-b border-gray-200'>
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

                    {/* Logo */}
                    <div className='flex-shrink-0'>
                        <Link to="/" className="text-lg sm:text-xl font-bold text-blue-600 no-underline hover:text-blue-700 transition-colors duration-300 whitespace-nowrap">
                            Tanmay Enterprises
                        </Link>
                    </div>

                    {/* Desktop Menu - Hidden on mobile */}
                    <div className="hidden md:flex items-center gap-4 lg:gap-6">
                        <Link to="/" className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-300 text-sm sm:text-base">Home</Link>
                        <Link to="/products" className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-300 text-sm sm:text-base">Products</Link>
                        <Link to="/aboutus" className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-300 text-sm sm:text-base">About Us</Link>
                        <Link to="/contactus" className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-300 text-sm sm:text-base">Contact Us</Link>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3 sm:gap-4 md:gap-6">

                        {/* Search Button */}
                        <button onClick={toggleSearch} className="text-gray-700 hover:text-blue-600 transition-colors duration-300 text-lg">
                            <Search />
                        </button>

                        {/* Cart Icon */}
                        <Link to="/cart" className="relative text-gray-700 hover:text-blue-600 transition-colors duration-300">
                            <ShoppingCart className='text-xl sm:text-2xl' />
                            <span className='absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[0.6rem] sm:text-xs font-semibold min-w-[18px] h-4 sm:h-5 rounded-full flex items-center justify-center px-0.5 sm:px-1'>{cartItems.length}</span>
                        </Link>

                        {/* User Profile or Register */}
                        {isAuthenticated ? (
                            <UserDashboard user={user} />
                        ) : (
                            <Link to="/register" className='text-gray-700 hover:text-blue-600 transition-colors duration-300'>
                                <PersonAdd className='text-xl sm:text-2xl' />
                            </Link>
                        )}

                        {/* Hamburger Menu - Only visible on mobile */}
                        <div className="md:hidden cursor-pointer" onClick={toggleMenu}>
                            {isMenuOpen ? <Close className='text-xl sm:text-2xl text-gray-700' /> : <Menu className='text-xl sm:text-2xl text-gray-700' />}
                        </div>
                    </div>
                </div>

                {/* Search Input - Only visible when search is open */}
                {isSearchOpen && (
                    <div className="bg-gray-700 px-4 py-3">
                        <form className="flex items-center w-full max-w-md mx-auto" onSubmit={handleSearchSubmit}>
                            <input
                                type="text"
                                className='flex-1 px-3 py-1.5 rounded-l border border-gray-600 bg-gray-600 text-gray-100 placeholder-gray-400 focus:outline-none text-sm'
                                placeholder='Search products...'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            /> 
                            <button type="submit" className='bg-blue-600 text-white px-4 py-1.5 rounded-r hover:bg-blue-700 text-sm'>
                                Search
                            </button>
                        </form>
                    </div>
                )}

                {/* Mobile Menu - Full screen overlay when menu is open */}
                {isMenuOpen && (
                    <div className="fixed inset-0 bg-slate-800 bg-opacity-90 z-50 flex flex-col items-center justify-center">
                        <button 
                            onClick={toggleMenu} 
                            className="absolute top-4 right-4 text-white text-2xl"
                        >
                            <Close />
                        </button>
                        
                        <ul className="flex flex-col items-center gap-8 mt-16">
                            <li>
                                <Link 
                                    to="/" 
                                    className="text-white text-2xl font-medium hover:text-blue-400" 
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/products" 
                                    className="text-white text-2xl font-medium hover:text-blue-400" 
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/aboutus" 
                                    className="text-white text-2xl font-medium hover:text-blue-400" 
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/contactus" 
                                    className="text-white text-2xl font-medium hover:text-blue-400" 
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
            {/* Spacer for fixed navbar */}
            <div className="h-16"></div>
        </>
    );
};

export default Navbar;
