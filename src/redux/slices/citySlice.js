import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { cityWithOutPageListApi, cityWithPageListApi } from "../services/cityServices";
import { useSelector } from "react-redux";
import { useMemo } from "react";
import { CITY_WITH_PAGE, CITY_WITHOUT_PAGE } from "../../api/constApi";

export const cityWithPageList = createAsyncThunk(CITY_WITH_PAGE, async (payload) => {
    const res = await cityWithPageListApi(payload);
    return res?.data;
});
export const cityWithOutPageList = createAsyncThunk(CITY_WITHOUT_PAGE, async (payload) => {
    const res = await cityWithOutPageListApi(payload);
    return res?.data;
});

export const citySlice = createSlice({
    name: "city",
    initialState: {
        city: null,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(cityWithOutPageList.pending, (state) => {
            state.loading = true;
            state.error = null;
        }).addCase(cityWithOutPageList.fulfilled, (state, action) => {
            state.loading = false;
            state.city = action?.payload;
        }).addCase(cityWithOutPageList.rejected, (state, action) => {
            state.loading = false;
            state.error = action?.error?.message;
        })
    },
});

export default citySlice.reducer;

export const selectCity = (state) => state?.city?.city;

export const useCity = () => {
    const city = useSelector(selectCity);
    return useMemo(() => city, [city]);
};
