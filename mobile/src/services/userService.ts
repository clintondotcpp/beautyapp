import api from './api';
import {User} from '../types';

export const userService = {
  getCurrent: async (): Promise<User> => {
    return await api.get('/user');
  },

  update: async (updates: Partial<User>): Promise<User> => {
    return await api.put('/user', updates);
  },
};

