
import { ServiceItem, Technician, ServiceCategory } from './types';

export const CATEGORIES: { id: ServiceCategory; label: string; icon: string; color: string }[] = [
  { id: 'cleaning', label: 'Cleaning', icon: '🧹', color: 'blue' },
  { id: 'ac', label: 'AC Service', icon: '❄️', color: 'cyan' },
  { id: 'packers', label: 'Packers & Movers', icon: '📦', color: 'indigo' },
  { id: 'handyman', label: 'Handyman', icon: '🔨', color: 'orange' },
  { id: 'pest-control', label: 'Pest Control', icon: '🐜', color: 'red' },
];

export const MOCK_SERVICES: ServiceItem[] = [
  { id: 'c1', name: 'Deep Home Cleaning', description: 'Full house deep cleaning including kitchen and bathrooms', price: 2999, timeEstimate: '4-6 hours', category: 'cleaning', icon: '🏠' },
  { id: 'c2', name: 'Kitchen Cleaning', description: 'Removal of oil stains, grease and cabinet cleaning', price: 1299, timeEstimate: '2-3 hours', category: 'cleaning', icon: '🍳' },
  { id: 'a1', name: 'AC Servicing', description: 'Filter cleaning, gas check and performance optimization', price: 599, timeEstimate: '1 hour', category: 'ac', icon: '🌬️' },
  { id: 'a2', name: 'AC Repair', description: 'Expert diagnosis and repair for all AC brands', price: 499, timeEstimate: '1-2 hours', category: 'ac', icon: '🛠️' },
  { id: 'p1', name: 'Local Shifting', description: 'Pack & Move within the city limits with expert handling', price: 4500, timeEstimate: 'Full day', category: 'packers', icon: '🚛' },
  { id: 'h1', name: 'Fan Installation', description: 'Safe installation and testing of ceiling fans', price: 199, timeEstimate: '30 mins', category: 'handyman', icon: '🌀' },
];

export const MOCK_TECHNICIANS: Technician[] = [
  {
    id: 't1',
    name: 'Rahul Kumar',
    photo: 'https://picsum.photos/seed/rahul/200',
    rating: 4.8,
    jobsCompleted: 450,
    specialty: ['cleaning', 'pest-control'],
    isVerified: true,
    reviews: [
      { id: 'r1', user: 'Amit S.', comment: 'Very professional and punctual.', rating: 5 },
      { id: 'r2', user: 'Sonia M.', comment: 'Cleaned everything perfectly.', rating: 4 },
    ]
  },
  {
    id: 't2',
    name: 'Vikram Singh',
    photo: 'https://picsum.photos/seed/vikram/200',
    rating: 4.9,
    jobsCompleted: 1200,
    specialty: ['ac', 'handyman'],
    isVerified: true,
    reviews: [
      { id: 'r3', user: 'Rajesh K.', comment: 'Fixed the AC noise instantly.', rating: 5 },
    ]
  },
  {
    id: 't3',
    name: 'Anita Devi',
    photo: 'https://picsum.photos/seed/anita/200',
    rating: 4.7,
    jobsCompleted: 320,
    specialty: ['cleaning'],
    isVerified: true,
    reviews: []
  }
];
