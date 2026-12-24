import { useEffect, useState } from "react";
import { getAllUsers, updateUserRole } from "../services/admin.service";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllUsers(search);
        setUsers(response.data);
      } catch (error) {
        setError(error.response?.data?.message || "Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [search]);

  const handleRoleUpdate = async () => {
    if (!selectedUser) return;

    const newRole = selectedUser.role === "admin" ? "user" : "admin";

    try {
      setUpdating(true);
      setActionError("");

      await updateUserRole(selectedUser._id, newRole);

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user._id === selectedUser._id ? { ...user, role: newRole } : user,
        ),
      );

      setSelectedUser(null);
    } catch (error) {
      setActionError(
        error.response?.data?.message || "Failed to update user role",
      );
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6 p-6 text-white">
      <div>
        <h1 className="text-3xl font-bold">User Management</h1>
        <p className="mt-2 text-slate-400">
          Manage registered users and their roles.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or email..."
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-purple-500"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
        {loading ? (
          <p className="p-6 text-slate-400">Loading users...</p>
        ) : error ? (
          <p className="p-6 text-red-400">{error}</p>
        ) : users.length === 0 ? (
          <p className="p-6 text-slate-400">No users found.</p>
        ) : (
          <table className="w-full text-left">
            <thead className="border-b border-slate-800 text-sm text-slate-400">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Registered On</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="border-b border-slate-800 last:border-0 hover:bg-slate-800/40"
                >
                  <td className="p-4 font-medium">{user.name}</td>
                  <td className="p-4 text-slate-400">{user.email}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        user.role === "admin"
                          ? "bg-purple-500/20 text-purple-400"
                          : "bg-cyan-500/20 text-cyan-400"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedUser(user);
                        setActionError("");
                      }}
                      className="rounded-lg bg-purple-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-purple-700"
                    >
                      {user.role === "admin" ? "Demote" : "Promote"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 text-white">
            <h2 className="text-xl font-bold">Confirm Role Change</h2>

            <p className="mt-3 text-slate-400">
              Are you sure you want to change {selectedUser.name}'s role to{" "}
              <strong className="text-white">
                {selectedUser.role === "admin" ? "user" : "admin"}?
              </strong>
            </p>

            {actionError && (
              <p className="mt-3 text-sm text-red-400">{actionError}</p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={updating}
                onClick={() => setSelectedUser(null)}
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm hover:bg-slate-600 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={updating}
                onClick={handleRoleUpdate}
                className="rounded-lg bg-purple-600 px-4 py-2 text-sm hover:bg-purple-700 disabled:opacity-50"
              >
                {updating ? "Updating..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
