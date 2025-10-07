import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createProducts, removeCreatesuccess, removeErrors, removeSuccess } from '../features/admin/adminSlice';
import { toast } from 'react-toastify';

const CreateProduct =() => {
    const [name, setProductName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [stock, setStock] = useState('');
    const [images, setImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);

    const categories =["SHIRT", "MOBILE", "TV", "RING", "SHOES", "WATCH", "BAG", "PANT", "T-SHIRT","Fruits"];
    const { createsuccess, loading, error } = useSelector((state) => state.admin);
    const dispatch = useDispatch();


        // Handle file input change
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setImages(files); // store the File objects
        setImagePreviews(files.map(file => URL.createObjectURL(file))); // preview URLs
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const myForm = new FormData();
        myForm.set("name", name);
        myForm.set("price", price);
        myForm.set("description", description);
        myForm.set("category", category);
        myForm.set("stock", stock);
        images.forEach((img) => {
            myForm.append("images", img);
        })

        dispatch(createProducts(myForm));
    };

    useEffect(() => {
        if (error) {
            toast.error(error, { autoClose: 1000 });
            dispatch(removeErrors());
        }
        if (createsuccess) {
            toast.success("Product created successfully", { autoClose: 1000 });
            dispatch(removeCreatesuccess());
            setProductName("");
            setPrice("");
            setDescription("");
            setCategory("");
            setStock("");
            setImages([]);
            setImagePreviews([]);
        }
    }, [error, dispatch,  createsuccess]);

    return (
        <>
            <Navbar />
            <PageTitle title="Create Product" />

            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">Create Product</h1>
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
                    
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="px-6 py-8 sm:p-10">
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-gray-900">Create New Product</h1>
                                <p className="mt-2 text-gray-600">Fill in the details below to add a new product to your store</p>
                            </div>
                            
                            <form className="space-y-6" onSubmit={handleSubmit} encType='multipart/form-data'>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Product Name */}
                                    <div className="md:col-span-2">
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder="Enter product name"
                                            value={name}
                                            onChange={(e) => setProductName(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                            required
                                        />
                                    </div>

                                    {/* Price */}
                                    <div>
                                        <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                                        <input
                                            type="number"
                                            id="price"
                                            placeholder="Enter product price"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                            required
                                        />
                                    </div>

                                    {/* Stock */}
                                    <div>
                                        <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                                        <input
                                            type="number"
                                            id="stock"
                                            placeholder="Enter product stock"
                                            value={stock}
                                            onChange={(e) => setStock(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                            required
                                        />
                                    </div>

                                    {/* Category */}
                                    <div className="md:col-span-2">
                                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                        <select
                                            id="category"
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white transition"
                                            required
                                        >
                                            <option value="">Choose a Category</option>
                                            {
                                                categories.map((item, index) => {
                                                    return <option value={item} key={item}>{item}</option>
                                                })
                                            }
                                        </select>
                                    </div>

                                    {/* Description */}
                                    <div className="md:col-span-2">
                                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                        <textarea
                                            id="description"
                                            placeholder="Enter product description"
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                            rows="4"
                                            required
                                        ></textarea>
                                    </div>

                                    {/* File Input */}
                                    <div className="md:col-span-2">
                                        <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-1">Product Images</label>
                                        <input
                                            type="file"
                                            id="images"
                                            name="productImages"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            multiple
                                            className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-100 file:text-indigo-700 hover:file:bg-indigo-200 transition"
                                        />
                                        <p className="mt-1 text-xs text-gray-500">Select multiple images for the product</p>
                                    </div>
                                </div>

                                {/* Image Previews */}
                                {imagePreviews.length > 0 && (
                                    <div className="mt-6">
                                        <h3 className="text-sm font-medium text-gray-700 mb-3">Image Previews</h3>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                            {imagePreviews.map((image, index) => (
                                                <div key={index} className="relative group">
                                                    <img
                                                        src={image}
                                                        alt="Product Preview"
                                                        className="h-24 w-full object-cover rounded-lg border border-gray-200"
                                                    />
                                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition flex items-center justify-center">
                                                        <span className="text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition">Image {index + 1}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <div className="mt-8">
                                    <button
                                        type="submit"
                                        className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition ${loading?"bg-gray-400 cursor-not-allowed":""}`}
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <span className="flex items-center">
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Creating Product...
                                            </span>
                                        ) : "Create Product"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CreateProduct;
