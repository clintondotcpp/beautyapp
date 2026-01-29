import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {Booking} from '../../types';
import {bookingService} from '../../services/bookingService';

interface BookingsState {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
}

const initialState: BookingsState = {
  bookings: [],
  loading: false,
  error: null,
};

export const fetchBookings = createAsyncThunk(
  'bookings/fetchAll',
  async () => {
    return await bookingService.getAll();
  },
);

export const createBooking = createAsyncThunk(
  'bookings/create',
  async (booking: Omit<Booking, 'id' | 'createdAt'>) => {
    return await bookingService.create(booking);
  },
);

export const updateBooking = createAsyncThunk(
  'bookings/update',
  async ({id, ...updates}: Partial<Booking> & {id: string}) => {
    return await bookingService.update(id, updates);
  },
);

export const deleteBooking = createAsyncThunk(
  'bookings/delete',
  async (id: string) => {
    await bookingService.delete(id);
    return id;
  },
);

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchBookings.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch bookings';
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.bookings.push(action.payload);
      })
      .addCase(updateBooking.fulfilled, (state, action) => {
        const index = state.bookings.findIndex(b => b.id === action.payload.id);
        if (index !== -1) {
          state.bookings[index] = action.payload;
        }
      })
      .addCase(deleteBooking.fulfilled, (state, action) => {
        state.bookings = state.bookings.filter(b => b.id !== action.payload);
      });
  },
});

export default bookingsSlice.reducer;

