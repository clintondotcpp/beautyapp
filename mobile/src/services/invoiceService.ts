import api from './api';
import {Invoice} from '../types';

export const invoiceService = {
  getAll: async (): Promise<Invoice[]> => {
    return await api.get('/invoices');
  },

  getById: async (id: string): Promise<Invoice> => {
    return await api.get(`/invoices/${id}`);
  },

  create: async (invoice: Omit<Invoice, 'id' | 'createdAt' | 'invoiceNumber'>): Promise<Invoice> => {
    return await api.post('/invoices', invoice);
  },

  update: async (id: string, updates: Partial<Invoice>): Promise<Invoice> => {
    return await api.put(`/invoices/${id}`, updates);
  },

  send: async (id: string): Promise<Invoice> => {
    return await api.post(`/invoices/${id}/send`);
  },

  getPdf: async (id: string): Promise<Blob> => {
    return await api.get(`/invoices/${id}/pdf`, {responseType: 'blob'});
  },
};

