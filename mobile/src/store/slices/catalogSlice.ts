import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {Service} from '../../types';
import {catalogService} from '../../services/catalogService';

interface CatalogState {
  services: Service[];
  loading: boolean;
  error: string | null;
}

const initialState: CatalogState = {
  services: [],
  loading: false,
  error: null,
};

export const fetchServices = createAsyncThunk(
  'catalog/fetchAll',
  async () => {
    return await catalogService.getAll();
  },
);

export const createService = createAsyncThunk(
  'catalog/create',
  async (service: Omit<Service, 'id' | 'createdAt'>) => {
    return await catalogService.create(service);
  },
);

export const updateService = createAsyncThunk(
  'catalog/update',
  async ({id, ...updates}: Partial<Service> & {id: string}) => {
    return await catalogService.update(id, updates);
  },
);

export const deleteService = createAsyncThunk(
  'catalog/delete',
  async (id: string) => {
    await catalogService.delete(id);
    return id;
  },
);

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchServices.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch services';
      })
      .addCase(createService.fulfilled, (state, action) => {
        state.services.push(action.payload);
      })
      .addCase(updateService.fulfilled, (state, action) => {
        const index = state.services.findIndex(s => s.id === action.payload.id);
        if (index !== -1) {
          state.services[index] = action.payload;
        }
      })
      .addCase(deleteService.fulfilled, (state, action) => {
        state.services = state.services.filter(s => s.id !== action.payload);
      });
  },
});

export default catalogSlice.reducer;

