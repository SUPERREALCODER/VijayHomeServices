
import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 glass-morphism border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
              V
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">Vijay <span className="text-blue-600">Home</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">Services</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">Bookings</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">Reviews</a>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition shadow-md shadow-blue-200">
              Get Started
            </button>
          </div>
          <div className="md:hidden">
             <button className="text-gray-600 p-2">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
