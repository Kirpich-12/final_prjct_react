import React, { createContext, useState, useEffect } from "react";
import { getUsers, saveUsers } from "../utils/storage";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("currentUser");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (username, password) => {
    const users = getUsers();
    const found = users.find(
      u => u.username === username && u.password === password
    );
    if (!found) return false;
    localStorage.setItem("currentUser", JSON.stringify(found));
    setUser(found);
    return true;
  };

  const register = (username, password) => {
    const users = getUsers();
    if (users.find(u => u.username === username)) return false;
    users.push({ username, password, score: 0 });
    saveUsers(users);
    setShowRegister(false);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  const updateScore = score => {
    const users = getUsers();
    const u = users.find(x => x.username === user.username);
    if (score > u.score) u.score = score;
    saveUsers(users);
    setUser({ ...u });
    localStorage.setItem("currentUser", JSON.stringify(u));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateScore,
        showRegister,
        setShowRegister
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
