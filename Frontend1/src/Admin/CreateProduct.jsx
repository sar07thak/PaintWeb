import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createProducts, removeCreatesuccess, removeErrors, removeSuccess } from '../features/admin/adminSlice';
import { toast } from 'react-toastify';

const CreateProduct =() => {
    const [name, setProductName] = useState('');
    const [brand, setBrand] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [stock, setStock] = useState('');
    const [trending, setTrending] = useState(false);
    const [mostLiked, setMostLiked] = useState(false);
    const [featured, setFeatured] = useState(false);
    const [images, setImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [useVariants, setUseVariants] = useState(false);
    const [variants, setVariants] = useState([]);

    const categories =["Distemper", "Enamel", "Emulsion", "Putty", "Wood Polish", "Primer", "Roller", "Stencils", "Brushes", "Stainer", "Cement", "Plaster of Paris"];
    const { createsuccess, loading, error } = useSelector((state) => state.admin);
    const dispatch = useDispatch();


        // Handle file input change
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        // Add new files to existing ones instead of replacing
        const newImages = [...images, ...files];
        setImages(newImages);
        
        // Create new preview URLs for all images
        const newPreviews = newImages.map(file => URL.createObjectURL(file));
        setImagePreviews(newPreviews);
    };

    // Function to remove a specific image
    const removeImage = (indexToRemove) => {
        const newImages = images.filter((_, index) => index !== indexToRemove);
        const newPreviews = imagePreviews.filter((_, index) => index !== indexToRemove);

        // Revoke object URLs to free memory
        imagePreviews.forEach((preview, index) => {
            if (index === indexToRemove) {
                URL.revokeObjectURL(preview);
            }
        });

        setImages(newImages);
        setImagePreviews(newPreviews);
    };

    // Variant management functions
    const addVariant = () => {
        const newVariant = { size: '', price: '', mrp: '', discount: '', stock: '', isAvailable: true };
        // Add color fields for Enamel products
        if (category === 'Enamel') {
            newVariant.colorName = '';
            newVariant.colorHex = '#FFFFFF';
        }
        setVariants([...variants, newVariant]);
    };

    const removeVariant = (index) => {
        setVariants(variants.filter((_, i) => i !== index));
    };

    const updateVariant = (index, field, value) => {
        const newVariants = [...variants];
        newVariants[index][field] = value;
        setVariants(newVariants);
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        const myForm = new FormData();
        myForm.set("name", name);
        if (brand) myForm.set("brand", brand);
        myForm.set("description", description);
        myForm.set("category", category);
        myForm.set("trending", trending);
        myForm.set("mostLiked", mostLiked);
        myForm.set("featured", featured);

        // If using variants, send variants data; otherwise, use base price/stock
        if (useVariants && variants.length > 0) {
            // Clean variants data
            const cleanedVariants = variants.map(variant => {
                const variantData = {
                    size: variant.size.trim(),
                    price: parseFloat(variant.price),
                    stock: parseInt(variant.stock),
                    isAvailable: variant.isAvailable
                };

                // Include optional MRP if provided
                if (variant.mrp && variant.mrp !== '') {
                    variantData.mrp = parseFloat(variant.mrp);
                }

                // Include discount if provided (default to 0)
                variantData.discount = variant.discount ? parseFloat(variant.discount) : 0;

                // Include color if product is Enamel and color is provided
                if (category === 'Enamel' && variant.colorName && variant.colorHex) {
                    variantData.color = {
                        name: variant.colorName.trim(),
                        hex: variant.colorHex.trim()
                    };
                }

                return variantData;
            });

            myForm.set("variants", JSON.stringify(cleanedVariants));
            // Set base price to minimum variant price for display
            const minPrice = Math.min(...cleanedVariants.map(v => v.price).filter(p => p > 0));
            myForm.set("price", minPrice || 0);
            // Set base stock to total of all variants
            const totalStock = cleanedVariants.reduce((sum, v) => sum + v.stock, 0);
            myForm.set("stock", totalStock);
        } else {
            myForm.set("price", price);
            myForm.set("stock", stock);
        }

        images.forEach((img) => {
            myForm.append("images", img);
        })

        dispatch(createProducts(myForm));
    };

    // Cleanup object URLs when component unmounts or when images are cleared
    useEffect(() => {
        return () => {
            // Revoke all object URLs to prevent memory leaks
            imagePreviews.forEach(preview => URL.revokeObjectURL(preview));
        };
    }, []);

    useEffect(() => {
        if (error) {
            toast.error(error, { autoClose: 1000 });
            dispatch(removeErrors());
        }
        if (createsuccess) {
            toast.success("Product created successfully", { autoClose: 1000 });
            dispatch(removeCreatesuccess());
            // Revoke object URLs when form is reset after successful submission
            imagePreviews.forEach(preview => URL.revokeObjectURL(preview));
            setProductName("");
            setBrand("");
            setPrice("");
            setDescription("");
            setCategory("");
            setStock("");
            setImages([]);
            setImagePreviews([]);
            setUseVariants(false);
            setVariants([]);
        }
    }, [error, dispatch, createsuccess]);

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

                                    {/* Brand Name */}
                                    <div className="md:col-span-2">
                                        <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">Brand Name (Optional)</label>
                                        <input
                                            type="text"
                                            id="brand"
                                            placeholder="Enter brand name (e.g., Asian Paints, Pidilite)"
                                            value={brand}
                                            onChange={(e) => setBrand(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                        />
                                    </div>

                                    {/* Use Variants Toggle */}
                                    <div className="md:col-span-2">
                                        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                                            <div>
                                                <label htmlFor="useVariants" className="block text-sm font-medium text-gray-700">
                                                    Product has multiple sizes/variants?
                                                </label>
                                                <p className="text-xs text-gray-500 mt-1">Enable this for products with different sizes (e.g., 1L, 4L, 10L)</p>
                                            </div>
                                            <input
                                                type="checkbox"
                                                id="useVariants"
                                                checked={useVariants}
                                                onChange={(e) => {
                                                    setUseVariants(e.target.checked);
                                                    if (e.target.checked && variants.length === 0) {
                                                        addVariant();
                                                    }
                                                }}
                                                className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                            />
                                        </div>
                                    </div>

                                    {/* Variants Section */}
                                    {useVariants && (
                                        <div className="md:col-span-2 space-y-4">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-sm font-medium text-gray-700">Product Variants</h3>
                                                <button
                                                    type="button"
                                                    onClick={addVariant}
                                                    className="px-3 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition flex items-center gap-1"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                                    </svg>
                                                    Add Variant
                                                </button>
                                            </div>

                                            {variants.map((variant, index) => (
                                                <div key={index} className="p-4 border border-gray-300 rounded-lg bg-gray-50 space-y-3">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-sm font-medium text-gray-700">Variant {index + 1}</span>
                                                        {variants.length > 1 && (
                                                            <button
                                                                type="button"
                                                                onClick={() => removeVariant(index)}
                                                                className="text-red-600 hover:text-red-800 text-sm flex items-center gap-1"
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                                                </svg>
                                                                Remove
                                                            </button>
                                                        )}
                                                    </div>

                                                    {/* Color fields for Enamel products */}
                                                    {category === 'Enamel' && (
                                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                                                            <div className="md:col-span-2">
                                                                <label className="block text-xs font-medium text-gray-700 mb-1">Color Name *</label>
                                                                <input
                                                                    type="text"
                                                                    placeholder="e.g., Dark Red, Ocean Blue"
                                                                    value={variant.colorName || ''}
                                                                    onChange={(e) => updateVariant(index, 'colorName', e.target.value)}
                                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                                                                    required
                                                                />
                                                            </div>
                                                            <div>
                                                                <label className="block text-xs font-medium text-gray-700 mb-1">Color *</label>
                                                                <div className="flex gap-2 items-center">
                                                                    <input
                                                                        type="color"
                                                                        value={variant.colorHex || '#FFFFFF'}
                                                                        onChange={(e) => updateVariant(index, 'colorHex', e.target.value)}
                                                                        className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                                                                        required
                                                                    />
                                                                    <input
                                                                        type="text"
                                                                        value={variant.colorHex || '#FFFFFF'}
                                                                        onChange={(e) => updateVariant(index, 'colorHex', e.target.value)}
                                                                        className="flex-1 px-2 py-2 border border-gray-300 rounded-lg text-xs"
                                                                        pattern="^#[0-9A-Fa-f]{6}$"
                                                                        placeholder="#FFFFFF"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                                        <div>
                                                            <label className="block text-xs font-medium text-gray-700 mb-1">Size/Weight *</label>
                                                            <input
                                                                type="text"
                                                                placeholder="e.g., 1L, 500gm, 5kg"
                                                                value={variant.size}
                                                                onChange={(e) => updateVariant(index, 'size', e.target.value)}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-xs font-medium text-gray-700 mb-1">Price (₹) *</label>
                                                            <input
                                                                type="number"
                                                                placeholder="Enter price"
                                                                value={variant.price}
                                                                onChange={(e) => updateVariant(index, 'price', e.target.value)}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-xs font-medium text-gray-700 mb-1">Stock *</label>
                                                            <input
                                                                type="number"
                                                                placeholder="Stock quantity"
                                                                value={variant.stock}
                                                                onChange={(e) => updateVariant(index, 'stock', e.target.value)}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                                                        <div>
                                                            <label className="block text-xs font-medium text-gray-700 mb-1">MRP (₹)</label>
                                                            <input
                                                                type="number"
                                                                placeholder="Maximum Retail Price (optional)"
                                                                value={variant.mrp}
                                                                onChange={(e) => updateVariant(index, 'mrp', e.target.value)}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-xs font-medium text-gray-700 mb-1">Discount (%)</label>
                                                            <input
                                                                type="number"
                                                                placeholder="Discount percentage (optional)"
                                                                value={variant.discount}
                                                                min="0"
                                                                max="100"
                                                                onChange={(e) => updateVariant(index, 'discount', e.target.value)}
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id={`available-${index}`}
                                                            checked={variant.isAvailable}
                                                            onChange={(e) => updateVariant(index, 'isAvailable', e.target.checked)}
                                                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                                        />
                                                        <label htmlFor={`available-${index}`} className="ml-2 block text-xs text-gray-700">
                                                            Available for purchase
                                                        </label>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Price - Only show if NOT using variants */}
                                    {!useVariants && (
                                        <>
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
                                        </>
                                    )}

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
                                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                                        <textarea
                                            id="description"
                                            placeholder="Enter product description"
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                            rows="4"
                                        ></textarea>
                                    </div>

                                    {/* Product Status Checkboxes */}
                                    <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                id="trending"
                                                checked={trending}
                                                onChange={(e) => setTrending(e.target.checked)}
                                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                            />
                                            <label htmlFor="trending" className="ml-2 block text-sm text-gray-700">
                                                Trending
                                            </label>
                                        </div>
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                id="mostLiked"
                                                checked={mostLiked}
                                                onChange={(e) => setMostLiked(e.target.checked)}
                                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                            />
                                            <label htmlFor="mostLiked" className="ml-2 block text-sm text-gray-700">
                                                Most Liked
                                            </label>
                                        </div>
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                id="featured"
                                                checked={featured}
                                                onChange={(e) => setFeatured(e.target.checked)}
                                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                            />
                                            <label htmlFor="featured" className="ml-2 block text-sm text-gray-700">
                                                Featured
                                            </label>
                                        </div>
                                    </div>

                                    {/* File Input */}
                                    <div className="md:col-span-2">
                                        <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-1">Product Images</label>
                                        <div className="flex flex-col space-y-2">
                                            <input
                                                type="file"
                                                id="images"
                                                name="productImages"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                                multiple
                                                className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-100 file:text-indigo-700 hover:file:bg-indigo-200 transition"
                                            />
                                            {images.length > 0 ? (
                                                <div className="flex justify-between items-center">
                                                    <p className="text-sm text-gray-600">
                                                        {images.length} image{images.length !== 1 ? 's' : ''} selected
                                                    </p>
                                                    <button
                                                        type="button"
                                                        className="text-xs text-red-500 hover:text-red-700"
                                                        onClick={() => {
                                                            // Revoke all object URLs to free memory
                                                            imagePreviews.forEach(preview => URL.revokeObjectURL(preview));
                                                            setImages([]);
                                                            setImagePreviews([]);
                                                        }}
                                                    >
                                                        Clear all
                                                    </button>
                                                </div>
                                            ) : (
                                                <p className="text-sm text-gray-400 italic">No images selected yet</p>
                                            )}
                                            <p className="mt-1 text-xs text-gray-500">Select multiple images for the product (you can select multiple times)</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Image Previews */}
                                {imagePreviews.length > 0 && (
                                    <div className="mt-6">
                                        <h3 className="text-sm font-medium text-gray-700 mb-3">Selected Image Previews</h3>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                            {imagePreviews.map((image, index) => (
                                                <div key={index} className="relative group border border-gray-200 rounded-lg overflow-hidden">
                                                    <img
                                                        src={image}
                                                        alt={`Product Preview ${index + 1}`}
                                                        className="h-32 w-full object-cover"
                                                    />
                                                    <div className="absolute top-1 right-1 flex space-x-1">
                                                        <span className="bg-indigo-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                                            {index + 1}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600 transition"
                                                            onClick={() => removeImage(index)}
                                                            aria-label={`Remove image ${index + 1}`}
                                                        >
                                                            ×
                                                        </button>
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
