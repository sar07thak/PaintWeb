import React from 'react';
import { Star } from '@mui/icons-material';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Raj Sharma",
      role: "Interior Designer",
      image: "/images/profile.jpeg", // Using default profile image
      rating: 5,
      comment: "Excellent quality paints and quick delivery. The customer service is outstanding and the products have helped me complete my projects on time."
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "Home Owner",
      image: "/images/profile.jpeg",
      rating: 5,
      comment: "I've been using their products for my home renovation and the quality is amazing. The colors are vibrant and long-lasting."
    },
    {
      id: 3,
      name: "Amit Kumar",
      role: "Contractor",
      image: "/images/profile.jpeg",
      rating: 4,
      comment: "Reliable supplier for all our painting needs. Competitive prices and consistent quality make them our preferred choice."
    },
    {
      id: 4,
      name: "Sneha Reddy",
      role: "Architect",
      image: "/images/profile.jpeg",
      rating: 5,
      comment: "The paint range is extensive and the technical support team is very knowledgeable. They helped me choose the right products for specific applications."
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "Painter",
      image: "/images/profile.jpeg",
      rating: 5,
      comment: "As a professional painter, I appreciate the quality of their brushes and rollers. They make the job easier and give better results."
    },
    {
      id: 6,
      name: "Anjali Nair",
      role: "DIY Enthusiast",
      image: "/images/profile.jpeg",
      rating: 4,
      comment: "Great for DIY projects! The products are user-friendly and the online ordering process is simple and convenient."
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-3">
                {renderStars(testimonial.rating)}
              </div>
              
              <p className="text-gray-700 italic">
                "{testimonial.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;