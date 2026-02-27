import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const baseStyle =
    "block px-4 py-2 rounded transition duration-200";

  return (
    <aside className="w-64 bg-indigo-700 dark:bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-8">SaaS Admin</h2>

      <nav className="space-y-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${baseStyle} ${
              isActive ? "bg-indigo-900" : "hover:bg-indigo-600"
            }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            `${baseStyle} ${
              isActive ? "bg-indigo-900" : "hover:bg-indigo-600"
            }`
          }
        >
          Users
        </NavLink>

        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `${baseStyle} ${
              isActive ? "bg-indigo-900" : "hover:bg-indigo-600"
            }`
          }
        >
          Orders
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `${baseStyle} ${
              isActive ? "bg-indigo-900" : "hover:bg-indigo-600"
            }`
          }
        >
          Settings
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;