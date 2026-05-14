"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

const FundsContext = createContext();

export const FundsProvider = ({ children }) => {
  const [funds, setFunds] = useState([]);
  const [loading, setLoading] = useState(false);

  const { token } = useAuth();

  const fetchFunds = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/funds",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setFunds(data.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FundsContext.Provider
      value={{
        funds,
        loading,
        fetchFunds,
      }}
    >
      {children}
    </FundsContext.Provider>
  );
};

export const useFunds = () => useContext(FundsContext);