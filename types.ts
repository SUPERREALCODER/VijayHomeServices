
export type ServiceCategory = 'cleaning' | 'ac' | 'packers' | 'handyman' | 'pest-control';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: number;
  timeEstimate: string;
  category: ServiceCategory;
  icon: string;
}

export interface Technician {
  id: string;
  name: string;
  photo: string;
  rating: number;
  jobsCompleted: number;
  specialty: ServiceCategory[];
  isVerified: boolean;
  reviews: Review[];
}

export interface Review {
  id: string;
  user: string;
  comment: string;
  rating: number;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  technicianId?: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed';
  scheduledDate: string;
  totalPrice: number;
}
