import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import storage from 'redux-persist/lib/storage'
import sideBarSlice from "./slices/sideBarSlice";
import authSlice from "./slices/authSlice";
import citySlice from "./slices/citySlice";
import BamBamHubSlice from "./slices/bamBamHubSlice";
import VehicleSlice from "./slices/ManageVehiclesSlice";

const rootReducer = combineReducers({
    // Add your reducers here
    sideBar: sideBarSlice,
    auth: authSlice,
    city: citySlice,
    bamBamHub: BamBamHubSlice,
    vehicle: VehicleSlice
})

const persistConfig = {
    key: 'root',
    storage,
    blacklist: ["sideBar"],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)


/* ============================== STORE ============================== */

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            immutableCheck: false,
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

/* ============================== PERSIST-STORE ============================== */

export const persistor = persistStore(store);
