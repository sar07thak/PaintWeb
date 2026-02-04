import React, { useState } from 'react';
import Navbar from '../components/Navbar'; // Assuming you have these components
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { toast } from 'react-toastify';
import axios from '../api/axios';

// --- Reusable Icon Components ---
const PhoneIcon = () => <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>;
const EmailIcon = () => <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>;
const LocationIcon = () => <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>;

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields', { autoClose: 2000 });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post('/api/v1/contact', formData, {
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
          message: ''
        });
      } else {
        toast.error(response.data.message || 'Failed to send message', { autoClose: 2000 });
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error(
        error.response?.data?.message || 'Failed to send message. Please try again.',
        { autoClose: 2000 }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <PageTitle title="Contact Us" />

      <div className="bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-6">
              <img
                src="/images/logo.png"
                alt="Tanmay Enterprises Logo"
                className="h-24 sm:h-28 w-auto"
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">Get in Touch</h1>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Have a question or need assistance? We'd love to hear from you. Reach out using the form below or contact us directly.
            </p>
          </div>

          {/* Main Content: Form + Info */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Left Side: Contact Form */}
            <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-5">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg ${
                    isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Right Side: Contact Details */}
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <PhoneIcon />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1">Call Us</h3>
                    <p className="text-xs text-gray-600 mb-2">Available during business hours</p>
                    <div className="space-y-1">
                      <a href="tel:8400557141" className="block text-sm text-blue-600 hover:text-blue-700 font-medium">
                        +91 8400557141
                      </a>
                      <a href="tel:9415442536" className="block text-sm text-blue-600 hover:text-blue-700 font-medium">
                        +91 9415442536
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <EmailIcon />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1">Email Us</h3>
                    <p className="text-xs text-gray-600 mb-2">We'll respond within 24 hours</p>
                    <a href="mailto:gtanmay651@gmail.com" className="text-sm text-blue-600 hover:text-blue-700 font-medium break-all">
                      gtanmay651@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <LocationIcon />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1">Visit Us</h3>
                    <p className="text-xs text-gray-600 mb-2">Our location</p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Tanmay Enterprises infront Gurudwara near Post Office, Raja Market Powayan 242401
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100">
                <h3 className="text-sm font-bold text-gray-900 mb-2">Business Hours</h3>
                <p className="text-xs text-gray-700">Monday - Saturday</p>
                <p className="text-xs text-gray-700">9:00 AM - 6:00 PM</p>
              </div>
            </div>

          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default ContactUs;