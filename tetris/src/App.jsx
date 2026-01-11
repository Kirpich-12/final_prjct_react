import React, { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Tetris from "./components/game/Tetris";
import Leaderboard from "./components/lead/Leaderboard";

function AppContent() {
  const { user, showRegister, logout } = useContext(AuthContext);

  if (!user) {
    return showRegister ? <Register /> : <Login />;
  }

  return (
    <div className="app">
      <header>
        <h2>Tetris — {user.username}</h2>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="layout">
        <Tetris />
        <Leaderboard />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
