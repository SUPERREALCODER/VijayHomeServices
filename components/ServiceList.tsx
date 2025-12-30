
import React from 'react';
import { ServiceItem } from '../types';

interface ServiceListProps {
  services: ServiceItem[];
  onBook: (service: ServiceItem) => void;
}

export const ServiceList: React.FC<ServiceListProps> = ({ services, onBook }) => {
  if (services.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-xl">Select a category above to view available services.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4 py-8">
      {services.map((service) => (
        <div key={service.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group">
          <div className="p-6 flex-1">
            <div className="flex justify-between items-start mb-4">
              <span className="text-3xl">{service.icon}</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Popular
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{service.description}</p>
            <div className="flex items-center text-xs text-gray-400 font-medium">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Approx. {service.timeEstimate}
            </div>
          </div>
          <div className="p-6 pt-0 border-t border-gray-50 bg-gray-50/50 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium">Starts from</span>
              <span className="text-2xl font-black text-gray-900">₹{service.price}</span>
            </div>
            <button 
              onClick={() => onBook(service)}
              className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-2 rounded-xl font-bold transition shadow-sm"
            >
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
