"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

const InvestorContext = createContext();

export const InvestorProvider = ({ children }) => {
  const [holdings, setHoldings] = useState([]);
  const [networth, setNetworth] = useState(null);
  const [sips, setSips] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const { token, investor } = useAuth();

  // HOLDINGS
  const fetchHoldings = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/investors/${investor.investor_id}/holdings`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setHoldings(data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // NETWORTH
  const fetchNetworth = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/investors/${investor.investor_id}/networth`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setNetworth(data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH SIPS
  const fetchSIPs = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/sips`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setSips(data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH TRANSACTIONS
  const fetchTransactions = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/transactions`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setTransactions(data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // PROCESS SIP
  const processSIPPayment = async (sipId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/sips/${sipId}/process`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        // REFRESH EVERYTHING
        fetchSIPs();
        fetchHoldings();
        fetchNetworth();
        fetchTransactions();

        return {
          success: true,
        };
      } else {
        return {
          success: false,
          message: data.message,
        };
      }
    } catch (error) {
      console.log(error);

      return {
        success: false,
        message: "Payment failed",
      };
    }
  };

  return (
    <InvestorContext.Provider
      value={{
        holdings,
        networth,
        sips,
        transactions,

        fetchHoldings,
        fetchNetworth,
        fetchSIPs,
        fetchTransactions,

        processSIPPayment,
      }}
    >
      {children}
    </InvestorContext.Provider>
  );
};

export const useInvestor = () => useContext(InvestorContext);