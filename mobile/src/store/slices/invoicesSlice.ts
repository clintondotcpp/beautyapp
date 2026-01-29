import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {Invoice} from '../../types';
import {invoiceService} from '../../services/invoiceService';

interface InvoicesState {
  invoices: Invoice[];
  loading: boolean;
  error: string | null;
}

const initialState: InvoicesState = {
  invoices: [],
  loading: false,
  error: null,
};

export const fetchInvoices = createAsyncThunk(
  'invoices/fetchAll',
  async () => {
    return await invoiceService.getAll();
  },
);

export const createInvoice = createAsyncThunk(
  'invoices/create',
  async (invoice: Omit<Invoice, 'id' | 'createdAt' | 'invoiceNumber'>) => {
    return await invoiceService.create(invoice);
  },
);

export const updateInvoice = createAsyncThunk(
  'invoices/update',
  async ({id, ...updates}: Partial<Invoice> & {id: string}) => {
    return await invoiceService.update(id, updates);
  },
);

export const sendInvoice = createAsyncThunk(
  'invoices/send',
  async (id: string) => {
    return await invoiceService.send(id);
  },
);

const invoicesSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchInvoices.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.loading = false;
        state.invoices = action.payload;
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch invoices';
      })
      .addCase(createInvoice.fulfilled, (state, action) => {
        state.invoices.push(action.payload);
      })
      .addCase(updateInvoice.fulfilled, (state, action) => {
        const index = state.invoices.findIndex(i => i.id === action.payload.id);
        if (index !== -1) {
          state.invoices[index] = action.payload;
        }
      })
      .addCase(sendInvoice.fulfilled, (state, action) => {
        const index = state.invoices.findIndex(i => i.id === action.payload.id);
        if (index !== -1) {
          state.invoices[index] = action.payload;
        }
      });
  },
});

export default invoicesSlice.reducer;

