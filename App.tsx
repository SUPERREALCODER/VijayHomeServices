
import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ServiceList } from './components/ServiceList';
import { TechnicianSection } from './components/TechnicianSection';
import { MOCK_SERVICES } from './constants';
import { ServiceCategory, ServiceItem } from './types';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>('cleaning');
  const [cart, setCart] = useState<ServiceItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const filteredServices = useMemo(() => {
    return selectedCategory 
      ? MOCK_SERVICES.filter(s => s.category === selectedCategory) 
      : [];
  }, [selectedCategory]);

  const handleRecommendation = (category: string) => {
    // Basic mapping check
    const validCategories: ServiceCategory[] = ['cleaning', 'ac', 'packers', 'handyman', 'pest-control'];
    const found = validCategories.find(c => category.includes(c));
    if (found) {
      setSelectedCategory(found);
      const target = document.getElementById('services-section');
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (service: ServiceItem) => {
    setCart(prev => [...prev, service]);
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero onRecommendation={handleRecommendation} />
        
        <div id="services-section" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 pt-12 text-center">
            <h2 className="text-2xl font-black text-gray-900">What do you need today?</h2>
          </div>
          <CategoryGrid 
            selected={selectedCategory} 
            onSelect={setSelectedCategory} 
          />
          <ServiceList 
            services={filteredServices} 
            onBook={handleAddToCart}
          />
        </div>

        <TechnicianSection />

        <section className="py-16 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-6">Why trust Vijay Home Services?</h2>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Background Verified</h4>
                    <p className="text-gray-500 text-sm">Every professional undergoes a 3-step verification process.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Service Guarantee</h4>
                    <p className="text-gray-500 text-sm">Not happy? We re-do it for free or offer a full refund.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
               <div className="bg-blue-600 rounded-[3rem] p-8 text-white relative z-10">
                  <blockquote className="text-2xl font-medium mb-6">
                    "I used to call 5 different people for repairs. Now I just use Vijay Home and everything gets done professionally."
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <img src="https://picsum.photos/seed/customer/100" className="w-12 h-12 rounded-full border-2 border-white" />
                    <div>
                      <p className="font-bold">Ananya Sharma</p>
                      <p className="text-blue-200 text-sm">Gurgaon Customer</p>
                    </div>
                  </div>
               </div>
               <div className="absolute top-8 left-8 w-full h-full bg-blue-100 rounded-[3.5rem] -z-0"></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h5 className="font-bold mb-4 text-gray-300 uppercase text-xs tracking-widest">Company</h5>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4 text-gray-300 uppercase text-xs tracking-widest">Services</h5>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Cleaning</a></li>
              <li><a href="#" className="hover:text-white transition">AC Repair</a></li>
              <li><a href="#" className="hover:text-white transition">Pest Control</a></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h5 className="font-bold mb-4 text-gray-300 uppercase text-xs tracking-widest">Contact</h5>
            <p className="text-gray-400 text-sm mb-4">Email: support@vijayhomeservices.com</p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
          © 2024 Vijay Home Services. All rights reserved.
        </div>
      </footer>

      {/* Persistent CTA / Cart Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg">
          <div className="bg-gray-900 text-white rounded-2xl p-4 shadow-2xl flex items-center justify-between border border-gray-700">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center font-bold">
                {cart.length}
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Estimated Total</p>
                <p className="text-xl font-black">₹{totalAmount}</p>
              </div>
            </div>
            <button 
              onClick={() => setShowCheckout(true)}
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-blue-500/20"
            >
              Checkout
            </button>
          </div>
        </div>
      )}

      {/* Simple Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowCheckout(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-md relative z-10 overflow-hidden shadow-2xl">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">Final Review</h3>
                <button onClick={() => setShowCheckout(false)} className="text-gray-400 hover:text-gray-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
              <div className="space-y-4 mb-8">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center pb-4 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="font-bold text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-400">{item.category}</p>
                    </div>
                    <span className="font-bold">₹{item.price}</span>
                  </div>
                ))}
                <div className="pt-4 flex justify-between items-center">
                  <span className="text-xl font-black text-gray-900">Total</span>
                  <span className="text-xl font-black text-blue-600">₹{totalAmount}</span>
                </div>
              </div>
              <button 
                onClick={() => {
                  alert("Booking successful! Our technician will reach out within 30 minutes.");
                  setCart([]);
                  setShowCheckout(false);
                }}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition"
              >
                Confirm Booking
              </button>
              <p className="text-center text-xs text-gray-400 mt-4">
                No payment needed now. Pay after service completion.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
