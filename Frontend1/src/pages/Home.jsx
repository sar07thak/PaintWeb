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
            <div className="w-full">
                <ImageSlider />
            </div>

            {/* Featured Categories */}
            <Categories />

            {/* Trending/Popular Products */}
            <div className="py-8 sm:py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                            Trending Products
                        </h2>
                        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                            Discover our most popular products loved by customers
                        </p>
                    </div>
                    
                    <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-screen-xl mx-auto p-4'>
                        {
                            products?.slice(0, 8)?.map((product, index) => (
                                <Product product={product} key={index} />
                            ))
                        }
                    </div>
                    
                    <div className="text-center mt-8 sm:mt-12">
                        <a 
                            href="/products" 
                            className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-2.5 sm:py-3 px-6 sm:px-8 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl text-base sm:text-lg"
                        >
                            View All Products
                        </a>
                    </div>
                </div>
            </div>

            {/* Featured Brands */}
            <Brands />

            <Footer />
        </>

    );
};

export default Home;