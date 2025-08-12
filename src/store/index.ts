// src/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import { useDispatch } from "react-redux";

// Reducers (slices)
import authReducer from "./slices/authSlice";
import resumeReducer from "./slices/resumeSlice";
import learningReducer from "./slices/learningSlice";
import jobsReducer from "./slices/jobsSlice";

// Combine all reducers here
const rootReducer = combineReducers({
  auth: authReducer,
  resume: resumeReducer,
  learning: learningReducer,
  jobs: jobsReducer,
  // If you later make slices for skills, applications, tips, goals, add them here
});

// Persist config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "resume", "learning", "jobs"], // Persist all main slices
};

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Persistor for Redux Persist
export const persistor = persistStore(store);

// RootState and AppDispatch types
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

// Typed useDispatch hook
export const useAppDispatch: () => AppDispatch = useDispatch;
