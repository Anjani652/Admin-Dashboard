export default function Navbar({ onLogout }) {
  return (
    <div className="h-16 bg-white dark:bg-gray-800 dark:text-white shadow flex items-center justify-between px-6">

      <h2 className="font-semibold">Dashboard</h2>

      <div className="flex items-center gap-4">

        <input
          placeholder="Search..."
          className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg text-sm outline-none"
        />

        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>

      </div>
    </div>
  );
}