import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "./analyticsAPI";

export const getProducts = createAsyncThunk(
    "analytics/getProducts",
    async () => {
        const res = await api.fetchProducts();
        return res.data.data;
    }
);

export const uploadExcel = createAsyncThunk(
    "analytics/uploadExcel",
    async (formData, { dispatch }) => {

        const res = await api.uploadFile(formData);

        // refresh products after upload
        dispatch(getProducts());

        return res.data;
    }
);


const analyticsSlice = createSlice({
    name: "analytics",
    initialState: {
        loading: false,
        data: [],
        error: null,
    },
    extraReducers: (builder) => {
        builder
            .addCase(getProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(getProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(getProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default analyticsSlice.reducer;  // 👈 VERY IMPORTANT
