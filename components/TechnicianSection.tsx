
import React, { useEffect, useState } from 'react';
import { MOCK_TECHNICIANS } from '../constants';
import { generateTechnicianSummary } from '../services/geminiService';

const TechCard: React.FC<{ tech: typeof MOCK_TECHNICIANS[0] }> = ({ tech }) => {
  const [summary, setSummary] = useState("Loading verified feedback...");

  useEffect(() => {
    const reviews = tech.reviews.map(r => r.comment);
    generateTechnicianSummary(reviews).then(setSummary);
  }, [tech.reviews]);

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex items-center gap-6">
      <div className="relative">
        <img src={tech.photo} alt={tech.name} className="w-20 h-20 rounded-2xl object-cover ring-2 ring-blue-50 shadow-lg" />
        {tech.isVerified && (
          <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-1 rounded-full shadow-lg border-2 border-white">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-bold text-gray-900">{tech.name}</h4>
          <div className="flex items-center bg-yellow-50 px-2 py-0.5 rounded-lg">
            <span className="text-yellow-500 text-xs mr-1">⭐</span>
            <span className="text-gray-700 text-xs font-bold">{tech.rating}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mb-2 font-medium">{tech.jobsCompleted}+ Jobs Completed</p>
        <p className="text-sm text-gray-600 italic line-clamp-2">"{summary}"</p>
      </div>
    </div>
  );
};

export const TechnicianSection: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase">Elite Squad</span>
            <h2 className="text-3xl font-black text-gray-900 mt-2">Verified Experts Near You</h2>
          </div>
          <button className="text-blue-600 font-bold hover:underline flex items-center">
            View all professionals <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_TECHNICIANS.map(tech => <TechCard key={tech.id} tech={tech} />)}
        </div>
      </div>
    </section>
  );
};
