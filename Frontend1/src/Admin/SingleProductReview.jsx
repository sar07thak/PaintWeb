import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { deleteReview, fetchProductReviews, removeErrors, removeMessage, removeSuccess } from '../features/admin/adminSlice'
import { toast } from 'react-toastify'
import { Delete, Star } from '@mui/icons-material'

const SingleProductReview = () => {
    const { reviews, loading, error, success, message } = useSelector((state) => state.admin);
    const dispatch = useDispatch();
    const { id } = useParams();
    
    //api call to get review
    useEffect(() => {
        dispatch(fetchProductReviews(id));
    }, [dispatch])

    //handle fetch product error
    useEffect(() => {
        if (error) {
            toast.error(error, { autoClose: 1000, toastId: "review" });
            dispatch(removeErrors());
        }
    }, [dispatch, error])

    const handleDelete = (reviewId) => {
        if (window.confirm("Are you sure you want to delete this review?")) {
            dispatch(deleteReview({ productid: id, reviewId }));
        }
    };
    
    //handle productreview error
    useEffect(() => {
        if (error) {
            toast.error(error, { autoClose: 1000, toastId: "review" });
            dispatch(removeErrors());
        }
        if(success){
             toast.success(message, { autoClose: 1000, toastId: "review" });
            dispatch(removeSuccess());
            dispatch(removeMessage());
        }
    }, [dispatch, error, success, message])


    return (
        <>
            <Navbar />
            <PageTitle title="Product Reviews" />

            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-6 flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-900">Reviews For Product</h1>
                        <div className="flex space-x-3">
                            <Link 
                                to="/admin/review" 
                                className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition flex items-center"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                                </svg>
                                Back to Reviews
                            </Link>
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
                    </div>
                    
                    <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                        {reviews && reviews.length > 0 ? (
                            <>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Sl No</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">User</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Rating</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Comment</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Date</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {reviews.map((review, index) => (
                                                <tr key={review._id} className="hover:bg-gray-50 transition">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{review.name}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                        <div className="flex items-center">
                                                            <Star className="text-yellow-400 mr-1" fontSize="small" />
                                                            <span className="font-medium">{review.rating}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-600 max-w-md truncate" title={review.comment}>
                                                        {review.comment}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {new Date(review.createdAt).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <button 
                                                            onClick={() => handleDelete(review._id)} 
                                                            className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-full transition"
                                                            title="Delete Review"
                                                        >
                                                            <Delete />
                                                        </button>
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
                                            Showing <span className="font-medium">{reviews.length}</span> reviews
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="text-center py-16">
                                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                    </svg>
                                </div>
                                <h2 className="text-xl font-semibold text-gray-600 mb-2">No Reviews Found</h2>
                                <p className="text-gray-500">There are currently no reviews for this product.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default SingleProductReview
