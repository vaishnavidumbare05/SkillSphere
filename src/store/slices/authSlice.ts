// src/store/slices/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type User = {
  id?: string;
  username: string;
  password: string;
};

export type AuthState = {
  user: User | null;
  loggedIn: boolean;
  error: string | null;
};

// Load from localStorage if available
const savedUser = localStorage.getItem("authUser");
const initialState: AuthState = savedUser
  ? { user: JSON.parse(savedUser), loggedIn: true, error: null }
  : { user: null, loggedIn: false, error: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    register(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.loggedIn = true;
      state.error = null;
      localStorage.setItem("authUser", JSON.stringify(action.payload));
    },
    login(state, action: PayloadAction<{ username: string; password: string }>) {
      const { username, password } = action.payload;
      if (
        state.user &&
        state.user.username === username &&
        state.user.password === password
      ) {
        state.loggedIn = true;
        state.error = null;
        localStorage.setItem("authUser", JSON.stringify(state.user));
      } else {
        state.loggedIn = false;
        state.error = "Invalid username or password";
      }
    },
    logout(state) {
      state.user = null;
      state.loggedIn = false;
      state.error = null;
      localStorage.removeItem("authUser");
    },
    clearError(state) {
      state.error = null;
    },
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem("authUser", JSON.stringify(state.user));
      }
    },
  },
});

export const { register: registerUser, login, logout, clearError, updateUser } = authSlice.actions;

export default authSlice.reducer;
