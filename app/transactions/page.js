"use client";

import {
  useEffect,
  useState,
} from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Header";
import ProtectedRoute from "../components/ProtectedRoute";
import TransactionsTable from "../components/TransactionsTable";

import {
  fetchWithAuth,
} from "../services/api";

export default function TransactionsPage() {

  // =========================
  // STATE
  // =========================

  const [

    transactions,

    setTransactions,

  ] = useState([]);


  const [

    loading,

    setLoading,

  ] = useState(true);


  // =========================
  // LOAD TRANSACTIONS
  // =========================

  async function loadTransactions() {

    try {

      setLoading(true);


      // CORRECT API
      const response =

      await fetchWithAuth(
        "/sips/transactions/all"
      );


      console.log(
        "Transactions Response:",
        response
      );


      setTransactions(
        response.data || []
      );

    } catch (error) {

      console.log(
        "Transaction Error:",
        error
      );

    } finally {

      setLoading(false);
    }
  }


  // =========================
  // AUTO REFRESH
  // =========================

  useEffect(() => {

    loadTransactions();


    // REFRESH AFTER SIP PAYMENT
    window.addEventListener(

      "portfolioUpdated",

      loadTransactions
    );


    return () => {

      window.removeEventListener(

        "portfolioUpdated",

        loadTransactions
      );
    };

  }, []);


  return (

    <ProtectedRoute>

      <div className="flex bg-[#020617] min-h-screen">

        {/* SIDEBAR */}
        <Sidebar />


        {/* MAIN */}
        <div className="flex-1">

          {/* NAVBAR */}
          <Navbar />


          {/* CONTENT */}
          <div className="p-8">

            {/* TITLE */}
            <div className="mb-8">

              <h1 className="text-4xl font-bold text-white">

                Transactions

              </h1>

              <p className="text-gray-400 mt-2">

                Complete SIP transaction history

              </p>

            </div>


            {/* LOADING */}
            {loading ? (

              <div className="flex justify-center items-center h-[300px]">

                <p className="text-cyan-400 text-xl animate-pulse">

                  Loading Transactions...

                </p>

              </div>

            ) : (

              <TransactionsTable
                transactions={transactions}
              />
            )}

          </div>

        </div>

      </div>

    </ProtectedRoute>
  );
}