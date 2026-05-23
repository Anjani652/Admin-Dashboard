export default function Settings() {
  return (
    <div className="space-y-8 text-gray-800 dark:text-white">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your account, security and preferences
        </p>
      </div>

      {/* PROFILE */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow space-y-6">

        <h2 className="text-lg font-semibold">Profile Information</h2>

        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>

          <div>
            <p className="font-medium">Anjani</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              patelanjani652@gmail.com
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input className="p-3 border rounded-lg dark:bg-gray-700" placeholder="Full Name" />
          <input className="p-3 border rounded-lg dark:bg-gray-700" placeholder="Email Address" />
        </div>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
          Update Profile
        </button>
      </div>

      {/* ACCOUNT */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow space-y-4">

        <h2 className="text-lg font-semibold">Account Settings</h2>

        <input className="w-full p-3 border rounded-lg dark:bg-gray-700" placeholder="Change Password" />
        <input className="w-full p-3 border rounded-lg dark:bg-gray-700" placeholder="Confirm Password" />

        <button className="bg-green-600 text-white px-5 py-2 rounded-lg">
          Save Changes
        </button>
      </div>

      {/* PREFERENCES */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow space-y-4">

        <h2 className="text-lg font-semibold">Preferences</h2>

        <div className="flex justify-between items-center">
          <span>Email Notifications</span>
          <input type="checkbox" className="w-5 h-5" defaultChecked />
        </div>

        <div className="flex justify-between items-center">
          <span>Push Notifications</span>
          <input type="checkbox" className="w-5 h-5" />
        </div>

        <div className="flex justify-between items-center">
          <span>Dark Mode</span>
          <span className="text-sm text-gray-400">Global Control</span>
        </div>

      </div>

      {/* SECURITY */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow space-y-4">

        <h2 className="text-lg font-semibold">Security</h2>

        <button className="bg-yellow-500 text-white px-5 py-2 rounded-lg">
          Enable 2FA
        </button>

        <button className="bg-gray-600 text-white px-5 py-2 rounded-lg">
          Logout from all devices
        </button>

      </div>

      {/* DANGER ZONE */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow border border-red-300 dark:border-red-500 space-y-3">

        <h2 className="text-lg font-semibold text-red-600">
          Danger Zone
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Deleting your account is permanent and cannot be undone.
        </p>

        <button className="bg-red-500 text-white px-5 py-2 rounded-lg">
          Delete Account
        </button>

      </div>

    </div>
  );
}