import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../utils/api";

const API_URL = "/api/cart";

const getAuthHeaders = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

export const fetchCart = createAsyncThunk(
    "cart/fetchCart",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(API_URL, getAuthHeaders());
            return response.data.cart;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message,
            );
        }
    },
);

export const addToCart = createAsyncThunk(
    "cart/addToCart",
    async ({ productId, quantity }, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${API_URL}/add`,
                { productId, quantity },
                getAuthHeaders(),
            );
            return response.data.cart;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message,
            );
        }
    },
);

export const removeFromCart = createAsyncThunk(
    "cart/removeFromCart",
    async (productId, { rejectWithValue }) => {
        try {
            const response = await axios.delete(
                `${API_URL}/remove/${productId}`,
                getAuthHeaders(),
            );
            return response.data.cart;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message,
            );
        }
    },
);

export const updateCartItem = createAsyncThunk(
    "cart/updateCartItem",
    async ({ productId, quantity }, { rejectWithValue }) => {
        try {
            const response = await axios.put(
                `${API_URL}/update`,
                { productId, quantity },
                getAuthHeaders(),
            );
            return response.data.cart;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message,
            );
        }
    },
);

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        totalPrice: 0,
        loading: false,
        error: null,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCart.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload.items;
                state.totalPrice = action.payload.totalPrice;
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.items = action.payload.items;
                state.totalPrice = action.payload.totalPrice;
            })
            .addCase(removeFromCart.fulfilled, (state, action) => {
                state.items = action.payload.items;
                state.totalPrice = action.payload.totalPrice;
            })
            .addCase(updateCartItem.fulfilled, (state, action) => {
                state.items = action.payload.items;
                state.totalPrice = action.payload.totalPrice;
            });
    },
});

export default cartSlice.reducer;
