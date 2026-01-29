import api from './api';
import {Booking} from '../types';

export const bookingService = {
  getAll: async (): Promise<Booking[]> => {
    return await api.get('/bookings');
  },

  getById: async (id: string): Promise<Booking> => {
    return await api.get(`/bookings/${id}`);
  },

  create: async (booking: Omit<Booking, 'id' | 'createdAt'>): Promise<Booking> => {
    return await api.post('/bookings', booking);
  },

  update: async (id: string, updates: Partial<Booking>): Promise<Booking> => {
    return await api.put(`/bookings/${id}`, updates);
  },

  delete: async (id: string): Promise<void> => {
    return await api.delete(`/bookings/${id}`);
  },

  getByDate: async (date: Date): Promise<Booking[]> => {
    return await api.get(`/bookings?date=${date.toISOString()}`);
  },
};

