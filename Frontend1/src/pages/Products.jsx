import React, { useEffect, useState } from 'react'
import PageTitle from '../components/PageTitle'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct, removeErrors } from '../features/products/productSlice'
import { toast } from 'react-toastify'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Noproduct from '../components/Noproduct'
import Pagination from '@mui/material/Pagination'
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



    const handlePageChnage = (page) => {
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
            <div className="flex flex-col md:flex-row gap-5 px-5 mt-[100px]">
                <div className="flex-shrink-0 w-full md:w-[250px] bg-[var(--text-light)] p-5 rounded-lg shadow-md">
                    <h3 className="text-[var(--primary-dark)] mb-4 text-lg font-semibold tracking-wide uppercase border-b pb-2">Categories</h3>

                    <div className="space-y-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                                    category === searchParams.get("category") 
                                        ? 'bg-blue-500 text-white' 
                                        : 'bg-white hover:bg-gray-100'
                                }`}
                                onClick={()=>handleCategoryClick(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="my-4 border-t border-gray-200"></div>

                    <h3 className="text-[var(--primary-dark)] mb-4 text-lg font-semibold tracking-wide uppercase">Price</h3>
                    
                    <div className="space-y-2">
                        <button
                            className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                                priceSort === 'lowprice' 
                                    ? 'bg-blue-500 text-white' 
                                    : 'bg-white hover:bg-gray-100'
                            }`}
                            onClick={() => handlePriceSort('lowprice')}
                        >
                            Price: Low to High
                        </button>
                        <button
                            className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                                priceSort === 'highprice' 
                                    ? 'bg-blue-500 text-white' 
                                    : 'bg-white hover:bg-gray-100'
                            }`}
                            onClick={() => handlePriceSort('highprice')}
                        >
                            Price: High to Low
                        </button>
                        {(priceSort === 'lowprice' || priceSort === 'highprice') && (
                            <button
                                className="w-full text-left px-3 py-2 text-red-500 hover:bg-red-50 rounded-md transition-all"
                                onClick={() => handlePriceSort('')}
                            >
                                Clear Sort
                            </button>
                        )}
                    </div>
                </div>


                <div className="flex-1 flex flex-col gap-4">
                    {
                        products.length > 0 ? (<div className="flex flex-wrap gap-6 justify-center">
                            {products.map((product, index) => (
                                <Product key={index} product={product} />
                            ))}
                        </div>) : <Noproduct keyword={keyword} />
                    }
                    {/* <Pagination currentPage={currentPage} onPageChange={handlePageChnage} /> */}
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Products
