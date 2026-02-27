import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchUsersAPI } from "./userAPI";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  return await fetchUsersAPI();
});

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    loading: false,
  },
  reducers: {
    toggleStatus: (state, action) => {
      const user = state.users.find((u) => u.id === action.payload);
      if (user) {
        user.status = user.status === "Active" ? "Inactive" : "Active";
      }
    },

    deleteUser: (state, action) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
    },

    addUser: (state, action) => {
      state.users.push({
        id: Date.now(),
        ...action.payload,
        status: "Active",
      });
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      });
  },
});

export const { toggleStatus, deleteUser, addUser } = userSlice.actions;
export default userSlice.reducer;