import React from 'react';
import { Phone, Mail, GitHub, LinkedIn, Instagram } from "@mui/icons-material";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-900 to-gray-900 text-white py-12 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Section */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold mb-4 text-blue-300">Contact Us</h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-2 flex items-center justify-center md:justify-start">
              <Phone fontSize="small" className="mr-2" />+7906997598
            </p>
            <p className="text-lg text-gray-300 leading-relaxed flex items-center justify-center md:justify-start">
              <Mail fontSize="small" className="mr-2" />sarthak75220@gmail.com
            </p>
          </div>
          
          {/* Follow Section */}
          <div className="flex flex-col items-center">
            <h3 className="text-xl font-semibold mb-4 text-blue-300">Follow Us</h3>
            <div className="flex gap-6">
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-2xl transition-transform duration-300 hover:text-blue-400 hover:scale-110">
                <GitHub />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-2xl transition-transform duration-300 hover:text-blue-400 hover:scale-110">
                <LinkedIn />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-2xl transition-transform duration-300 hover:text-blue-400 hover:scale-110">
                <Instagram />
              </a>
            </div>
          </div>
          
          {/* About Section */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold mb-4 text-blue-300">About Us</h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              Providing quality products to help you complete your painting projects efficiently and effectively.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-10 pt-6 text-center">
          <p className="text-gray-400">&copy; 2025 Tanmay Enterprises. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;