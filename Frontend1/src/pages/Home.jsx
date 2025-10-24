import React, { useEffect } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ImageSlider from '../components/ImageSlider';
import Product from '../components/Product';
import Categories from '../components/Categories';
import Brands from '../components/Brands';
import PageTitle from '../components/PageTitle';
import { useSelector, useDispatch } from "react-redux";
import { getProduct, getTrendingProducts, removeErrors } from '../features/products/productSlice';
import Loader from '../components/loader';
import {toast} from "react-toastify";

const Home = () => {

    const { loading, error, products, productCount } = useSelector((state) => state.product)
    const dispatch = useDispatch();

    //call api 
    useEffect(() => {
        dispatch(getTrendingProducts())
    }, [dispatch])

    //error dispatch
     useEffect(() => {
        if(error){
            
            toast.error(error,{position:"top-center",autoClose:1000});
            dispatch(removeErrors());
        }
    }, [dispatch,error])
    
    
    return (
        loading ? <Loader /> : <>

            <PageTitle title="Home-Shopping website" />
            <Navbar />

            {/* Hero Section */}
            <div className="w-full bg-gradient-to-b from-gray-50 to-white">
                <ImageSlider />
            </div>

            {/* Featured Categories */}
            <div className="bg-white py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-6 sm:mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                            Shop by Category
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600">
                            Find what you're looking for
                        </p>
                    </div>
                    <Categories />
                </div>
            </div>

            {/* Trending Products Section */}
            <div className="py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Section Header */}
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                            Trending Products
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-4"></div>
                        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                            Discover our most popular products loved by customers
                        </p>
                    </div>

                    {/* Products Grid */}
                    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 mb-10 sm:mb-12'>
                        {
                            products?.slice(0, 12)?.map((product, index) => (
                                <Product product={product} key={index} />
                            ))
                        }
                    </div>

                    {/* View All Button */}
                    <div className="text-center">
                        <a
                            href="/products"
                            className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 sm:py-4 px-8 sm:px-10 rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-base sm:text-lg"
                        >
                            View All Products
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Featured Brands */}
            <div className="bg-white py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-6 sm:mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                            Featured Brands
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600">
                            Shop from your favorite brands
                        </p>
                    </div>
                    <Brands />
                </div>
            </div>

            <Footer />
        </>

    );
};

export default Home;