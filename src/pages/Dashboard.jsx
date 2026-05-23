import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const data = [
  { name: "Mon", users: 400 },
  { name: "Tue", users: 900 },
  { name: "Wed", users: 700 },
  { name: "Thu", users: 1200 },
  { name: "Fri", users: 1500 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 text-gray-800 dark:text-white">

      <h1 className="text-3xl font-bold">Dashboard</h1>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <p>Users</p>
          <h2 className="text-3xl text-blue-500 font-bold">12,540</h2>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <p>Revenue</p>
          <h2 className="text-3xl text-green-500 font-bold">$48,200</h2>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <p>Orders</p>
          <h2 className="text-3xl text-purple-500 font-bold">1,320</h2>
        </div>

      </div>

      {/* CHARTS */}
      <div className="grid lg:grid-cols-2 gap-6">

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h2 className="mb-4 font-semibold">User Growth</h2>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line dataKey="users" stroke="#3b82f6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h2 className="mb-4 font-semibold">Activity</h2>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}