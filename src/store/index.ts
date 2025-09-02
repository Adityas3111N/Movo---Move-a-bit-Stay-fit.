import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/authSlice';
import profileReducer from './features/profileSlice';
import setupReducer from './features/setupSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    setup: setupReducer,
  },
  // middleware: (gDM) => gDM({serializableCheck: false})
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
