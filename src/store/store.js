import { configureStore } from '@reduxjs/toolkit';
import supplierReducer from './supplierSlice';

export const store = configureStore({
  reducer: {
    supplier: supplierReducer,
  },
});