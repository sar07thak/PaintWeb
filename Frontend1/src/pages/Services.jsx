import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import theme from '../styles/theme';
import { CheckCircleOutline, HomeWork, Brush, ColorLens, Build } from '@mui/icons-material';
import { toast } from 'react-toastify';
import axios from '../api/axios';

const Services = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceType: '',
    propertyType: '',
    area: '',
    preferredDate: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Available services
  const services = [
    {
      id: 'interior',
      title: 'Interior Painting',
      description: 'Transform your indoor spaces with professional interior painting services',
      icon: <HomeWork className="text-4xl" />,
      features: ['Wall Preparation', 'Premium Quality Paints', 'Color Consultation', 'Clean Finish']
    },
    {
      id: 'exterior',
      title: 'Exterior Painting',
      description: 'Protect and beautify your property with weather-resistant exterior painting',
      icon: <Brush className="text-4xl" />,
      features: ['Weather Protection', 'Durability Guaranteed', 'Surface Preparation', 'Professional Team']
    },
    {
      id: 'texture',
      title: 'Texture & Design',
      description: 'Add unique textures and decorative designs to your walls',
      icon: <ColorLens className="text-4xl" />,
      features: ['Custom Designs', 'Texture Options', 'Creative Patterns', 'Expert Application']
    },
    {
      id: 'waterproofing',
      title: 'Waterproofing',
      description: 'Protect your property from water damage with professional waterproofing',
      icon: <Build className="text-4xl" />,
      features: ['Leak Prevention', 'Long-lasting Protection', 'Quality Materials', 'Expert Installation']
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.serviceType) {
      toast.error('Please fill in all required fields', { autoClose: 2000 });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post('/api/v1/bookservice', formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        toast.success(response.data.message, {
          autoClose: 3000
        });
        toast.info("Please check your Spam/Junk folder for the confirmation email.", {
          autoClose: 8000,
          toastId: "spamnotice",
          style: { background: '#fef3c7', color: '#92400e' }
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          serviceType: '',
          propertyType: '',
          area: '',
          preferredDate: '',
          message: ''
        });
      } else {
        toast.error(response.data.message || 'Failed to book service', { autoClose: 2000 });
      }
    } catch (error) {
      console.error('Service booking error:', error);
      toast.error(
        error.response?.data?.message || 'Failed to submit booking. Please try again.',
        { autoClose: 2000 }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageTitle title="Services - Book Paint Services" />
      <Navbar />

      <div className={theme.layout.page}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <img
                src="/images/logo.png"
                alt="Logo"
                className="h-20 sm:h-24 w-auto"
              />
            </div>
            <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Professional Services
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Painting Services
            </h1>
            <p className="max-w-2xl mx-auto text-base text-gray-600 leading-relaxed">
              Choose from our wide range of professional painting services. We deliver quality workmanship with attention to detail.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {services.map((service) => (
              <div
                key={service.id}
                className={`${theme.components.card.base} p-6 hover:shadow-xl transition-all duration-300 cursor-pointer`}
                onClick={() => setFormData(prev => ({ ...prev, serviceType: service.id }))}
              >
                <div className="text-indigo-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircleOutline className="text-green-500 text-sm mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Booking Form Section */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 lg:p-10">
            <div className="text-center mb-8">
              <h2 className={`${theme.typography.heading.h2} ${theme.gradients.textPrimary} mb-3`}>
                Book a Service
              </h2>
              <p className="text-gray-600">
                Fill out the form below and our team will contact you to discuss your painting needs
              </p>
            </div>

            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={theme.components.input.base}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={theme.components.input.base}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={theme.components.input.base}
                    placeholder="+91 1234567890"
                    required
                  />
                </div>

                {/* Service Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    className={theme.components.input.base}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="interior">Interior Painting</option>
                    <option value="exterior">Exterior Painting</option>
                    <option value="texture">Texture & Design</option>
                    <option value="waterproofing">Waterproofing</option>
                  </select>
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Type
                  </label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                    className={theme.components.input.base}
                  >
                    <option value="">Select property type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="office">Office</option>
                    <option value="industrial">Industrial</option>
                  </select>
                </div>

                {/* Area (Sq. Ft.) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Approximate Area (Sq. Ft.)
                  </label>
                  <input
                    type="number"
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    className={theme.components.input.base}
                    placeholder="e.g., 1000"
                  />
                </div>

                {/* Preferred Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Start Date
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    className={theme.components.input.base}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                {/* Address - Full Width */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={theme.components.input.base}
                    placeholder="Enter property address"
                  />
                </div>

                {/* Message - Full Width */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Details / Requirements
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className={theme.components.input.base}
                    placeholder="Tell us more about your requirements, color preferences, or any specific needs..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-8 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${theme.components.button.primary} px-8 py-3 text-base ${
                    isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? 'Submitting...' : 'Book Service Now'}
                </button>
                <p className="text-xs text-gray-500 mt-4">
                  By submitting this form, you agree to our terms and conditions
                </p>
              </div>
            </form>
          </div>

          {/* Why Choose Us Section */}
          <div className="mt-12 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our Services?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">✓</div>
                <h3 className="font-semibold mb-2">Quality Assured</h3>
                <p className="text-sm text-blue-100">Premium materials and expert workmanship</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">⏱️</div>
                <h3 className="font-semibold mb-2">Timely Completion</h3>
                <p className="text-sm text-blue-100">Projects completed on schedule</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">💰</div>
                <h3 className="font-semibold mb-2">Competitive Pricing</h3>
                <p className="text-sm text-blue-100">Best value for your investment</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🎨</div>
                <h3 className="font-semibold mb-2">Free Consultation</h3>
                <p className="text-sm text-blue-100">Expert advice on colors and finishes</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Services;
