import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {Payment} from '../../types';
import {paymentService} from '../../services/paymentService';

interface PaymentsState {
  payments: Payment[];
  loading: boolean;
  error: string | null;
}

const initialState: PaymentsState = {
  payments: [],
  loading: false,
  error: null,
};

export const fetchPayments = createAsyncThunk(
  'payments/fetchAll',
  async () => {
    return await paymentService.getAll();
  },
);

export const createPayment = createAsyncThunk(
  'payments/create',
  async (payment: Omit<Payment, 'id' | 'createdAt'>) => {
    return await paymentService.create(payment);
  },
);

const paymentsSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchPayments.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPayments.fulfilled, (state, action) => {
        state.loading = false;
        state.payments = action.payload;
      })
      .addCase(fetchPayments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch payments';
      })
      .addCase(createPayment.fulfilled, (state, action) => {
        state.payments.push(action.payload);
      });
  },
});

export default paymentsSlice.reducer;

