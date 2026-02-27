import { createSlice } from "@reduxjs/toolkit";

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    revenueData: [
      { month: "Jan", revenue: 4000 },
      { month: "Feb", revenue: 6000 },
      { month: "Mar", revenue: 9000 },
    ],
    usersData: [
      { month: "Jan", users: 200 },
      { month: "Feb", users: 500 },
      { month: "Mar", users: 800 },
    ],
  },
  reducers: {},
});

export default dashboardSlice.reducer;