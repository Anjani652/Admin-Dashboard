import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

export default function App() {
  const [dark, setDark] = useState(false);

  // login state 
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  //  login handler
  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  //  logout handler
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <div className={dark ? "dark" : ""}>
      <BrowserRouter>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="fixed bottom-4 right-4 bg-black text-white px-4 py-2 rounded-xl z-50"
        >
          {dark ? "Light" : "Dark"}
        </button>

        <Routes>

          {/* Login page */}
          <Route
            path="/login"
            element={
              isLoggedIn ? (
                <Navigate to="/" />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />

          {/* Protected routes */}
          {isLoggedIn ? (
            <Route path="/" element={<Layout onLogout={handleLogout} />}>
              <Route index element={<Dashboard />} />
              <Route path="users" element={<Users />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          ) : (
            <Route path="*" element={<Navigate to="/login" />} />
          )}

        </Routes>

      </BrowserRouter>
    </div>
  );
}