import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: null,
  user: null,
  email: null,
  image: null,
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setData(state, action) {
      if (action.payload?.name) state.user = action.payload.name;
      else state.user = action.payload.given_name;

      state.email = action.payload.email;
      if (action.payload?.image) state.image = action.payload.image;
      else state.image = action.payload.picture;
      state.id = action.payload.id;
      state.isAuthenticated = true;
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setData, logout } = userSlice.actions;
export default userSlice.reducer;
