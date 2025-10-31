import React from 'react';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';

// --- Reusable Icon Components for the "Why Choose Us" section ---
const QualityIcon = () => <svg className="h-10 w-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>;
const ShippingIcon = () => <svg className="h-10 w-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/></svg>;
const SupportIcon = () => <svg className="h-10 w-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>;


const AboutUs = () => {
  return (
    <>
      <Navbar />
      <PageTitle title="About Us" />

      <div className="bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">

          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <img
                src="/images/logo.png"
                alt="Tanmay Enterprises Logo"
                className="h-24 sm:h-28 md:h-32 w-auto"
              />
            </div>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Our Story
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              About Us
            </h1>
            <p className="max-w-2xl mx-auto text-base text-gray-600 leading-relaxed">
              Founded in 2025, we're dedicated to making quality paints and painting solutions accessible to everyone. We believe in delivering excellence through our products and services.
            </p>
          </div>

          {/* Mission Section */}
          <div className="mb-12 bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-gray-200">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Our mission is to bring you a curated selection of the finest paints and painting products, backed by exceptional customer service. We are committed to quality, affordability, and providing a platform where you can shop with confidence.
              </p>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <QualityIcon />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Quality Guaranteed</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Every product is carefully selected and tested to ensure it meets our high standards of quality and durability.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <ShippingIcon />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Fast & Reliable Shipping</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                We partner with top courier services to deliver your order quickly and safely to your doorstep.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <SupportIcon />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Dedicated Support</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our friendly customer support team is always here to assist you with any questions or concerns.
              </p>
            </div>
          </div>

        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default AboutUs;