import React from 'react';
import { Phone, Mail, Facebook, Instagram, LocationOn } from "@mui/icons-material";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Brand Section */}
          <div>
            <div className="mb-4">
              <img
                src="/images/logo.png"
                alt="Tanmay Enterprises Logo"
                className="h-14 sm:h-16 w-auto"
              />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your trusted partner for quality paints and painting solutions since 2025.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="/products" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">Products</a></li>
              <li><a href="/services" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="/aboutus" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="/contactus" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">Contact</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-400 flex items-start gap-2">
                <LocationOn className="text-base mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">Tanmay Enterprises infront Gurudwara near Post Office, Raja Market Powayan 242401</span>
              </p>
              <div className="space-y-1">
                <p className="text-sm text-gray-400 flex items-center gap-2">
                  <Phone className="text-base" />
                  <span>+91 8400557141</span>
                </p>
                <p className="text-sm text-gray-400 flex items-center gap-2 pl-7">
                  <span>+91 9415442536</span>
                </p>
              </div>
              <p className="text-sm text-gray-400 flex items-center gap-2">
                <Mail className="text-base" />
                <span className="break-all">gtanmay651@gmail.com</span>
              </p>
            </div>
          </div>

          {/* Social Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wider">Follow Us</h3>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/tanmay_1899" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition-all duration-200 hover:scale-110">
                <Instagram className="text-lg" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=100063784228954" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-200 hover:scale-110">
                <Facebook className="text-lg" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <div className="flex items-center justify-center gap-2">
            <p className="text-xs text-gray-500">&copy; 2025</p>
            <img src="/images/logo.png" alt="Logo" className="h-5 w-auto opacity-70" />
            <p className="text-xs text-gray-500">All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;