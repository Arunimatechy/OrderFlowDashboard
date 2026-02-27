import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders, deleteOrder, toggleStatus } from "../features/orderSlice";
import Layout from "../components/Layout";
import Loader from "../components/Loader";
import { toast } from "react-toastify";

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const ordersPerPage = 5;

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  // Filtering
  const filteredOrders = orders
    ?.filter((order) =>
      order.customer.toLowerCase().includes(search.toLowerCase())
    )
    .filter((order) =>
      statusFilter === "All" ? true : order.status === statusFilter
    ) || [];

  // Pagination
  const indexOfLast = currentPage * ordersPerPage;
  const indexOfFirst = indexOfLast - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by customer..."
          className="border px-3 py-2 rounded dark:bg-gray-800"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded dark:bg-gray-800"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {loading && <Loader />}

      <div className="overflow-x-auto">
        <table className="w-full bg-white dark:bg-gray-800 shadow rounded">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700 text-center">
              <th className="py-2">Customer</th>
              <th>Amount ($)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentOrders.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No orders found
                </td>
              </tr>
            ) : (
              currentOrders.map((order) => (
                <tr key={order.id} className="text-center border-t dark:border-gray-700">
                  <td className="py-2">{order.customer}</td>
                  <td>${order.amount}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        order.status === "Completed"
                          ? "bg-green-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="space-x-2 py-2">
                    <button
                      onClick={() => {
                        dispatch(toggleStatus(order.id));
                        toast.info("Order status updated");
                      }}
                      className="bg-indigo-500 text-white px-2 py-1 rounded"
                    >
                      Toggle
                    </button>

                    <button
                      onClick={() => {
                        dispatch(deleteOrder(order.id));
                        toast.error("Order deleted");
                      }}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === index + 1
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-300 dark:bg-gray-600 dark:text-white"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default Orders;