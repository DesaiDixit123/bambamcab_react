import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { LOGIN } from "../../api/constApi";
import { LoginApi } from "../services/authServices";
import { useSelector } from "react-redux";
import { useMemo } from "react";

export const LoginAdmin = createAsyncThunk(LOGIN, async (payload) => {
    const response = await LoginApi(payload);
    return response.data;
})

export const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
    },
    reducers: {
        LogoutUser(state) { state.user = null; localStorage.clear() }
    },
    extraReducers: (builder) => {
        builder.addCase(LoginAdmin.fulfilled, (state, action) => {
            localStorage.setItem("accessToken", action?.payload?.Data?.accesstoken);
            state.user = action?.payload?.Data;

        })
    }
})
export default authSlice.reducer;
export const { LogoutUser } = authSlice.actions;

const selectAuthUser = (state) => state.auth.user;
export const useAuthUser = () => {
    const user = useSelector(selectAuthUser);
    return useMemo(() => user, [user]);
}