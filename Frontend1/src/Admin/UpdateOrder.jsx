import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { getOrderDetails } from '../features/order/orderSlice';
import { updateOrderStatus, removeErrors, removeSuccess, removeDelete, removeMessage } from '../features/admin/adminSlice';
import Loader from '../components/loader';
import { toast } from 'react-toastify';

const UpdateOrder = () => {
    const [status, setStatus] = useState('');
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Select state from the correct slices
    const { order, loading: orderLoading, error: orderError } = useSelector((state) => state.order);
    const { loading: adminLoading, error: adminError, updateSuccess, message } = useSelector((state) => state.admin);

    // Fetch order details
    useEffect(() => {
        if (id) {
            dispatch(getOrderDetails(id));
        }
    }, [dispatch, id]);

    // Set initial status once the order is loaded
    useEffect(() => {
        if (order && order.orderStatus) {
            setStatus(order.orderStatus);
        }
    }, [order]);
    
    // Handle success and error messages
    useEffect(() => {
        if (orderError) {
            toast.error(orderError);
            dispatch(removeErrors());
        }
        if (adminError) {
            toast.error(adminError);
            dispatch(removeErrors());
        }
        if (updateSuccess) {
            toast.success(message);
            dispatch(removeMessage());
            dispatch(getOrderDetails(id));
        }
    }, [orderError, adminError, updateSuccess, dispatch, message, id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!status) {
            toast.error("Please select a status");
            return;
        }
        dispatch(updateOrderStatus({ id, status }));
    };

    const paymentStatus = order?.paymentInfo?.method === "COD" ? "Cash on Delivery" : (order?.paymentInfo?.status === "succeeded" ? "Paid" : "Not Paid");
    const finalOrderStatus = order?.orderStatus;

    // Show a loader while the order data is being fetched
    if (orderLoading) {
        return <Loader />;
    }

    return (
        <>
            <Navbar />
            <PageTitle title="Update Order" />
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
                            <p className="text-gray-600">Manage and update order information</p>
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

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Order Information Section */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white rounded-xl shadow-lg p-6">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b">Order Information</h2>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Order ID</p>
                                        <p className="font-medium text-gray-900 break-all">{order?._id}</p>
                                    </div>
                                    
                                    <div>
                                        <p className="text-sm text-gray-600">Order Status</p>
                                        <div className="flex items-center mt-1">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${order?.orderStatus === 'Delivered' 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : order?.orderStatus === 'Processing' 
                                                        ? 'bg-yellow-100 text-yellow-800' 
                                                        : order?.orderStatus === 'Shipped' 
                                                            ? 'bg-blue-100 text-blue-800' 
                                                            : 'bg-red-100 text-red-800'}`}>
                                                {order?.orderStatus}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <p className="text-sm text-gray-600">Payment Status</p>
                                        <div className="flex items-center mt-1">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full
                                                ${paymentStatus === 'Cash on Delivery' ? 'bg-blue-100 text-blue-800' : (paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800')}`}>
                                                {paymentStatus}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <p className="text-sm text-gray-600">Total Price</p>
                                        <p className="font-bold text-gray-900">₹{order?.totalPrice}/-</p>
                                    </div>
                                    
                                    <div className="md:col-span-2">
                                        <p className="text-sm text-gray-600">Shipping Address</p>
                                        <p className="text-gray-900 mt-1">{order?.shippingInfo?.address}</p>
                                        <p className="text-gray-900">{order?.shippingInfo?.city}, {order?.shippingInfo?.state} - {order?.shippingInfo?.pinCode}</p>
                                    </div>
                                    
                                    <div>
                                        <p className="text-sm text-gray-600">Phone Number</p>
                                        <p className="text-gray-900">+{order?.shippingInfo?.phoneNo}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items Section */}
                            <div className="bg-white rounded-xl shadow-lg p-6">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b">Order Items</h2>
                                
                                <div className="overflow-x-auto">
                                    <table className="min-w-full">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {/* Use optional chaining here as well */}
                                            {order?.orderItems?.map((item) => (
                                                <tr key={item.product} className="hover:bg-gray-50">
                                                    <td className="py-4 px-4 whitespace-nowrap">
                                                        <img 
                                                            src={item.image} 
                                                            alt={item.name} 
                                                            className="h-16 w-16 object-contain rounded-md border border-gray-200"
                                                            onError={(e) => {
                                                                e.target.src = 'https://via.placeholder.com/150x150?text=No+Image';
                                                            }}
                                                        />
                                                    </td>
                                                    <td className="py-4 px-4 text-sm font-medium text-gray-900">{item.name}</td>
                                                    <td className="py-4 px-4 text-sm text-gray-500">{item.quantity}</td>
                                                    <td className="py-4 px-4 text-sm text-gray-900">₹{item.price}/-</td>
                                                    <td className="py-4 px-4 text-sm font-semibold text-gray-900">₹{item.price * item.quantity}/-</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Update Order Status Section */}
                        <div>
                            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Update Status</h2>
                                
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Order Status</label>
                                        <select 
                                            id="status"
                                            value={status} 
                                            onChange={(e) => setStatus(e.target.value)} 
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                            required
                                            disabled={order?.orderStatus === "Delivered"}
                                        >
                                            <option value="">Select Status</option>
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                        </select>
                                    </div>
                                    
                                    <button 
                                        type="submit" 
                                        disabled={adminLoading || order?.orderStatus === "Delivered"}
                                        className={`w-full py-3 px-4 rounded-lg text-white font-medium transition
                                            ${adminLoading || order?.orderStatus === "Delivered" 
                                                ? 'bg-gray-400 cursor-not-allowed' 
                                                : 'bg-indigo-600 hover:bg-indigo-700'}`}
                                    >
                                        {adminLoading ? (
                                            <span className="flex items-center justify-center">
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Updating...
                                            </span>
                                        ) : order?.orderStatus === "Delivered" ? "Status Delivered" : "Update Status"}
                                    </button>
                                    
                                    {order?.orderStatus === "Delivered" && (
                                        <p className="text-sm text-gray-500 text-center mt-2">This order has been delivered and cannot be updated.</p>
                                    )}
                                </form>
                                
                                <div className="mt-6 pt-6 border-t">
                                    <h3 className="text-sm font-medium text-gray-700 mb-2">Order Progress</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center">
                                            <div className={`w-3 h-3 rounded-full mr-2 ${order?.orderStatus === 'Processing' || order?.orderStatus === 'Shipped' || order?.orderStatus === 'Delivered' ? 'bg-green-500' : order?.orderStatus === 'Processing' || order?.orderStatus === 'Shipped' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                            <span className={`text-sm ${order?.orderStatus === 'Processing' || order?.orderStatus === 'Shipped' || order?.orderStatus === 'Delivered' ? 'text-green-600 font-medium' : 'text-gray-500'}`}>Processing</span>
                                        </div>
                                        <div className="flex items-center">
                                            <div className={`w-3 h-3 rounded-full mr-2 ${order?.orderStatus === 'Shipped' || order?.orderStatus === 'Delivered' ? 'bg-green-500' : order?.orderStatus === 'Shipped' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                            <span className={`text-sm ${order?.orderStatus === 'Shipped' || order?.orderStatus === 'Delivered' ? 'text-green-600 font-medium' : 'text-gray-500'}`}>Shipped</span>
                                        </div>
                                        <div className="flex items-center">
                                            <div className={`w-3 h-3 rounded-full mr-2 ${order?.orderStatus === 'Delivered' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                            <span className={`text-sm ${order?.orderStatus === 'Delivered' ? 'text-green-600 font-medium' : 'text-gray-500'}`}>Delivered</span>
                                        </div>
                                    </div>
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

export default UpdateOrder;