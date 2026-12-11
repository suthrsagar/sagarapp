import { createSlice } from "@reduxjs/toolkit"

const ProducrSlice = createSlice({
    name: 'Products',
    initialState: {
        Products: [],

    },
    reducers: {
        setProducts: (state, action) => {
            state.Products = action.payload;
        },
    },
});
export const { setProducts } = ProducrSlice.actions;
export default ProducrSlice.reducer; 