import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "./analyticsAPI";

export const getProducts = createAsyncThunk(
    "analytics/getProducts",
    async (params = {}) => {

        const res = await api.fetchProducts(params);

        return {
            products: res.data.data.data,
            pagination: res.data.data.pagination
        };
    }
);

export const uploadExcel = createAsyncThunk(
    "analytics/uploadExcel",
    async (formData, { dispatch }) => {

        const res = await api.uploadFile(formData);

        dispatch(getProducts()); // refresh

        return res.data;
    }
);

const analyticsSlice = createSlice({
    name: "analytics",
    initialState: {
        loading: false,
        data: [],
        pagination: {},
        error: null,
    },
    extraReducers: (builder) => {
        builder
            .addCase(getProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(getProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload.products;
                state.pagination = action.payload.pagination;
            })
            .addCase(getProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default analyticsSlice.reducer;
