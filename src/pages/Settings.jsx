import Layout from "../components/Layout";
import useDarkMode from "../hooks/useDarkMode";
import { useState } from "react";

const Settings = () => {
  const [dark, setDark] = useDarkMode();

  const [admin, setAdmin] = useState({
    name: "Admin User",
    email: "admin@example.com",
    password: "",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    orderAlerts: true,
    newUserAlerts: false,
  });

  const [system, setSystem] = useState({
    currency: "USD",
    timezone: "Asia/Kolkata",
    language: "English",
  });

  const handleAdminChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSystemChange = (e) => {
    setSystem({ ...system, [e.target.name]: e.target.value });
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-3xl font-bold">Settings</h2>

        {/* Admin Account */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">Admin Account</h3>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              value={admin.name}
              onChange={handleAdminChange}
              className="p-3 border rounded-lg dark:bg-gray-700"
            />
            <input
              type="email"
              name="email"
              value={admin.email}
              onChange={handleAdminChange}
              className="p-3 border rounded-lg dark:bg-gray-700"
            />
            <input
              type="password"
              name="password"
              value={admin.password}
              onChange={handleAdminChange}
              placeholder="New Password"
              className="p-3 border rounded-lg dark:bg-gray-700"
            />
          </div>
        </div>

        {/* Theme */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">Theme</h3>
          <button
            onClick={() => setDark(!dark)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Toggle Dark Mode
          </button>
        </div>

        {/* Notifications */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">Notifications</h3>

          <label className="flex justify-between mb-2">
            Email Notifications
            <input
              type="checkbox"
              name="email"
              checked={notifications.email}
              onChange={handleNotificationChange}
            />
          </label>

          <label className="flex justify-between mb-2">
            Order Alerts
            <input
              type="checkbox"
              name="orderAlerts"
              checked={notifications.orderAlerts}
              onChange={handleNotificationChange}
            />
          </label>
        </div>

        {/* System Preferences */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">System Preferences</h3>

          <select
            name="currency"
            value={system.currency}
            onChange={handleSystemChange}
            className="p-3 border rounded-lg dark:bg-gray-700"
          >
            <option value="USD">USD</option>
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
          </select>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;