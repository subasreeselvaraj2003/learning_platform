import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setToken(parsed.token);
      setUserId(parsed.userId);
      setUserName(parsed.name);
      setRole(parsed.role);
    }
    setLoading(false);
  }, []);

  const login = (authResponse) => {
    setToken(authResponse.token);
    setUserId(authResponse.userId);
    setUserName(authResponse.name);
    setRole(authResponse.role);
    localStorage.setItem("auth", JSON.stringify(authResponse));
  };

  const logout = () => {
    setToken(null);
    setUserId(null);
    setUserName(null);
    setRole(null);
    localStorage.removeItem("auth");
  };

  return (
    <AuthContext.Provider
      value={{ token, userId, userName, role, login, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
