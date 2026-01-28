import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOrderDetails, removeErrors } from '../features/order/orderSlice';
import { toast } from 'react-toastify';
import Loader from '../components/loader';
import {
  LocalShipping,
  Payment,
  CalendarToday,
  CheckCircle,
  HourglassEmpty,
  Cancel,
  LocationOn,
  Phone,
  Receipt
} from '@mui/icons-material';



const OrderDetails = () => {


    const dispatch=useDispatch();
    const {id}=useParams();
    const {order,loading,error}=useSelector((state)=>state.order);
    const paymentStatus=order.paymentInfo?.method === "COD" ? "Cash on Delivery" : (order.paymentInfo?.status==="succeeded"?"Paid":"Not Paid");
    const finalOrderStatus=order.orderStatus;

     useEffect(() => {
        dispatch(getOrderDetails(id));
    }, [dispatch, id]);

     useEffect(() => {
        if (error) {
            toast.error(error, { autoClose: 1000, toastId: "orderstatus" });
            dispatch(removeErrors()); // Clear the error after showing it
        }
    }, [error, dispatch]);

     if (loading) {
        return <Loader />;
    }

  // Format price to 1 decimal place
  const formatPrice = (price) => {
    return Number(price).toFixed(1);
  };

  // Helper function to get status color and icon
  const getOrderStatusDisplay = (status) => {
    switch (status) {
      case 'Processing':
        return {
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          icon: <HourglassEmpty className="w-4 h-4" />,
          label: 'Processing'
        };
      case 'Shipped':
        return {
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          icon: <LocalShipping className="w-4 h-4" />,
          label: 'Shipped'
        };
      case 'Delivered':
        return {
          color: 'bg-green-100 text-green-800 border-green-200',
          icon: <CheckCircle className="w-4 h-4" />,
          label: 'Delivered'
        };
      case 'Cancelled':
        return {
          color: 'bg-red-100 text-red-800 border-red-200',
          icon: <Cancel className="w-4 h-4" />,
          label: 'Cancelled'
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          icon: <HourglassEmpty className="w-4 h-4" />,
          label: status
        };
    }
  };

  const orderStatusDisplay = getOrderStatusDisplay(finalOrderStatus);

  // Determine payment status color based on payment method
  const paymentStatusColor = paymentStatus === 'Cash on Delivery'
    ? 'bg-blue-100 text-blue-800 border-blue-200'
    : (paymentStatus === 'Paid'
      ? 'bg-green-100 text-green-800 border-green-200'
      : 'bg-red-100 text-red-800 border-red-200');

  return (
    <>
      <Navbar />
      <PageTitle title={`Order Details`} />

      <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-6">

          {/* Order Header Card */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Receipt className="w-6 h-6" />
                    Order #{id?.slice(-8).toUpperCase()}
                  </h1>
                  <p className="text-blue-100 text-sm mt-1 flex items-center gap-1">
                    <CalendarToday className="w-4 h-4" />
                    Order Date: {order?.createdAt ? new Date(order.createdAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    }) : 'N/A'}
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className={`px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 border ${orderStatusDisplay.color}`}>
                    {orderStatusDisplay.icon}
                    {orderStatusDisplay.label}
                  </span>
                  <span className={`px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 border ${paymentStatusColor}`}>
                    <Payment className="w-4 h-4" />
                    {paymentStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Timeline */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <CalendarToday className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600 font-medium">Ordered:</span>
                  <span className="text-gray-800">{order?.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN') : 'N/A'}</span>
                </div>
                {order?.deliveredAt && (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-gray-600 font-medium">Delivered:</span>
                    <span className="text-gray-800">{new Date(order.deliveredAt).toLocaleDateString('en-IN')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Left Column - Order Items and Shipping */}
            <div className="lg:col-span-2 space-y-6">

              {/* Order Items Section */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-indigo-600" />
                    Order Items
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {order?.orderItems?.map((item, index) => (
                      <div key={item.product} className={`flex gap-4 pb-4 ${index !== order.orderItems.length - 1 ? 'border-b border-gray-200' : ''}`}>
                        <div className="flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 object-cover rounded-lg border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/product/${item.product}`}
                            className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="bg-gray-100 px-3 py-1 rounded-full font-medium">
                                Qty: {item.quantity}
                              </span>
                              <span className="font-semibold text-gray-900">₹{item.price}</span>
                            </div>
                            <div className="text-sm font-bold text-indigo-600">
                              ₹{formatPrice(item.price * item.quantity)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Shipping Info Section */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <LocalShipping className="w-5 h-5 text-indigo-600" />
                    Shipping Information
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <LocationOn className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">Delivery Address</p>
                      <p className="text-sm text-gray-900 leading-relaxed">
                        {order.shippingInfo?.address}<br />
                        {order.shippingInfo?.city}, {order.shippingInfo?.country}<br />
                        PIN: {order.shippingInfo?.pincode}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                    <Phone className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">Contact Number</p>
                      <p className="text-sm text-gray-900 font-medium">+91 {order.shippingInfo?.phoneNo}</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 sticky top-4">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <Payment className="w-5 h-5 text-indigo-600" />
                    Payment Summary
                  </h2>
                </div>
                <div className="p-6 space-y-4">

                  {/* Payment Date */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-xs font-medium text-blue-600 mb-1">
                      {paymentStatus === 'Cash on Delivery' ? 'Expected Payment Date' : 'Payment Date'}
                    </p>
                    <p className="text-sm text-blue-900 font-semibold">
                      {order?.paidAt
                        ? new Date(order.paidAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })
                        : (paymentStatus === 'Cash on Delivery' ? 'Upon Delivery' : 'N/A')}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Items Price</span>
                      <span className="text-gray-900 font-semibold">₹{formatPrice(order.itemPrice)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Shipping Price</span>
                      <span className="text-green-600 font-semibold">
                        {order.shippingPrice === 0 ? 'FREE' : `₹${formatPrice(order.shippingPrice)}`}
                      </span>
                    </div>
                  </div>

                  <div className="border-t-2 border-gray-200 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-bold text-gray-900">Total Amount</span>
                      <span className="text-2xl font-bold text-indigo-600">₹{formatPrice(order.totalPrice)}</span>
                    </div>
                  </div>

                  {/* Payment Status Badge */}
                  <div className={`mt-4 rounded-lg p-3 border ${paymentStatusColor}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">Payment Status</span>
                      <span className="text-sm font-bold flex items-center gap-1">
                        {(paymentStatus === 'Paid' || paymentStatus === 'Cash on Delivery') && <CheckCircle className="w-4 h-4" />}
                        {paymentStatus}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>

          {/* Back to Orders Button */}
          <div className="flex justify-center pt-4">
            <Link
              to="/orders/user"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Orders
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default OrderDetails;