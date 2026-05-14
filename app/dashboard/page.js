"use client";

import {
  useEffect,
} from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import DashboardCards from "../components/DashboardCards";
import PortfolioChart from "../components/PortfolioChart";
import PortfolioTable from "../components/PortfolioTable";

import {
  useInvestor,
} from "../context/InvestorContext";

export default function DashboardPage() {

  const {

    holdings,
    networth,

    fetchHoldings,
    fetchNetworth,

  } = useInvestor();


  useEffect(() => {

    fetchHoldings();

    fetchNetworth();

  }, []);


  return (

    <div className="flex bg-black text-white min-h-screen">

      <Sidebar />


      <div className="flex-1 flex flex-col">

        <Header />


        <main className="p-8 flex-1">

          <h1 className="text-4xl font-bold text-cyan-400 mb-8">

            Dashboard

          </h1>


          {/* DASHBOARD CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            <DashboardCards

              title="Total Networth"

              value={`₹ ${networth?.total_networth || 0}`}
            />


            <DashboardCards

              title="Holdings"

              value={holdings.length}
            />


            <DashboardCards

              title="Portfolio Growth"

              value="+12.4%"
            />

          </div>


          {/* CHART + PORTFOLIO */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <PortfolioChart
              holdings={holdings}
            />


            <PortfolioTable
              holdings={holdings}
            />

          </div>

        </main>

      </div>

    </div>
  );
}