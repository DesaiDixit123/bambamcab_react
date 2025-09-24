import {createSlice} from "@reduxjs/toolkit";
import {useSelector} from "react-redux";
import {useMemo} from "react";

export const sideBarSlice = createSlice({
  name: "sideBar",
  initialState: {
    isOpen: true,
    isOpenMobile: false,
  },
  reducers: {
    setSidebarOpen(state,action ) {
      state.isOpen = action.payload;
    },
    setSidebarOpenMobile(state, action) {
      state.isOpenMobile = action.payload;
    },
  },
});

export default sideBarSlice.reducer;
export const {setSidebarOpen, setSidebarOpenMobile} = sideBarSlice.actions;

export const selectSideBar = (state) => state.sideBar.isOpen;
export const useToggleSideBar = () => {
  const isOpen = useSelector(selectSideBar);
  return useMemo(() => isOpen, [isOpen]);
};

export const selectSideBarMobile = (state) => state.sideBar.isOpenMobile;
export const useToggleSideBarMobile = () => {
  const isOpenMobile = useSelector(selectSideBarMobile);
  return useMemo(() => isOpenMobile, [isOpenMobile]);
};
