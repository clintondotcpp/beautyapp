import api from './api';
import {Service} from '../types';

export const catalogService = {
  getAll: async (): Promise<Service[]> => {
    return await api.get('/services');
  },

  getById: async (id: string): Promise<Service> => {
    return await api.get(`/services/${id}`);
  },

  create: async (service: Omit<Service, 'id' | 'createdAt'>): Promise<Service> => {
    return await api.post('/services', service);
  },

  update: async (id: string, updates: Partial<Service>): Promise<Service> => {
    return await api.put(`/services/${id}`, updates);
  },

  delete: async (id: string): Promise<void> => {
    return await api.delete(`/services/${id}`);
  },

  getByCategory: async (category: string): Promise<Service[]> => {
    return await api.get(`/services?category=${category}`);
  },
};

