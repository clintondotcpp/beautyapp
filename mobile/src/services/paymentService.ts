import api from './api';
import {Payment} from '../types';

export const paymentService = {
  getAll: async (): Promise<Payment[]> => {
    return await api.get('/payments');
  },

  getById: async (id: string): Promise<Payment> => {
    return await api.get(`/payments/${id}`);
  },

  create: async (payment: Omit<Payment, 'id' | 'createdAt'>): Promise<Payment> => {
    return await api.post('/payments', payment);
  },

  getByInvoice: async (invoiceId: string): Promise<Payment[]> => {
    return await api.get(`/payments?invoiceId=${invoiceId}`);
  },
};

