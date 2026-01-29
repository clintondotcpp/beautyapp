export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName?: string;
  profileImage?: string;
  createdAt: Date;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: string;
  images: string[];
  isActive: boolean;
  createdAt: Date;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  notes?: string;
  createdAt: Date;
}

export interface Booking {
  id: string;
  clientId: string;
  client?: Client;
  serviceId: string;
  service?: Service;
  date: Date;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: Date;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  client?: Client;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  dueDate: Date;
  paidDate?: Date;
  notes?: string;
  createdAt: Date;
}

export interface InvoiceItem {
  id: string;
  serviceId?: string;
  service?: Service;
  description: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Payment {
  id: string;
  invoiceId: string;
  invoice?: Invoice;
  amount: number;
  method: 'cash' | 'card' | 'bank_transfer' | 'digital_wallet';
  status: 'pending' | 'completed' | 'failed';
  transactionId?: string;
  notes?: string;
  createdAt: Date;
}

export interface CatalogCategory {
  id: string;
  name: string;
  description?: string;
  image?: string;
  services: Service[];
}

