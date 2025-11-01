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
              About Tanmay Enterprises
            </h1>
            <p className="max-w-3xl mx-auto text-base text-gray-600 leading-relaxed">
              Located in the heart of Powayan at Raja Market, Tanmay Enterprises has been serving the community with premium quality paints and professional painting services. We are your one-stop destination for all painting needs, offering a comprehensive range of products from leading brands and expert painting solutions for residential and commercial properties.
            </p>
          </div>

          {/* Mission & Vision Section */}
          <div className="mb-12 bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-gray-200">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  To provide our customers with the highest quality paints and painting services at competitive prices, while ensuring exceptional customer satisfaction. We aim to beautify homes and businesses across Powayan and surrounding areas with our expertise in paint solutions and professional craftsmanship.
                </p>
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Offer</h2>
                <p className="text-base text-gray-600 leading-relaxed mb-4">
                  At Tanmay Enterprises, we specialize in providing a wide range of premium paints from trusted brands, professional interior and exterior painting services, expert color consultation, waterproofing solutions, and texture finishes. Whether you're looking to refresh a single room or complete a large-scale commercial project, our experienced team is here to help bring your vision to life.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  We pride ourselves on using only the best quality materials and maintaining the highest standards of workmanship in every project we undertake.
                </p>
              </div>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">Why Choose Tanmay Enterprises?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <QualityIcon />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Premium Quality Products</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                We stock only genuine paints and materials from leading brands, ensuring superior coverage, durability, and finish for all your painting projects.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <ShippingIcon />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Professional Service</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our skilled team of painters brings years of experience and expertise to every project, delivering flawless results on time and within budget.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <SupportIcon />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Consultation</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Get personalized color recommendations and technical advice from our knowledgeable staff to make the best choices for your space.
              </p>
            </div>
          </div>

          {/* Additional Info Section */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Visit Our Store</h2>
            <p className="text-base mb-6 max-w-2xl mx-auto leading-relaxed">
              Come visit us at our location in Raja Market, Powayan. Our friendly staff is ready to help you choose the perfect colors and products for your project. We're conveniently located infront of Gurudwara near Post Office.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div>
                <p className="font-semibold">Contact Us:</p>
                <p className="text-sm">+91 8400557141 | +91 9415442536</p>
              </div>
              <div className="hidden sm:block">|</div>
              <div>
                <p className="font-semibold">Email:</p>
                <p className="text-sm">gtanmay651@gmail.com</p>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default AboutUs;