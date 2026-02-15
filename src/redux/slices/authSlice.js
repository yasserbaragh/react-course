import { createSlice } from "@reduxjs/toolkit";
import { loadAuthFromStorage, saveAuthToStorage } from "../../utils/storage";

const initialState = loadAuthFromStorage() || {
  isAuthenticated: false,
  user: null,
  role: "visitor", 
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, role } = action.payload;
      state.isAuthenticated = true;
      state.user = email;
      state.role = role || "user";
      state.token = `fake-token-${Date.now()}`;
      saveAuthToStorage({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        role: state.role,
        token: state.token,
      });
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.role = "visitor";
      state.token = null;
      saveAuthToStorage({
        isAuthenticated: false,
        user: null,
        role: "visitor",
        token: null,
      });
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
