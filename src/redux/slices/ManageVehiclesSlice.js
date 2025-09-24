import { createSlice } from "@reduxjs/toolkit";
import { useMemo } from "react";
import { useSelector } from "react-redux";

export const VehicleSlice = createSlice({
    name: "vehicle",
    initialState: {
        pathId: null,
    },
    reducers: {
        setUrlPathId: (state, action) => { state.pathId = action.payload; },
    }
})

export default VehicleSlice.reducer;
export const { setUrlPathId } = VehicleSlice.actions;

const selectUrlPathId = (state) => state.vehicle.pathId;
export const usePathId = () => {
    const pathId = useSelector(selectUrlPathId);
    return useMemo(() => pathId, [pathId]);
};