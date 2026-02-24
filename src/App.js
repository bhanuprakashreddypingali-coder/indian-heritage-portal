import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Creator from "./pages/Creator";
import Guide from "./pages/Guide";
import MonumentDetails from "./pages/MonumentDetails";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status when app loads
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
  };

  return (
    <Router>
      {isLoggedIn && <Navbar handleLogout={handleLogout} />}

      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/home" />
            ) : (
              <Login setIsLoggedIn={setIsLoggedIn} />
            )
          }
        />

        <Route
          path="/home"
          element={
            isLoggedIn ? <Home /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin"
          element={
            isLoggedIn ? <Admin /> : <Navigate to="/" />
          }
        />

        <Route
          path="/creator"
          element={
            isLoggedIn ? <Creator /> : <Navigate to="/" />
          }
        />

        <Route
          path="/guide"
          element={
            isLoggedIn ? <Guide /> : <Navigate to="/" />
          }
        />

        <Route
          path="/monument/:id"
          element={
            isLoggedIn ? <MonumentDetails /> : <Navigate to="/" />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;