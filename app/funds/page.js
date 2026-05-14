"use client";

import {
  useEffect,
  useState,
} from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import FundsTable from "../components/FundsTable";

import {
  useFunds,
} from "../context/FundsContext";

export default function FundsPage() {

  const {

    funds,
    fetchFunds,

  } = useFunds();


  // =========================
  // STATE
  // =========================

  const [search, setSearch] =
  useState("");

  const [

    categoryFilter,

    setCategoryFilter,

  ] = useState("All");

  const [

    riskFilter,

    setRiskFilter,

  ] = useState("All");


  // =========================
  // FETCH FUNDS
  // =========================

  useEffect(() => {

    fetchFunds();

  }, []);


  // =========================
  // FILTERED FUNDS
  // =========================

  const filteredFunds =
  funds.filter((fund) => {

    // SEARCH
    const matchesSearch =

      fund.fund_name
      .toLowerCase()
      .includes(
        search.toLowerCase()
      );


    // CATEGORY
    const matchesCategory =

      categoryFilter === "All"

      ? true

      : fund.category ===
        categoryFilter;


    // RISK
    const matchesRisk =

      riskFilter === "All"

      ? true

      : fund.risk_level ===
        riskFilter;


    return (

      matchesSearch &&
      matchesCategory &&
      matchesRisk
    );
  });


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

              Mutual Funds

            </h1>

            <p className="text-gray-400 mt-3 text-lg">

              Explore and invest in top mutual funds

            </p>

          </div>


          {/* SEARCH + FILTER */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">

            {/* SEARCH */}
            <input

              type="text"

              placeholder="Search Mutual Funds"

              value={search}

              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }

              className="bg-zinc-900 border border-white/10 rounded-2xl px-5 py-4 w-full lg:w-[350px] outline-none focus:border-cyan-400"
            />


            {/* CATEGORY */}
            <select

              value={categoryFilter}

              onChange={(e) =>
                setCategoryFilter(
                  e.target.value
                )
              }

              className="bg-zinc-900 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
            >

              <option value="All">
                All Categories
              </option>

              <option value="Large Cap">
                Large Cap
              </option>

              <option value="Small Cap">
                Small Cap
              </option>

              <option value="Flexi Cap">
                Flexi Cap
              </option>

              <option value="Mid Cap">
                Mid Cap
              </option>

              <option value="Equity">
                Equity
              </option>

            </select>


            {/* RISK */}
            <select

              value={riskFilter}

              onChange={(e) =>
                setRiskFilter(
                  e.target.value
                )
              }

              className="bg-zinc-900 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
            >

              <option value="All">
                All Risks
              </option>

              <option value="High">
                High Risk
              </option>

              <option value="Moderate">
                Moderate Risk
              </option>

              <option value="Low">
                Low Risk
              </option>

            </select>

          </div>


          {/* RESULTS */}
          <div className="mb-5 text-gray-400">

            Showing

            <span className="text-cyan-400 mx-2 font-semibold">

              {filteredFunds.length}

            </span>

            funds

          </div>


          {/* TABLE */}
          <FundsTable
            funds={filteredFunds}
          />

        </main>

      </div>

    </div>
  );
}