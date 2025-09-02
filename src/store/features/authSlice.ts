import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AuthState = {
  phone?: string;
  isVerified: boolean;
  token?: string;
};

const initialState: AuthState = { isVerified: false };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setPhone(state, action: PayloadAction<string>) { state.phone = action.payload; },
    setVerified(state, action: PayloadAction<{token: string}>) {
      state.isVerified = true; state.token = action.payload.token;
    },
    logout() { return initialState; },
  }
});

export const { setPhone, setVerified, logout } = authSlice.actions;
export default authSlice.reducer;
