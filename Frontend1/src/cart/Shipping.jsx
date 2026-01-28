import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import { Country, State, City } from 'country-state-city';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { saveshippingInfo } from '../features/cart/cartSlice';
import { getSavedAddresses, addAddress, deleteAddress, setDefaultAddress } from '../features/user/userSlice.jsx';
import Footer from '../components/Footer';
import {
    LocationOn,
    Home,
    Business,
    Add,
    Delete,
    CheckCircle,
    LocalShipping,
    Phone,
    Place,
    Star,
    ArrowForward,
    ArrowBack
} from '@mui/icons-material';

const Shipping = () => {
    const { shippingInfo, cartItems } = useSelector(state => state.cart);
    const { savedAddresses, addressLoading, user } = useSelector(state => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [saveAddress, setSaveAddress] = useState(true);

    // Form states
    const [label, setLabel] = useState('Home');
    const [address, setAddress] = useState('');
    const [pincode, setPincode] = useState('');
    const [phone, setPhone] = useState('');
    const [selectedCountry, setSelectedCountry] = useState('IN');
    const [selectedState, setSelectedState] = useState('');
    const [selectedCity, setSelectedCity] = useState('');

    // Load saved addresses on mount
    useEffect(() => {
        dispatch(getSavedAddresses());
    }, [dispatch]);

    // Set default address as selected
    useEffect(() => {
        if (savedAddresses.length > 0 && !selectedAddressId) {
            const defaultAddr = savedAddresses.find(addr => addr.isDefault);
            if (defaultAddr) {
                setSelectedAddressId(defaultAddr._id);
            } else {
                setSelectedAddressId(savedAddresses[0]._id);
            }
        }
    }, [savedAddresses, selectedAddressId]);

    // Pre-fill form if shipping info exists
    useEffect(() => {
        if (shippingInfo && !savedAddresses.length) {
            setAddress(shippingInfo.address || '');
            setPincode(shippingInfo.pincode || '');
            setPhone(shippingInfo.phone || '');
            setSelectedCountry(shippingInfo.selectedCountry || 'IN');
            setSelectedState(shippingInfo.selectedState || '');
            setSelectedCity(shippingInfo.selectedCity || '');
        }
    }, [shippingInfo, savedAddresses]);

    const handleCountryChange = (e) => {
        setSelectedCountry(e.target.value);
        setSelectedState('');
        setSelectedCity('');
    };

    const handleStateChange = (e) => {
        setSelectedState(e.target.value);
        setSelectedCity('');
    };

    const handleAddAddress = async (e) => {
        e.preventDefault();

        if (phone.length < 10) {
            toast.error("Phone number should be 10 digits", { autoClose: 2000 });
            return;
        }

        if (!address || !selectedCountry || !selectedState || !selectedCity || !pincode) {
            toast.error("Please fill all fields", { autoClose: 2000 });
            return;
        }

        const addressData = {
            label,
            address,
            city: selectedCity,
            state: selectedState,
            country: selectedCountry,
            pincode,
            phone,
            isDefault: savedAddresses.length === 0
        };

        try {
            await dispatch(addAddress(addressData)).unwrap();
            toast.success("Address saved successfully!", { autoClose: 1500 });
            setShowAddForm(false);
            resetForm();
        } catch (error) {
            toast.error("Failed to save address", { autoClose: 2000 });
        }
    };

    const resetForm = () => {
        setLabel('Home');
        setAddress('');
        setPincode('');
        setPhone('');
        setSelectedCountry('IN');
        setSelectedState('');
        setSelectedCity('');
    };

    const handleDeleteAddress = async (addressId) => {
        if (window.confirm("Delete this address?")) {
            try {
                await dispatch(deleteAddress(addressId)).unwrap();
                toast.success("Address deleted", { autoClose: 1500 });
                if (selectedAddressId === addressId) {
                    setSelectedAddressId(null);
                }
            } catch (error) {
                toast.error("Failed to delete address", { autoClose: 2000 });
            }
        }
    };

    const handleSetDefault = async (addressId) => {
        try {
            await dispatch(setDefaultAddress(addressId)).unwrap();
            toast.success("Default address updated", { autoClose: 1500 });
        } catch (error) {
            toast.error("Failed to update", { autoClose: 2000 });
        }
    };

    const handleContinue = () => {
        if (selectedAddressId) {
            const selectedAddr = savedAddresses.find(addr => addr._id === selectedAddressId);
            if (selectedAddr) {
                dispatch(saveshippingInfo({
                    address: selectedAddr.address,
                    pincode: selectedAddr.pincode,
                    phone: selectedAddr.phone,
                    selectedCountry: selectedAddr.country,
                    selectedState: selectedAddr.state,
                    selectedCity: selectedAddr.city
                }));
                navigate("/order/confirm");
            }
        } else if (showAddForm || savedAddresses.length === 0) {
            // Use form data
            if (phone.length < 10) {
                toast.error("Phone number should be 10 digits", { autoClose: 2000 });
                return;
            }
            if (!address || !selectedCountry || !selectedState || !selectedCity || !pincode) {
                toast.error("Please fill all fields", { autoClose: 2000 });
                return;
            }

            // Save address if checkbox is checked
            if (saveAddress) {
                const addressData = {
                    label,
                    address,
                    city: selectedCity,
                    state: selectedState,
                    country: selectedCountry,
                    pincode,
                    phone,
                    isDefault: savedAddresses.length === 0
                };
                dispatch(addAddress(addressData));
            }

            dispatch(saveshippingInfo({
                address,
                pincode,
                phone,
                selectedCountry,
                selectedState,
                selectedCity
            }));
            navigate("/order/confirm");
        } else {
            toast.error("Please select or add an address", { autoClose: 2000 });
        }
    };

    const getCountryName = (code) => {
        const country = Country.getCountryByCode(code);
        return country ? country.name : code;
    };

    const getStateName = (countryCode, stateCode) => {
        const state = State.getStateByCodeAndCountry(stateCode, countryCode);
        return state ? state.name : stateCode;
    };

    // Calculate order summary
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal >= 5000 ? 0 : 500;
    const total = subtotal + shipping;

    return (
        <>
            <PageTitle title="Shipping" />
            <Navbar />

            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
                <div className="max-w-6xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4">
                            <LocalShipping className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-800">Shipping Address</h1>
                        <p className="text-gray-500 mt-2">Select or add a delivery address</p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8">

                        {/* Left - Address Section */}
                        <div className="flex-1">

                            {/* Saved Addresses */}
                            {savedAddresses.length > 0 && !showAddForm && (
                                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                                            <LocationOn className="text-indigo-500" />
                                            Saved Addresses
                                        </h2>
                                        <button
                                            onClick={() => setShowAddForm(true)}
                                            className="flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-medium text-sm"
                                        >
                                            <Add fontSize="small" />
                                            Add New
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        {savedAddresses.map((addr) => (
                                            <div
                                                key={addr._id}
                                                onClick={() => setSelectedAddressId(addr._id)}
                                                className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                                    selectedAddressId === addr._id
                                                        ? 'border-indigo-500 bg-indigo-50'
                                                        : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                                                }`}
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-start gap-3">
                                                        <div className={`p-2 rounded-lg ${
                                                            addr.label === 'Home' ? 'bg-blue-100' :
                                                            addr.label === 'Office' ? 'bg-amber-100' : 'bg-gray-100'
                                                        }`}>
                                                            {addr.label === 'Home' ? <Home className="text-blue-600" /> :
                                                             addr.label === 'Office' ? <Business className="text-amber-600" /> :
                                                             <Place className="text-gray-600" />}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-semibold text-gray-800">{addr.label}</span>
                                                                {addr.isDefault && (
                                                                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                                                                        Default
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-gray-600 text-sm mt-1">{addr.address}</p>
                                                            <p className="text-gray-500 text-sm">
                                                                {addr.city}, {getStateName(addr.country, addr.state)}, {getCountryName(addr.country)} - {addr.pincode}
                                                            </p>
                                                            <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                                                                <Phone fontSize="small" className="text-gray-400" />
                                                                {addr.phone}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        {selectedAddressId === addr._id && (
                                                            <CheckCircle className="text-indigo-500" />
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Action buttons */}
                                                <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100">
                                                    {!addr.isDefault && (
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); handleSetDefault(addr._id); }}
                                                            className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
                                                        >
                                                            <Star fontSize="small" />
                                                            Set as Default
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); handleDeleteAddress(addr._id); }}
                                                        className="text-xs text-red-500 hover:text-red-600 font-medium flex items-center gap-1 ml-auto"
                                                    >
                                                        <Delete fontSize="small" />
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Add Address Form */}
                            {(showAddForm || savedAddresses.length === 0) && (
                                <div className="bg-white rounded-2xl shadow-lg p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                                            <Add className="text-indigo-500" />
                                            {savedAddresses.length === 0 ? 'Add Shipping Address' : 'Add New Address'}
                                        </h2>
                                        {savedAddresses.length > 0 && (
                                            <button
                                                onClick={() => setShowAddForm(false)}
                                                className="text-gray-500 hover:text-gray-700 text-sm font-medium"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>

                                    <form onSubmit={handleAddAddress}>
                                        {/* Address Label */}
                                        <div className="mb-5">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Address Type</label>
                                            <div className="flex gap-3">
                                                {['Home', 'Office', 'Other'].map((type) => (
                                                    <button
                                                        key={type}
                                                        type="button"
                                                        onClick={() => setLabel(type)}
                                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                                                            label === type
                                                                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                                                                : 'border-gray-200 hover:border-indigo-300'
                                                        }`}
                                                    >
                                                        {type === 'Home' ? <Home fontSize="small" /> :
                                                         type === 'Office' ? <Business fontSize="small" /> :
                                                         <Place fontSize="small" />}
                                                        {type}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            {/* Address */}
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Address *</label>
                                                <textarea
                                                    value={address}
                                                    onChange={(e) => setAddress(e.target.value)}
                                                    placeholder="House/Flat No., Building, Street, Area"
                                                    rows="2"
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                                    required
                                                />
                                            </div>

                                            {/* Country */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                                                <select
                                                    value={selectedCountry}
                                                    onChange={handleCountryChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                                                    required
                                                >
                                                    <option value="">Select Country</option>
                                                    {Country.getAllCountries().map((country) => (
                                                        <option key={country.isoCode} value={country.isoCode}>
                                                            {country.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {/* State */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                                                <select
                                                    value={selectedState}
                                                    onChange={handleStateChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                                                    required
                                                    disabled={!selectedCountry}
                                                >
                                                    <option value="">Select State</option>
                                                    {State.getStatesOfCountry(selectedCountry).map((state) => (
                                                        <option key={state.isoCode} value={state.isoCode}>
                                                            {state.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {/* City */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                                                <select
                                                    value={selectedCity}
                                                    onChange={(e) => setSelectedCity(e.target.value)}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                                                    required
                                                    disabled={!selectedState}
                                                >
                                                    <option value="">Select City</option>
                                                    {City.getCitiesOfState(selectedCountry, selectedState).map((city) => (
                                                        <option key={city.name} value={city.name}>
                                                            {city.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {/* Pincode */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
                                                <input
                                                    type="text"
                                                    value={pincode}
                                                    onChange={(e) => setPincode(e.target.value)}
                                                    placeholder="Enter pincode"
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                    required
                                                />
                                            </div>

                                            {/* Phone */}
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                                <input
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    placeholder="10-digit mobile number"
                                                    maxLength={10}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Save Address Checkbox */}
                                        <div className="mt-5 flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                id="saveAddress"
                                                checked={saveAddress}
                                                onChange={(e) => setSaveAddress(e.target.checked)}
                                                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                            />
                                            <label htmlFor="saveAddress" className="text-sm text-gray-600">
                                                Save this address for future orders
                                            </label>
                                        </div>
                                    </form>
                                </div>
                            )}
                        </div>

                        {/* Right - Order Summary */}
                        <div className="lg:w-96">
                            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
                                <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>

                                <div className="space-y-3 mb-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Items ({cartItems.length})</span>
                                        <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Shipping</span>
                                        <span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>
                                            {shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}
                                        </span>
                                    </div>
                                    {shipping > 0 && (
                                        <p className="text-xs text-indigo-600 bg-indigo-50 p-2 rounded-lg">
                                            Add ₹{(5000 - subtotal).toFixed(2)} more for FREE shipping!
                                        </p>
                                    )}
                                </div>

                                <div className="border-t pt-4 mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-lg font-semibold">Total</span>
                                        <span className="text-xl font-bold text-indigo-600">₹{total.toFixed(2)}</span>
                                    </div>
                                </div>

                                {/* Continue Button */}
                                <button
                                    onClick={handleContinue}
                                    disabled={addressLoading}
                                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {addressLoading ? (
                                        'Processing...'
                                    ) : (
                                        <>
                                            Continue to Review
                                            <ArrowForward />
                                        </>
                                    )}
                                </button>

                                <button
                                    onClick={() => navigate('/cart')}
                                    className="w-full mt-3 text-gray-600 font-medium py-2 hover:text-indigo-600 transition-colors flex items-center justify-center gap-1"
                                >
                                    <ArrowBack fontSize="small" />
                                    Back to Cart
                                </button>

                                {/* Secure Checkout */}
                                <div className="mt-4 text-center">
                                    <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                                        <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        Secure Checkout
                                    </p>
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

export default Shipping;
