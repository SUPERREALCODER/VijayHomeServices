
import React, { useState } from 'react';
import { getServiceRecommendation } from '../services/geminiService';

interface HeroProps {
  onRecommendation: (category: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onRecommendation }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAISearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    const rec = await getServiceRecommendation(query);
    setLoading(false);
    
    if (rec && rec.suggestedCategory) {
      onRecommendation(rec.suggestedCategory.toLowerCase());
    }
  };

  return (
    <div className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
            Home services, <span className="text-blue-600 underline decoration-blue-200">simplified.</span>
          </h1>
          <p className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto">
            From deep cleaning to expert AC repair, we bring professional maintenance right to your doorstep with transparent pricing.
          </p>
          
          <div className="mt-10 max-w-xl mx-auto">
            <form onSubmit={handleAISearch} className="relative group">
              <input
                type="text"
                placeholder="What do you need help with today? (e.g., 'my AC is leaking')"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 shadow-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-32 transition-all group-hover:shadow-2xl"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-6 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center disabled:bg-blue-400"
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Ask AI'}
              </button>
            </form>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-gray-400">
              <span>Try:</span>
              <button onClick={() => setQuery("Kitchen is very messy")} className="hover:text-blue-600 underline">Kitchen cleaning</button>
              <button onClick={() => setQuery("Installing new fans")} className="hover:text-blue-600 underline">Handyman tasks</button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};
