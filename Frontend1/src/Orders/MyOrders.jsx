import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import {
  LaunchOutlined,
  ShoppingBag,
  LocalShipping,
  CheckCircle,
  HourglassEmpty,
  Cancel,
  CalendarToday,
  Receipt,
  Payment,
  ArrowForward,
  Inventory
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getAllMyOrders } from '../features/order/orderSlice';
import { removeErrors } from '../features/user/userSlice';
import Loader from '../components/loader';
import { toast } from 'react-toastify';
import theme from '../styles/theme';




const MyOrders = () => {

    const { orders, loading, error } = useSelector((state) => state.order);
    console.log(orders);

    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getAllMyOrders());

        if (error) {
            toast.error(error, { autoClose: 1000 });
            dispatch(removeErrors());
        }
    }, [dispatch])

    // Helper function to get status display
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

    return (
        <>
            <Navbar />
            <PageTitle title="My Orders" />

            {
                loading ? (<Loader />) : orders.length > 0 ? (
                    <div className={`${theme.layout.page} py-8`}>
                        <div className={theme.layout.container}>

                            {/* Page Header */}
                            <div className={theme.components.pageHeader}>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-3 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl">
                                        <ShoppingBag className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <h1 className={theme.typography.heading.h2 + " text-gray-900"}>My Orders</h1>
                                        <p className="text-gray-600 text-sm mt-1">View and track all your orders</p>
                                    </div>
                                </div>
                                <div className={`${theme.components.badge.primary} inline-flex items-center gap-2`}>
                                    <Receipt className="w-4 h-4" />
                                    Total Orders: <span className="font-bold">{orders.length}</span>
                                </div>
                            </div>

                            {/* Orders Grid */}
                            <div className="space-y-4">
                                {orders.map((order) => {
                                    const statusDisplay = getOrderStatusDisplay(order.orderStatus);
                                    const paymentStatus = order.paymentInfo?.method === "COD" ? "Cash on Delivery" : (order.paymentInfo?.status === "succeeded" ? "Paid" : "Not Paid");
                                    const paymentColor = paymentStatus === 'Cash on Delivery'
                                        ? 'bg-blue-100 text-blue-800 border-blue-200'
                                        : (paymentStatus === 'Paid'
                                            ? 'bg-green-100 text-green-800 border-green-200'
                                            : 'bg-red-100 text-red-800 border-red-200');

                                    return (
                                        <div
                                            key={order._id}
                                            className={`${theme.components.card.elevated} overflow-hidden`}
                                        >
                                            {/* Order Header */}
                                            <div className={`${theme.gradients.primary} px-4 py-3`}>
                                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                                    <div className="flex items-center gap-2">
                                                        <Receipt className="w-4 h-4 text-white" />
                                                        <div>
                                                            <p className="text-white font-semibold text-sm">
                                                                #{order._id?.slice(-10).toUpperCase()}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <CalendarToday className="w-3.5 h-3.5 text-blue-100" />
                                                        <p className="text-white text-xs font-medium">
                                                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', {
                                                                day: 'numeric',
                                                                month: 'short',
                                                                year: 'numeric'
                                                            }) : 'N/A'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Order Body */}
                                            <div className="p-4">
                                                <div className="flex flex-wrap items-center gap-3 mb-3">

                                                    {/* Items Count */}
                                                    <div className="flex items-center gap-2 bg-indigo-50 rounded-md px-3 py-1.5">
                                                        <Inventory className="w-4 h-4 text-indigo-600" />
                                                        <span className="text-xs font-semibold text-gray-700">{order.orderItems.length} Items</span>
                                                    </div>

                                                    {/* Total Price */}
                                                    <div className="flex items-center gap-2 bg-green-50 rounded-md px-3 py-1.5">
                                                        <Payment className="w-4 h-4 text-green-600" />
                                                        <span className="text-xs font-bold text-gray-900">₹{order.totalPrice?.toFixed(1)}</span>
                                                    </div>

                                                    {/* Order Status */}
                                                    <span className={`px-2.5 py-1 rounded-md font-semibold text-xs flex items-center gap-1 border ${statusDisplay.color}`}>
                                                        {statusDisplay.icon}
                                                        {statusDisplay.label}
                                                    </span>

                                                    {/* Payment Status */}
                                                    <span className={`px-2.5 py-1 rounded-md font-semibold text-xs flex items-center gap-1 border ${paymentColor}`}>
                                                        {(paymentStatus === 'Paid' || paymentStatus === 'Cash on Delivery') && <CheckCircle className="w-3 h-3" />}
                                                        {paymentStatus}
                                                    </span>

                                                </div>

                                                {/* Order Items Preview and Button */}
                                                <div className="flex items-center justify-between gap-3">
                                                    <div className="flex gap-1.5">
                                                        {order.orderItems.slice(0, 4).map((item, index) => (
                                                            <img
                                                                key={index}
                                                                src={item.image}
                                                                alt={item.name}
                                                                className="w-12 h-12 object-cover rounded border border-gray-200"
                                                            />
                                                        ))}
                                                        {order.orderItems.length > 4 && (
                                                            <div className="w-12 h-12 bg-gray-100 rounded border border-gray-200 flex items-center justify-center">
                                                                <span className="text-xs font-bold text-gray-600">
                                                                    +{order.orderItems.length - 4}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* View Details Button */}
                                                    <Link
                                                        to={`/order/${order._id}`}
                                                        className={`flex-shrink-0 inline-flex items-center gap-2 ${theme.components.button.primary} px-5 py-2.5 text-sm group`}
                                                    >
                                                        View Details
                                                        <ArrowForward className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                        </div>
                    </div>
                ) : (
                    <>
                        <div className={`${theme.layout.page} flex items-center justify-center px-4 py-20`}>
                            <div className={`${theme.components.card.elevated} ${theme.spacing.responsive.lg} max-w-lg text-center`}>
                                <div className="bg-gradient-to-br from-indigo-100 to-blue-100 w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <ShoppingBag className="w-14 h-14 text-indigo-600" />
                                </div>
                                <h2 className={`${theme.typography.heading.h2} ${theme.gradients.textPrimary} mb-4`}>
                                    No Orders Yet
                                </h2>
                                <p className="text-gray-600 mb-8 text-base">
                                    You haven't placed any orders with us yet. Start shopping to see your orders here!
                                </p>
                                <Link
                                    to="/products"
                                    className={`inline-flex items-center gap-2 ${theme.components.button.primary} py-3 px-8 text-base`}
                                >
                                    <ShoppingBag className="w-5 h-5" />
                                    Start Shopping
                                </Link>
                            </div>
                        </div>
                    </>
                )
            }

            <Footer />
        </>
    );
};

export default MyOrders;