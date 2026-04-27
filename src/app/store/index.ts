import { combineReducers, configureStore } from "@reduxjs/toolkit"
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist"
import storage from "redux-persist/lib/storage"
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux"

import authReducer from "@features/auth/model/authSlice"
import cartReducer from "@features/cart/model/cartSlice"
import filtersReducer from "@features/filters/model/filtersSlice"
import uiReducer from "@features/ui/model/uiSlice"

const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
  filters: filtersReducer,
  ui: uiReducer,
})

const persistConfig = {
  key: "maison-noir-root",
  version: 1,
  storage,
  whitelist: ["auth", "cart"], // persist only auth and cart
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefault) =>
    getDefault({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
