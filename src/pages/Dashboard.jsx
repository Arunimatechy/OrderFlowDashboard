import Layout from "../components/Layout";
import RevenueChart from "../components/RevenueChart";
import UsersChart from "../components/UsersChart";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchOrders } from "../features/orderSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { orders = [] } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.amount),
    0
  );

  const totalOrders = orders.length;

  const completed = orders.filter(
    (o) => o.status === "Completed"
  ).length;

  return (
    <Layout>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h4 className="text-gray-400">Total Revenue</h4>
          <p className="text-3xl font-bold mt-2">${totalRevenue}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h4 className="text-gray-400">Total Orders</h4>
          <p className="text-3xl font-bold mt-2">{totalOrders}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h4 className="text-gray-400">Completed Orders</h4>
          <p className="text-3xl font-bold mt-2">{completed}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RevenueChart />
        <UsersChart />
      </div>
    </Layout>
  );
};

export default Dashboard;