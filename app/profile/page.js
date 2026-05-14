"use client";

import {
  useEffect,
} from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import {
  useAuth,
} from "../context/AuthContext";

import {
  useInvestor,
} from "../context/InvestorContext";

export default function ProfilePage() {

  const { investor } =
  useAuth();


  const {

    holdings,
    networth,
    sips,

    fetchHoldings,
    fetchNetworth,
    fetchSIPs,

  } = useInvestor();


  // LOAD DATA
  useEffect(() => {

    fetchHoldings();

    fetchNetworth();

    fetchSIPs();

  }, []);


  // TOTAL INVESTED
  const totalInvested =
  holdings.reduce(

    (acc, item) =>

      acc +
      Number(
        item.current_value
      ),

    0
  );


  return (

    <div className="flex bg-black text-white min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />


      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <Header />


        {/* CONTENT */}
        <main className="p-8 flex-1">

          {/* TITLE */}
          <div className="mb-10">

            <h1 className="text-5xl font-bold text-cyan-400">

              Investor Profile

            </h1>

            <p className="text-gray-400 mt-3">

              Portfolio overview and investor details

            </p>

          </div>


          {/* PROFILE CARD */}
          <div className="bg-zinc-900 rounded-3xl p-10 border border-white/5">

            {/* TOP */}
            <div className="flex flex-col md:flex-row md:items-center gap-8 mb-12">

              {/* AVATAR */}
              <div className="w-32 h-32 rounded-full bg-cyan-400 flex items-center justify-center text-black text-6xl font-bold shadow-lg">

                {
                  investor?.first_name?.charAt(0)
                }

              </div>


              {/* INFO */}
              <div>

                <h1 className="text-5xl font-bold text-white">

                  {investor?.first_name}

                  {" "}

                  {investor?.last_name}

                </h1>

                <p className="text-cyan-400 mt-3 text-xl">

                  FinTrack Investor

                </p>

              </div>

            </div>


            {/* STATS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">

              {/* NETWORTH */}
              <div className="bg-black/40 rounded-2xl p-6 border border-white/5">

                <p className="text-gray-400">

                  Networth

                </p>

                <h1 className="text-3xl font-bold text-cyan-400 mt-3">

                  ₹ {

                    networth?.total_networth || 0
                  }

                </h1>

              </div>


              {/* HOLDINGS */}
              <div className="bg-black/40 rounded-2xl p-6 border border-white/5">

                <p className="text-gray-400">

                  Holdings

                </p>

                <h1 className="text-3xl font-bold text-green-400 mt-3">

                  {holdings.length}

                </h1>

              </div>


              {/* SIPS */}
              <div className="bg-black/40 rounded-2xl p-6 border border-white/5">

                <p className="text-gray-400">

                  Active SIPs

                </p>

                <h1 className="text-3xl font-bold text-yellow-400 mt-3">

                  {sips.length}

                </h1>

              </div>


              {/* INVESTED */}
              <div className="bg-black/40 rounded-2xl p-6 border border-white/5">

                <p className="text-gray-400">

                  Total Investments

                </p>

                <h1 className="text-3xl font-bold text-purple-400 mt-3">

                  ₹ {totalInvested.toFixed(2)}

                </h1>

              </div>

            </div>


            {/* DETAILS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* EMAIL */}
              <div className="bg-black/30 rounded-2xl p-6">

                <p className="text-gray-400 mb-2">

                  Email

                </p>

                <p className="text-white text-xl font-semibold">

                  {investor?.email}

                </p>

              </div>


              {/* MOBILE */}
              


              


              {/* ID */}
              <div className="bg-black/30 rounded-2xl p-6">

                <p className="text-gray-400 mb-2">

                  Investor ID

                </p>

                <p className="text-cyan-400 text-xl font-semibold">

                  #{investor?.investor_id}

                </p>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}