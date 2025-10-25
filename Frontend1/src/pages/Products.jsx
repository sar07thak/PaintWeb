import React, { useEffect, useState } from 'react'
import PageTitle from '../components/PageTitle'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct, removeErrors } from '../features/products/productSlice'
import { toast } from 'react-toastify'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Noproduct from '../components/Noproduct'
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Loader from '../components/loader';
import Product from '../components/Product'
import { AutoFixHigh, Brush, FormatPaint, DesignServices, Texture, Wallpaper, Opacity, Foundation, Layers, RollerShades, Crop } from '@mui/icons-material';

const Products = () => {
    const { loading, error, products, limit, productCount } = useSelector((state) => state.product);
    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();
    //search
    const searchParams = new URLSearchParams(location.search);
    const keyword = searchParams.get("name");
    //pagination
    const pageFromURL = parseInt(searchParams.get("page"), 10) || 1;
    const [currentPage, setCurrentPage] = useState(pageFromURL);
    //category filter
    const categories = [
        { name: "Paints", icon: <FormatPaint className="text-2xl" style={{ color: '#1d4ed8' }} /> },
        { name: "Enamel", icon: <AutoFixHigh className="text-2xl" style={{ color: '#dc2626' }} /> },
        { name: "Putty", icon: <Texture className="text-2xl" style={{ color: '#16a34a' }} /> },
        { name: "Wood Polish", icon: <DesignServices className="text-2xl" style={{ color: '#ca8a04' }} /> },
        { name: "Primer", icon: <Wallpaper className="text-2xl" style={{ color: '#7e22ce' }} /> },
        { name: "Roller", icon: <RollerShades className="text-2xl" style={{ color: '#2563eb' }} /> },
        { name: "Stencils", icon: <Crop className="text-2xl" style={{ color: '#9333ea' }} /> },
        { name: "Brushes", icon: <Brush className="text-2xl" style={{ color: '#4f46e5' }} /> },
        { name: "Stainer", icon: <Opacity className="text-2xl" style={{ color: '#f97316' }} /> },
        { name: "Cement", icon: <Foundation className="text-2xl" style={{ color: '#6b7280' }} /> },
        { name: "Plaster of Paris", icon: <Layers className="text-2xl" style={{ color: '#14b8a6' }} /> }
    ];
    const category = searchParams.get("category");
    //price sort
    const priceSort = searchParams.get("sort") || "";


    // call api
    useEffect(() => {
        dispatch(getProduct({ keyword, page: currentPage, category, sort: priceSort }))
    }, [dispatch, keyword, currentPage, category, priceSort])

    // error dispatch
    useEffect(() => {
        if (error) {
            toast.error(error, { position: "top-center", autoClose: 1000 });
            dispatch(removeErrors());
        }
    }, [dispatch, error])



    const handlePageChange = (page) => {
        if (page !== currentPage) {
            setCurrentPage(page);
        }
        const newSearchParams = new URLSearchParams(location.search);

        if (page === 1) {
            newSearchParams.delete('page');
        } else {
            newSearchParams.set('page', page);
        }
        navigate(`/products?${newSearchParams.toString()}`);
    }

    //handle category
     const handleCategoryClick=(categoryName)=>{
        const newSearchParams=new URLSearchParams(location.search);
        newSearchParams.set("category",categoryName);
        // Remove page parameter when changing category
        newSearchParams.delete("page");
        // Remove sort parameter when changing category
        newSearchParams.delete("sort");
        navigate(`/products?${newSearchParams.toString()}`)
     }

     //clear category filter
     const handleClearCategory = () => {
        const newSearchParams = new URLSearchParams(location.search);
        newSearchParams.delete("category");
        newSearchParams.delete("page");
        navigate(`/products?${newSearchParams.toString()}`);
     }

    //handle price sort
    const handlePriceSort = (order) => {
        const newSearchParams = new URLSearchParams(location.search);
        if (order) {
            newSearchParams.set("sort", order);
        } else {
            newSearchParams.delete("sort");
        }
        // Remove page parameter when sorting
        newSearchParams.delete("page");
        navigate(`/products?${newSearchParams.toString()}`);
    }

    const [showFilters, setShowFilters] = useState(false);

    if (loading) {
        return (
            <>
                <PageTitle title="All Products" />
                <Navbar />
                <Loader/>
                <Footer />
            </>
        )
    }

    return (
        <>
            <PageTitle title="All Products" />
            <Navbar />
            
            {/* Modern Categories section */}
            <div className="bg-gradient-to-b from-gray-50 to-white py-4 shadow-sm">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-lg font-semibold text-gray-800">Filter by Category</h2>
                        {category && (
                            <button
                                onClick={handleClearCategory}
                                className="text-sm px-4 py-1.5 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors font-medium"
                            >
                                Clear Filter
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3">
                        {categories.map((categoryItem) => (
                            <button
                                key={categoryItem.name}
                                className={`flex items-center justify-center gap-2 px-3 py-2 rounded-full transition-all duration-200 ${
                                    categoryItem.name === searchParams.get("category")
                                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                                        : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:shadow-sm'
                                }`}
                                onClick={() => handleCategoryClick(categoryItem.name)}
                            >
                                <span className="text-lg">{categoryItem.icon}</span>
                                <span className="text-xs font-medium whitespace-nowrap">
                                    {categoryItem.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-6">
                {/* Mobile filter toggle */}
                <div className="lg:hidden mb-4">
                    <button
                        className="w-full py-2.5 px-4 bg-white border border-gray-200 rounded-lg flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <span className="font-medium text-sm text-gray-700">Filters & Sort</span>
                        <svg
                            className={`w-4 h-4 transform transition-transform ${showFilters ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row gap-5">
                    {/* Compact Filters sidebar */}
                    <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-[220px] space-y-4`}>
                        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                            <h3 className="text-gray-800 mb-3 text-sm font-bold uppercase tracking-wider">Sort by Price</h3>
                            <div className="space-y-2">
                                <button
                                    className={`w-full text-left text-sm px-3 py-2 rounded-md transition-all ${
                                        priceSort === 'lowprice'
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                                    }`}
                                    onClick={() => handlePriceSort('lowprice')}
                                >
                                    Low to High
                                </button>
                                <button
                                    className={`w-full text-left text-sm px-3 py-2 rounded-md transition-all ${
                                        priceSort === 'highprice'
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                                    }`}
                                    onClick={() => handlePriceSort('highprice')}
                                >
                                    High to Low
                                </button>
                                {(priceSort === 'lowprice' || priceSort === 'highprice') && (
                                    <button
                                        className="w-full text-left text-sm px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-all"
                                        onClick={() => handlePriceSort('')}
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Products grid */}
                    <div className="flex-1">
                        {
                            products.length > 0 ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                                    {products.map((product, index) => (
                                        <Product key={index} product={product} />
                                    ))}
                                </div>
                            ) : <Noproduct keyword={keyword} />
                        }
                        {/* Pagination */}
                        {productCount > limit && (
                            <div className="flex justify-center mt-8">
                                <Stack spacing={2}>
                                    <Pagination
                                        count={Math.ceil(productCount / limit)}
                                        page={currentPage}
                                        onChange={(e, page) => handlePageChange(page)}
                                        color="primary"
                                        size="medium"
                                    />
                                </Stack>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Products
