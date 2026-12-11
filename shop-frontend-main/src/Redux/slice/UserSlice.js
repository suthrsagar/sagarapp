import { createSlice } from "@reduxjs/toolkit"

const UserSlice = createSlice({
    name: 'users',
    initialState: {
        users: [],

    },
    reducers: {
        setuser: (state, action) => {
            state.users = action.payload;
        },
    },
});
export const { setuser } = UserSlice.actions;
export default UserSlice.reducer;