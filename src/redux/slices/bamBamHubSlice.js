import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BB_HUB_WITH_PAGE } from "../../api/constApi";
import { BBHubPageListApi } from "../services/bamBamHubServices";

export const BBHubPageList = createAsyncThunk(BB_HUB_WITH_PAGE, async (payload) => {
    const response = await BBHubPageListApi(payload)
    return response.data
})

export const BamBamHubSlice = createSlice({
    name: "bamBamHub",
    initialState: {
        hubList: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(BBHubPageList.fulfilled, (state, action) => {
            state.hubList = action?.payload?.Data
        })
    }
})
export default BamBamHubSlice.reducer;
