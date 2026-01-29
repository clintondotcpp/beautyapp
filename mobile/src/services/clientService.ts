import api from './api';
import {Client} from '../types';

export const clientService = {
  getAll: async (): Promise<Client[]> => {
    return await api.get('/clients');
  },

  getById: async (id: string): Promise<Client> => {
    return await api.get(`/clients/${id}`);
  },

  create: async (client: Omit<Client, 'id' | 'createdAt'>): Promise<Client> => {
    return await api.post('/clients', client);
  },

  update: async (id: string, updates: Partial<Client>): Promise<Client> => {
    return await api.put(`/clients/${id}`, updates);
  },

  delete: async (id: string): Promise<void> => {
    return await api.delete(`/clients/${id}`);
  },
};

