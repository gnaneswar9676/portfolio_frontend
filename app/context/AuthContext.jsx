"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [investor, setInvestor] = useState(null);
  const [loading, setLoading] = useState(true);

  // INITIAL LOAD
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedInvestor = localStorage.getItem("investor");

    if (savedToken) {
      setToken(savedToken);
    }

    if (savedInvestor) {
      setInvestor(JSON.parse(savedInvestor));
    }

    setLoading(false);
  }, []);

  // LOGIN
  const login = (token, investor) => {
    localStorage.setItem("token", token);

    localStorage.setItem(
      "investor",
      JSON.stringify(investor)
    );

    setToken(token);
    setInvestor(investor);
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("investor");

    setToken(null);
    setInvestor(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        investor,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);