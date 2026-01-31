import React, { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { Delete, Edit } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProducts, fetchAdminProducts, removeErrors, updateProductStatus } from '../features/admin/adminSlice';
import { toast } from 'react-toastify';
import Loader from '../components/loader';

const ProductList = () => {
    const { products, loading, error, deletError, deletesuccess } = useSelector((state) => state.admin);
    const [searchParams, setSearchParams] = useSearchParams();
    const [stockFilter, setStockFilter] = useState(searchParams.get('stock') || 'all');
    const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || 'all');

    const dispatch = useDispatch();

    // Get unique categories from products
    const categories = useMemo(() => {
        if (!products) return [];
        const uniqueCategories = [...new Set(products.map(p => p.category))].filter(Boolean);
        return uniqueCategories.sort();
    }, [products]);

    // Fetch products on mount and when returning to page
    useEffect(() => {
        dispatch(fetchAdminProducts());
    }, [dispatch])

    // Auto-refresh when page becomes visible (when navigating back)
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (!document.hidden) {
                dispatch(fetchAdminProducts());
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [dispatch]);

    useEffect(() => {
        if (error) {
            toast.error("Failed to fetch product", { autoClose: 1000 });
            dispatch(removeErrors());
        }
    }, [dispatch, error])

    //handle delete error and success
    useEffect(() => {
        if (deletError) {
            toast.error("Failed to delete products", { autoClose: 1000 });
            dispatch(removeErrors());
        }
        if (deletesuccess) {
            toast.success("Product deleted successfully", { autoClose: 1000 });
            dispatch(removeErrors());
        }
    }, [dispatch, deletError, deletesuccess])

    //handle product delete
    const handleDelete = (productId) => {
        const isConfirmed = window.confirm("Are you sure you want to delete this product?");
        if (isConfirmed) {
            dispatch(deleteProducts({id: productId}));
        }
    }
    
    // Filter products based on stock and category filters
    const filteredProducts = useMemo(() => {
        if (!products) return [];

        let filtered = [...products];

        // Apply category filter
        if (categoryFilter !== 'all') {
            filtered = filtered.filter(product => product.category === categoryFilter);
        }

        // Apply stock filter
        if (stockFilter === 'outofstock') {
            filtered = filtered.filter(product => product.stock === 0);
        } else if (stockFilter === 'instock') {
            filtered = filtered.filter(product => product.stock > 0);
        } else if (stockFilter === 'lowstock') {
            filtered = filtered.filter(product => product.stock > 0 && product.stock <= 10);
        }

        return filtered;
    }, [products, stockFilter, categoryFilter]);

    // Handle stock filter change
    const handleFilterChange = (filter) => {
        setStockFilter(filter);
        if (filter === 'all') {
            searchParams.delete('stock');
        } else {
            searchParams.set('stock', filter);
        }
        setSearchParams(searchParams);
    };

    // Handle category filter change
    const handleCategoryChange = (category) => {
        setCategoryFilter(category);
        if (category === 'all') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', category);
        }
        setSearchParams(searchParams);
    };

    // Sync filters from URL on mount
    useEffect(() => {
        const stockParam = searchParams.get('stock');
        const categoryParam = searchParams.get('category');
        if (stockParam) {
            setStockFilter(stockParam);
        }
        if (categoryParam) {
            setCategoryFilter(categoryParam);
        }
    }, [searchParams]);

    //handle product status update
    const handleStatusUpdate = (productId, statusType, currentValue) => {
        // Optimistically update the UI before making the API call
        const statusData = {
            [statusType]: !currentValue
        };
        
        // Update the local state optimistically 
        dispatch(updateProductStatus({ id: productId, statusData }))
            .unwrap()
            .then(() => {
                toast.success(`${statusType.charAt(0).toUpperCase() + statusType.slice(1)} status updated successfully`);
            })
            .catch((error) => {
                toast.error(`Failed to update ${statusType} status`);
                // If the API call fails, we might want to revert the change
                // For now, we'll refetch the products to ensure consistency
                dispatch(fetchAdminProducts());
            });
    }

    if (!products || products.length === 0) {
        return (
            <>
                <Navbar />
                <div className="flex flex-col items-center justify-center text-center py-20 px-4 min-h-[70vh]">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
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
            <PageTitle title="All Products" />

            {
                loading ? (<Loader />) : (
                    <div className="min-h-screen bg-gray-50 py-8">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="mb-6 flex flex-col gap-4">
                                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
                                        <p className="text-gray-600">View and manage all products in the store</p>
                                    </div>

                                    <div className="flex space-x-3">
                                        <Link
                                            to="/admin/createproduct"
                                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                            </svg>
                                            Add Product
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

                                {/* Filters Section */}
                                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                                    <div className="flex flex-col lg:flex-row gap-4">
                                        {/* Stock Filter */}
                                        <div className="flex-1">
                                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Stock Status</label>
                                            <div className="flex flex-wrap gap-2">
                                                <button
                                                    onClick={() => handleFilterChange('all')}
                                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                                                        stockFilter === 'all'
                                                            ? 'bg-indigo-600 text-white'
                                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                    }`}
                                                >
                                                    All ({products?.length || 0})
                                                </button>
                                                <button
                                                    onClick={() => handleFilterChange('outofstock')}
                                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                                                        stockFilter === 'outofstock'
                                                            ? 'bg-red-600 text-white'
                                                            : 'bg-red-50 text-red-700 hover:bg-red-100'
                                                    }`}
                                                >
                                                    Out of Stock ({products?.filter(p => p.stock === 0).length || 0})
                                                </button>
                                                <button
                                                    onClick={() => handleFilterChange('lowstock')}
                                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                                                        stockFilter === 'lowstock'
                                                            ? 'bg-yellow-600 text-white'
                                                            : 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
                                                    }`}
                                                >
                                                    Low Stock ({products?.filter(p => p.stock > 0 && p.stock <= 10).length || 0})
                                                </button>
                                                <button
                                                    onClick={() => handleFilterChange('instock')}
                                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                                                        stockFilter === 'instock'
                                                            ? 'bg-green-600 text-white'
                                                            : 'bg-green-50 text-green-700 hover:bg-green-100'
                                                    }`}
                                                >
                                                    In Stock ({products?.filter(p => p.stock > 0).length || 0})
                                                </button>
                                            </div>
                                        </div>

                                        {/* Category Filter */}
                                        <div className="lg:w-64">
                                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Category</label>
                                            <select
                                                value={categoryFilter}
                                                onChange={(e) => handleCategoryChange(e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm"
                                            >
                                                <option value="all">All Categories ({products?.length || 0})</option>
                                                {categories.map(cat => (
                                                    <option key={cat} value={cat}>
                                                        {cat} ({products?.filter(p => p.category === cat).length || 0})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Clear Filters */}
                                        {(stockFilter !== 'all' || categoryFilter !== 'all') && (
                                            <div className="flex items-end">
                                                <button
                                                    onClick={() => {
                                                        setStockFilter('all');
                                                        setCategoryFilter('all');
                                                        setSearchParams({});
                                                    }}
                                                    className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
                                                >
                                                    Clear Filters
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                                <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        {/* Table Header */}
                                        <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Sl No</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Image</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Name</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Price</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Category</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Stock</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Trending</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Most Liked</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Featured</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Created</th>
                                                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
                                            </tr>
                                        </thead>

                                        {/* Table Body */}
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {filteredProducts.map((product, index) => (
                                                <tr key={product._id || product.id} className="hover:bg-gray-50 transition">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        {product.image && product.image[0] ? (
                                                            <img 
                                                                src={product.image[0].url} 
                                                                alt={product.name} 
                                                                className="h-12 w-12 object-cover rounded-md border border-gray-200"
                                                                onError={(e) => {
                                                                    e.target.src = 'https://via.placeholder.com/150x150?text=No+Image'; // fallback image
                                                                }}
                                                            />
                                                        ) : (
                                                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-12 h-12 flex items-center justify-center">
                                                                <span className="text-gray-500 text-xs">No Image</span>
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-800 font-medium max-w-xs truncate" title={product.name}>
                                                        {product.name}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">₹{product.price?.toFixed(1)}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                            {product.category}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                            ${product.stock > 10 ? 'bg-green-100 text-green-800' : 
                                                              product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 
                                                              'bg-red-100 text-red-800'}`}>
                                                            {product.stock > 0 ? product.stock : 'Out of Stock'}
                                                        </span>
                                                    </td>
                                                    {/* Trending Status */}
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <button 
                                                            onClick={() => handleStatusUpdate(product._id, 'trending', !!product.trending)}
                                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                                                                product.trending ? 'bg-indigo-600' : 'bg-gray-300'
                                                            }`}
                                                        >
                                                            <span 
                                                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                                                    product.trending ? 'translate-x-6' : 'translate-x-1'
                                                                }`}
                                                            />
                                                        </button>
                                                    </td>
                                                    {/* Most Liked Status */}
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <button 
                                                            onClick={() => handleStatusUpdate(product._id, 'mostLiked', !!product.mostLiked)}
                                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                                                                product.mostLiked ? 'bg-indigo-600' : 'bg-gray-300'
                                                            }`}
                                                        >
                                                            <span 
                                                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                                                    product.mostLiked ? 'translate-x-6' : 'translate-x-1'
                                                                }`}
                                                            />
                                                        </button>
                                                    </td>
                                                    {/* Featured Status */}
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <button 
                                                            onClick={() => handleStatusUpdate(product._id, 'featured', !!product.featured)}
                                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                                                                product.featured ? 'bg-indigo-600' : 'bg-gray-300'
                                                            }`}
                                                        >
                                                            <span 
                                                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                                                    product.featured ? 'translate-x-6' : 'translate-x-1'
                                                                }`}
                                                            />
                                                        </button>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {new Date(product.createdAt).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <div className="flex items-center space-x-3">
                                                            <Link 
                                                                to={`/admin/product/${product._id}`} 
                                                                className="p-2 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 rounded-full transition"
                                                                title="Edit Product"
                                                            >
                                                                <Edit />
                                                            </Link>
                                                            <button 
                                                                onClick={() => handleDelete(product._id)} 
                                                                className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-full transition"
                                                                title="Delete Product"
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
                                            Showing <span className="font-medium">{filteredProducts.length}</span> of {products.length} products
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
                )
            }

            <Footer />
        </>
    );
};

export default ProductList;
