import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { Delete, Edit } from '@mui/icons-material';
import Loader from '../components/loader';
import { useDispatch, useSelector } from 'react-redux';
import { deleteOrder, fetchOrders, removeDelete, removeErrors } from '../features/admin/adminSlice';
import { toast } from 'react-toastify';

const OrderList = () => {
    const { orders, loading, error, deleteError, deletesuccess } = useSelector((state) => state.admin);
    console.log(orders);

    const dispatch = useDispatch();
    const { id } = useParams();

    //api call
    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch])

    //handle error 
    useEffect(() => {
        if (error) {
            toast.error("Failed to fetch orders", { autoClose: 1000 });
            dispatch(removeErrors());
        }
    }, [dispatch, error])

    // handle delete order
    const handleDelete = (id) => {
        const confirm = window.confirm("Are you sure you want to delete this order?");
        if (confirm) {
            dispatch(deleteOrder(id))
        }
    }

    //handle delete error and success
    useEffect(() => {
        if (deleteError) {
            toast.error(deleteError, { autoClose: 1000 });
            dispatch(removeDelete());
        }
        if (deletesuccess) {
            toast.success("Order deleted successfully", { autoClose: 1000 });
             dispatch(removeDelete());
        }
    }, [dispatch, deleteError, deletesuccess])

    //no orders
    if (!orders || orders.length === 0) {
        return (
            <>
                <Navbar />
                <div className="flex flex-col items-center justify-center text-center py-20 px-4 min-h-[70vh]">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">No Orders Found</h2>
                    <p className="text-gray-600 mb-6">There are currently no orders in the system.</p>
                    <Link 
                        to="/admin/dashboard" 
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                    >
                        Go to Dashboard
                    </Link>
                </div>
                <Footer />
            </>
        )
    }

    //loading
    if (loading) {
        return (
            <Loader />
        )
    }

    return (
        <>
            <Navbar />
            <PageTitle title="All Orders" />

            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
                            <p className="text-gray-600">View and manage all orders in the system</p>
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
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Order ID</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Payment</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Total Price</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Items</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>

                                {/* Table Body */}
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {orders.map((order, index) => (
                                        <tr key={order._id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 font-mono">
                                                <span className="bg-gray-100 px-2 py-1 rounded text-xs">{order._id.substring(0, 8)}...</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                                                    ${order.orderStatus === 'Delivered'
                                                        ? 'bg-green-100 text-green-800'
                                                        : order.orderStatus === 'Processing'
                                                            ? 'bg-yellow-100 text-yellow-800'
                                                            : order.orderStatus === 'Shipped'
                                                                ? 'bg-blue-100 text-blue-800'
                                                                : 'bg-red-100 text-red-800'}`}>
                                                    {order.orderStatus}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full
                                                    ${order.paymentInfo?.method === "COD" ? 'bg-blue-100 text-blue-800' : (order.paymentInfo?.status === "succeeded" ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800')}`}>
                                                    {order.paymentInfo?.method === "COD" ? "COD" : (order.paymentInfo?.status === "succeeded" ? "Paid" : "Unpaid")}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">₹{order.totalPrice}/-</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.orderItems.length}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex items-center space-x-3">
                                                    <Link
                                                        to={`/admin/order/${order._id}`}
                                                        className="p-2 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 rounded-full transition"
                                                        title="Edit Order"
                                                    >
                                                        <Edit />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(order._id)}
                                                        className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-full transition"
                                                        title="Delete Order"
                                                    >
                                                        <Delete />
                                                    </button>
                                                </div>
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
                                    Showing <span className="font-medium">{orders.length}</span> orders
                                </div>
                                <div className="flex space-x-2">
                                    <button className="px-3 py-1 rounded-md bg-gray-200 text-gray-700 disabled:opacity-50">Previous</button>
                                    <button className="px-3 py-1 rounded-md bg-indigo-600 text-white">Next</button>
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

export default OrderList;