import {configureStore} from '@reduxjs/toolkit';
import bookingsReducer from './slices/bookingsSlice';
import catalogReducer from './slices/catalogSlice';
import invoicesReducer from './slices/invoicesSlice';
import paymentsReducer from './slices/paymentsSlice';
import clientsReducer from './slices/clientsSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    bookings: bookingsReducer,
    catalog: catalogReducer,
    invoices: invoicesReducer,
    payments: paymentsReducer,
    clients: clientsReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

