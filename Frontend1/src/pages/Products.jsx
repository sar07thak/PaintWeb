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

const Products = () => {
    const { loading, error, products, resultsPerPage, productCount } = useSelector((state) => state.product);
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
    const categories = ["PAINTS", "ENAMEL", "PUTTY", "WOOD POLISH", "PRIMER", "ROLLER", "STENCILS", "BRUSHES"];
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
     const handleCategoryClick=(category)=>{
        const newSearchParams=new URLSearchParams(location.search);
        newSearchParams.set("category",category);
        // Remove page parameter when changing category
        newSearchParams.delete("page");
        // Remove sort parameter when changing category
        newSearchParams.delete("sort");
        navigate(`/products?${newSearchParams.toString()}`)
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
            <div className="flex flex-col md:flex-row gap-6 px-4 md:px-8 lg:px-12 mt-[100px]">
                <div className="flex-shrink-0 w-full md:w-[280px] bg-white p-6 rounded-lg shadow-md h-fit">
                    <h3 className="text-gray-800 mb-4 text-lg font-semibold tracking-wide uppercase border-b pb-2 border-gray-200">Categories</h3>

                    <div className="space-y-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                                    category === searchParams.get("category") 
                                        ? 'bg-blue-600 text-white shadow-sm' 
                                        : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                                }`}
                                onClick={()=>handleCategoryClick(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="my-5 border-t border-gray-200"></div>

                    <h3 className="text-gray-800 mb-4 text-lg font-semibold tracking-wide uppercase">Price</h3>
                    
                    <div className="space-y-2">
                        <button
                            className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                                priceSort === 'lowprice' 
                                    ? 'bg-blue-600 text-white shadow-sm' 
                                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                            }`}
                            onClick={() => handlePriceSort('lowprice')}
                        >
                            Price: Low to High
                        </button>
                        <button
                            className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                                priceSort === 'highprice' 
                                    ? 'bg-blue-600 text-white shadow-sm' 
                                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                            }`}
                            onClick={() => handlePriceSort('highprice')}
                        >
                            Price: High to Low
                        </button>
                        {(priceSort === 'lowprice' || priceSort === 'highprice') && (
                            <button
                                className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-all"
                                onClick={() => handlePriceSort('')}
                            >
                                Clear Sort
                            </button>
                        )}
                    </div>
                </div>


                <div className="flex-1 flex flex-col gap-4">
                    {
                        products.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                                {products.map((product, index) => (
                                    <Product key={index} product={product} />
                                ))}
                            </div>
                        ) : <Noproduct keyword={keyword} />
                    }
                    {/* Pagination controls */}
                    {productCount > resultsPerPage && (
                        <div className="flex justify-center mt-8">
                            <Stack spacing={2}>
                                <Pagination 
                                    count={Math.ceil(productCount / resultsPerPage)} 
                                    page={currentPage} 
                                    onChange={(e, page) => handlePageChange(page)}
                                    color="primary"
                                />
                            </Stack>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Products
