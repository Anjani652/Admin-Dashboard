import { useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([
    { name: "Aman", email: "aman@gmail.com", status: "Active" },
    { name: "Riya", email: "riya@gmail.com", status: "Inactive" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const addUser = () => {
    if (!name || !email) return;

    setUsers([...users, { name, email, status: "Active" }]);
    setName("");
    setEmail("");
    setShowForm(false);
  };

  const deleteUser = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">

      {/*HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-white">Users</h1>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add User
        </button>
      </div>

      {/*FORM CARD */}
      {showForm && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow space-y-4">

          <h2 className="text-lg font-semibold">Add New User</h2>

          <div className="flex gap-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full p-2 border rounded-lg dark:bg-gray-700"
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full p-2 border rounded-lg dark:bg-gray-700"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={addUser}
              className="bg-green-600 text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>

            <button
              onClick={() => setShowForm(false)}
              className="bg-gray-400 text-white px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>

        </div>
      )}

      {/*TABLE CARD */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow overflow-hidden">

        <table className="w-full text-gray-800 dark:text-white">

          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u, i) => (
              <tr
                key={i}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td className="p-4">{u.name}</td>
                <td className="p-4">{u.email}</td>

                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      u.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {u.status}
                  </span>
                </td>

                <td className="p-4">
                  <button
                    onClick={() => deleteUser(i)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}