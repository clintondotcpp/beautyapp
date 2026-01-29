import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {Client} from '../../types';
import {clientService} from '../../services/clientService';

interface ClientsState {
  clients: Client[];
  loading: boolean;
  error: string | null;
}

const initialState: ClientsState = {
  clients: [],
  loading: false,
  error: null,
};

export const fetchClients = createAsyncThunk(
  'clients/fetchAll',
  async () => {
    return await clientService.getAll();
  },
);

export const createClient = createAsyncThunk(
  'clients/create',
  async (client: Omit<Client, 'id' | 'createdAt'>) => {
    return await clientService.create(client);
  },
);

export const updateClient = createAsyncThunk(
  'clients/update',
  async ({id, ...updates}: Partial<Client> & {id: string}) => {
    return await clientService.update(id, updates);
  },
);

const clientsSlice = createSlice({
  name: 'clients',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchClients.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.loading = false;
        state.clients = action.payload;
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch clients';
      })
      .addCase(createClient.fulfilled, (state, action) => {
        state.clients.push(action.payload);
      })
      .addCase(updateClient.fulfilled, (state, action) => {
        const index = state.clients.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.clients[index] = action.payload;
        }
      });
  },
});

export default clientsSlice.reducer;

