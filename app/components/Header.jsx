"use client";

import {
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import {
  Bell,
  Search,
  ChevronDown,
} from "lucide-react";

import {
  useAuth,
} from "../context/AuthContext";

export default function Header() {

  const router =
  useRouter();

  const { investor } =
  useAuth();


  // =========================
  // STATE
  // =========================

  const [search, setSearch] =
  useState("");


  // =========================
  // SEARCH HANDLER
  // =========================

  const handleSearch =
  (e) => {

    if (
      e.key === "Enter"
    ) {

      const value =
      search
      .toLowerCase()
      .trim();


      // DASHBOARD
      if (
        value.includes(
          "dashboard"
        )
      ) {

        router.push(
          "/dashboard"
        );
      }


      // HOLDINGS
      else if (

        value.includes(
          "holding"
        )

      ) {

        router.push(
          "/holdings"
        );
      }


      // FUNDS
      else if (

        value.includes(
          "fund"
        )

      ) {

        router.push(
          "/funds"
        );
      }


      // SIP
      else if (

        value.includes(
          "sip"
        )

      ) {

        router.push(
          "/sips"
        );
      }


      // TRANSACTIONS
      else if (

        value.includes(
          "transaction"
        )

      ) {

        router.push(
          "/transactions"
        );
      }


      // PROFILE
      else if (

        value.includes(
          "profile"
        )

      ) {

        router.push(
          "/profile"
        );
      }
    }
  };


  return (

    <div className="h-[90px] bg-[#050816]/90 backdrop-blur-xl border-b border-white/10 px-8 flex items-center justify-between sticky top-0 z-40">

      {/* LEFT */}
      <div>

        <h1 className="text-4xl font-black text-white tracking-tight">

          Welcome Back 👋

        </h1>

        <p className="text-gray-400 mt-1 text-lg">

          Manage your investments smartly

        </p>

      </div>


      {/* RIGHT */}
      <div className="flex items-center gap-5">

        {/* SEARCH */}
        <div className="hidden lg:flex items-center gap-3 bg-white/[0.04] border border-white/10 px-5 py-3 rounded-2xl w-[320px]">

          <Search
            size={20}
            className="text-gray-500"
          />

          <input

            type="text"

            placeholder="Search pages..."

            value={search}

            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }

            onKeyDown={
              handleSearch
            }

            className="bg-transparent outline-none text-white placeholder:text-gray-500 w-full"
          />

        </div>


        {/* NOTIFICATION */}
        <button className="relative w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center hover:border-cyan-400/40 transition">

          <Bell
            size={22}
            className="text-white"
          />

          {/* DOT */}
          <div className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full border-2 border-[#050816]" />

        </button>


        {/* PROFILE */}
        <button

          onClick={() =>
            router.push(
              "/profile"
            )
          }

          className="flex items-center gap-4 bg-white/[0.04] hover:bg-white/[0.06] border border-white/10 px-4 py-3 rounded-2xl transition"
        >

          {/* AVATAR */}
          <div className="w-14 h-14 rounded-2xl bg-cyan-400 flex items-center justify-center text-black text-xl font-black shadow-lg shadow-cyan-400/20">

            {
              investor?.first_name
              ?.charAt(0)
            }

          </div>


          {/* INFO */}
          <div className="hidden md:block text-left">

            <h1 className="text-white font-bold text-lg leading-none">

              {investor?.first_name}

              {" "}

              {investor?.last_name}

            </h1>

            <p className="text-gray-400 text-sm mt-2">

              Investor Account

            </p>

          </div>


          {/* DROPDOWN */}
          <ChevronDown
            size={20}
            className="text-gray-400"
          />

        </button>

      </div>

    </div>
  );
}