import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminProducts } from '../features/admin/adminSlice';
import Loader from '../components/loader';

const ReviewList = () => {
    const { products, loading, error } = useSelector((state) => state.admin);
    
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchAdminProducts());
    }, [dispatch])

    if (loading) {
        return (
            <Loader />
        )
    }

    if (!products || products.length === 0) {
        return (
            <>
                <Navbar />
                <div className="flex flex-col items-center justify-center text-center py-20 px-4 min-h-[70vh]">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">No Products Found</h2>
                    <p className="text-gray-600 mb-6">There are currently no products in the inventory.</p>
                    <Link
                        to="/admin/createproduct"
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                        Create First Product
                    </Link>
                </div>
                <Footer />
            </>
        )
    }

    return (
        <>
            <Navbar />
            <PageTitle title="Product Reviews" />

            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Review Management</h1>
                            <p className="text-gray-600">View and manage customer reviews for products</p>
                        </div>
                        <Link 
                            to="/admin/dashboard" 
                            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition flex items-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                            </svg>
                            Back to Dashboard
                        </Link>
                    </div>

                    <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                {/* Table Header */}
                                <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Sl No</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Image</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Reviews</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>

                                {/* Table Body */}
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {products.map((product, index) => (
                                        <tr key={product._id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                                            
                                            <td className="px-6 py-4 text-sm text-gray-800 font-medium max-w-xs truncate" title={product.name}>
                                                {product.name}
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {product.image && product.image[0] ? (
                                                    <img 
                                                        src={product.image[0].url} 
                                                        alt={product.name} 
                                                        className="h-16 w-16 object-cover rounded-md border border-gray-200"
                                                        onError={(e) => {
                                                            e.target.src = 'https://via.placeholder.com/150x150?text=No+Image'; // fallback image
                                                        }}
                                                    />
                                                ) : (
                                                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center">
                                                        <span className="text-gray-500 text-xs">No Image</span>
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                    ${product.numofReviews > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                                                    {product.numofReviews} review{product.numofReviews !== 1 ? 's' : ''}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <Link
                                                    to={`/admin/reviews/${product._id}`}
                                                    className={`
                                                        py-2 px-4 rounded-md text-sm font-medium transition-colors
                                                        ${product.numofReviews === 0
                                                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                                        }
                                                    `}
                                                    onClick={(e) => {
                                                        if (product.numofReviews === 0) {
                                                            e.preventDefault();
                                                            alert("This product has no reviews to display");
                                                        }
                                                    }}
                                                >
                                                    View Reviews
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        
                        {/* Table Footer */}
                        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-500">
                                    Showing <span className="font-medium">{products.length}</span> products with reviews
                                </div>
                                <div className="text-sm text-gray-500">
                                    Total reviews: <span className="font-medium">
                                        {products.reduce((acc, product) => acc + (product.numofReviews || 0), 0)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default ReviewList;