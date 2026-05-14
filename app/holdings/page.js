"use client";

import {
  useEffect,
} from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import HoldingsTable from "../components/HoldingsTable";

import {
  useInvestor,
} from "../context/InvestorContext";

export default function HoldingsPage() {

  const {

    holdings,

    fetchHoldings,

  } = useInvestor();


  useEffect(() => {

    fetchHoldings();

  }, []);


  return (

    <div className="flex bg-black text-white min-h-screen">

      <Sidebar />


      <div className="flex-1 flex flex-col">

        <Header />


        <main className="p-8 flex-1">

          <h1 className="text-4xl font-bold text-cyan-400 mb-8">

            Holdings

          </h1>


          <HoldingsTable
            holdings={holdings}
          />

        </main>

      </div>

    </div>
  );
}