import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  toggleStatus,
  deleteUser,
  addUser,
} from "../features/userSlice";
import Layout from "../components/Layout";
import Modal from "../components/Modal";
import Loader from "../components/Loader";
import { toast } from "react-toastify";

const Users = () => {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.users);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "" });

  const usersPerPage = 5;

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Reset page when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // Safe filtering
  const filteredUsers =
    users?.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    ) || [];

  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) {
      toast.error("All fields are required");
      return;
    }

    dispatch(addUser(newUser));
    toast.success("User Added Successfully");
    setShowModal(false);
    setNewUser({ name: "", email: "" });
  };

  return (
    <Layout>
      {/* Header Section */}
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search user..."
          className="border px-3 py-1 rounded dark:bg-gray-800 dark:text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition"
        >
          + Add User
        </button>
      </div>

      {/* Loader */}
      {loading && <Loader />}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white dark:bg-gray-800 shadow rounded">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700 text-center">
              <th className="py-2">Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentUsers.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-4 text-gray-500 text-center">
                  No users found
                </td>
              </tr>
            ) : (
              currentUsers.map((user) => (
                <tr key={user.id} className="text-center border-t dark:border-gray-700">
                  <td className="py-2">{user.name}</td>
                  <td>{user.email}</td>

                  <td>
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        user.status === "active"
                          ? "bg-green-500"
                          : "bg-gray-400"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="space-x-2 py-2">
                    <button
                      onClick={() => {
                        dispatch(toggleStatus(user.id));
                        toast.info("User status updated");
                      }}
                      className="bg-indigo-500 text-white px-2 py-1 rounded hover:bg-indigo-600 transition"
                    >
                      Toggle
                    </button>

                    <button
                      onClick={() => {
                        dispatch(deleteUser(user.id));
                        toast.error("User deleted");
                      }}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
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

      {/* Modal */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2 className="text-lg font-bold mb-2 dark:text-white">
            Add New User
          </h2>

          <input
            type="text"
            placeholder="Name"
            className="border w-full mb-2 px-3 py-1 rounded dark:bg-gray-700 dark:text-white"
            value={newUser.name}
            onChange={(e) =>
              setNewUser({ ...newUser, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="border w-full mb-2 px-3 py-1 rounded dark:bg-gray-700 dark:text-white"
            value={newUser.email}
            onChange={(e) =>
              setNewUser({ ...newUser, email: e.target.value })
            }
          />

          <button
            onClick={handleAddUser}
            className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition"
          >
            Add
          </button>
        </Modal>
      )}
    </Layout>
  );
};

export default Users;