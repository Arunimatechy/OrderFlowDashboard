import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (_, { rejectWithValue }) => {
    try {
      return await new Promise((resolve) =>
        setTimeout(() => {
          resolve([
            { id: 1, customer: "John Doe", amount: 120, status: "Pending", date: "2025-01-05" },
            { id: 2, customer: "Sarah Smith", amount: 250, status: "Completed", date: "2025-01-15" },
            { id: 3, customer: "Mike Ross", amount: 80, status: "Pending", date: "2025-02-10" },
            { id: 4, customer: "Emma Watson", amount: 300, status: "Completed", date: "2025-02-18" },
            { id: 5, customer: "Chris Evans", amount: 150, status: "Pending", date: "2025-03-02" },
            { id: 6, customer: "Robert Downey", amount: 500, status: "Completed", date: "2025-03-20" },
            { id: 7, customer: "Tom Holland", amount: 210, status: "Pending", date: "2025-04-08" },
            { id: 8, customer: "Scarlett Johansson", amount: 430, status: "Completed", date: "2025-04-22" },
            { id: 9, customer: "Benedict Cumberbatch", amount: 350, status: "Pending", date: "2025-05-05" },
            { id: 10, customer: "Gal Gadot", amount: 275, status: "Completed", date: "2025-05-15" },
            { id: 11, customer: "Henry Cavill", amount: 190, status: "Pending", date: "2025-06-02" },
            { id: 12, customer: "Zendaya Coleman", amount: 620, status: "Completed", date: "2025-06-18" },
            { id: 13, customer: "Ryan Reynolds", amount: 410, status: "Pending", date: "2025-07-03" },
            { id: 14, customer: "Margot Robbie", amount: 540, status: "Completed", date: "2025-07-22" },
            { id: 15, customer: "Keanu Reeves", amount: 720, status: "Pending", date: "2025-08-05" },
            { id: 16, customer: "Anne Hathaway", amount: 265, status: "Completed", date: "2025-08-19" },
            { id: 17, customer: "Hugh Jackman", amount: 330, status: "Pending", date: "2025-09-04" },
            { id: 18, customer: "Jennifer Lawrence", amount: 480, status: "Completed", date: "2025-09-20" },
            { id: 19, customer: "Chris Hemsworth", amount: 510, status: "Pending", date: "2025-10-02" },
            { id: 20, customer: "Natalie Portman", amount: 295, status: "Completed", date: "2025-10-18" },
            { id: 21, customer: "Leonardo DiCaprio", amount: 860, status: "Pending", date: "2025-11-03" },
            { id: 22, customer: "Ariana Grande", amount: 150, status: "Completed", date: "2025-11-19" },
            { id: 23, customer: "Taylor Swift", amount: 990, status: "Pending", date: "2025-12-05" },
            { id: 24, customer: "Drake Graham", amount: 430, status: "Completed", date: "2025-12-20" },
            { id: 25, customer: "Selena Gomez", amount: 380, status: "Pending", date: "2025-12-25" },
            { id: 26, customer: "Kanye West", amount: 670, status: "Completed", date: "2025-12-27" },
            { id: 27, customer: "Bruno Mars", amount: 250, status: "Pending", date: "2025-12-28" },
            { id: 28, customer: "Rihanna Fenty", amount: 740, status: "Completed", date: "2025-12-29" },
            { id: 29, customer: "Ed Sheeran", amount: 560, status: "Pending", date: "2025-12-30" },
            { id: 30, customer: "Billie Eilish", amount: 310, status: "Completed", date: "2025-12-31" },
          ]);
        }, 1000)
      );
    } catch (error) {
      return rejectWithValue("Failed to fetch orders");
    }
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    loading: false,
    error: null,
  },
  reducers: {
    deleteOrder: (state, action) => {
      state.orders = state.orders.filter((order) => order.id !== action.payload);
    },
    toggleStatus: (state, action) => {
      const order = state.orders.find((o) => o.id === action.payload);
      if (order) {
        order.status = order.status === "Pending" ? "Completed" : "Pending";
      }
    },
    addOrder: (state, action) => {
      const newOrder = {
        id: Date.now(),
        ...action.payload,
        status: "Pending",
        date: new Date().toISOString().split("T")[0],
      };
      state.orders.unshift(newOrder);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { deleteOrder, toggleStatus, addOrder } = orderSlice.actions;
export default orderSlice.reducer;