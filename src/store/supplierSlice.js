import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = '/api/suppliers';

export const fetchSuppliers = createAsyncThunk(
  'suppliers/fetchSuppliers',
  async (supplierCode) => {
    const response = await axios.get(API_URL, { params: { supplierCode } });
    return response.data;
  }
);

export const fetchProvinces = createAsyncThunk(
  'suppliers/fetchProvinces',
  async () => (await axios.get(`${API_URL}/provinces`)).data
);

export const fetchCities = createAsyncThunk(
  'suppliers/fetchCities',
  async (province) => {
    if (!province) return [];
    const { data } = await axios.get(`${API_URL}/cities`, { params: { province } });
    return data;
  }
);


export const addSupplier = createAsyncThunk(
  'suppliers/addSupplier',
  async (supplier) => (await axios.post(API_URL, supplier)).data
);

export const updateSupplier = createAsyncThunk(
  'suppliers/updateSupplier',
  async ({ supplierCode, supplier }) => (await axios.put(`${API_URL}/${supplierCode}`, supplier)).data
);

export const deleteSupplier = createAsyncThunk(
  'suppliers/deleteSupplier',
  async (supplierCode) => {
    await axios.delete(`${API_URL}/${supplierCode}`);
    return supplierCode;
  }
);

export const exportSuppliers = createAsyncThunk(
  'suppliers/exportSuppliers',
  async () => (await axios.get(`${API_URL}/export`, { responseType: 'blob' })).data
);

export const importSuppliers = createAsyncThunk(
  'suppliers/importSuppliers',
  async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    await axios.post(`${API_URL}/import`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }
);

const supplierSlice = createSlice({
  name: 'suppliers',
  initialState: {
    suppliers: [],
    provinces: [],
    cities: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.suppliers = action.payload;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchProvinces.fulfilled, (state, action) => {
        state.provinces = action.payload;
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.cities = action.payload;
      })
      .addCase(addSupplier.fulfilled, (state, action) => {
        state.suppliers.push(action.payload);
      })
      .addCase(updateSupplier.fulfilled, (state, action) => {
        const i = state.suppliers.findIndex(
          (s) => s.supplierCode === action.payload.supplierCode
        );
        if (i !== -1) state.suppliers[i] = action.payload;
      })
      .addCase(deleteSupplier.fulfilled, (state, action) => {
        state.suppliers = state.suppliers.filter(
          (s) => s.supplierCode !== action.payload
        );
      });
  },
});

export default supplierSlice.reducer;
