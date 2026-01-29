import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {User} from '../../types';
import {userService} from '../../services/userService';

interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  loading: false,
  error: null,
};

export const fetchUser = createAsyncThunk('user/fetch', async () => {
  return await userService.getCurrent();
});

export const updateUser = createAsyncThunk(
  'user/update',
  async (updates: Partial<User>) => {
    return await userService.update(updates);
  },
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: state => {
      state.user = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch user';
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const {logout} = userSlice.actions;
export default userSlice.reducer;

