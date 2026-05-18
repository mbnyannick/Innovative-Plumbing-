export interface QuoteRequest {
  id?: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
  preferredTime: string;
  status: 'pending' | 'responded' | 'archived';
  createdAt: any;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  imageUrl: string;
  features: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  source: 'google' | 'yelp' | 'direct';
}
