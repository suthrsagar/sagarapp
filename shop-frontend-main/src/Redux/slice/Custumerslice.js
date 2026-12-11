import { createSlice } from "@reduxjs/toolkit"

const CustumerSlice = createSlice({
    name: 'Custumers',
    initialState: {
        Custumers: [],

    },
    reducers: {
        setCustumer: (state, action) => {
            state.Custumers = action.payload;
        },
    },
});
export const { setCustumer } = CustumerSlice.actions;
export default CustumerSlice.reducer;