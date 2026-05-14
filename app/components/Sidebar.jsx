"use client";

import {
  useRouter,
  usePathname,
} from "next/navigation";

import {
  LayoutDashboard,
  Wallet,
  Landmark,
  BarChart3,
  CreditCard,
  User,
  LogOut,
} from "lucide-react";

export default function Sidebar() {

  const router =
  useRouter();

  const pathname =
  usePathname();


  // =========================
  // MENU
  // =========================

  const menuItems = [

    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },

    {
      name: "Holdings",
      icon: Wallet,
      path: "/holdings",
    },

    {
      name: "Mutual Funds",
      icon: Landmark,
      path: "/funds",
    },

    {
      name: "SIPs",
      icon: BarChart3,
      path: "/sips",
    },

    {
      name: "Transactions",
      icon: CreditCard,
      path: "/transactions",
    },

    {
      name: "Profile",
      icon: User,
      path: "/profile",
    },
  ];


  return (

    <div className="w-[290px] h-screen sticky top-0 bg-[#050816] border-r border-white/10 flex flex-col overflow-hidden">

      {/* GLOW */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-400/10 blur-3xl rounded-full" />


      {/* TOP */}
      <div className="relative z-10 flex-1 overflow-y-auto">

        {/* LOGO */}
        <div className="px-8 py-10 border-b border-white/5">

          <h1 className="text-5xl font-black text-cyan-400 tracking-tight">

            FinTrack

          </h1>

          <p className="text-gray-500 mt-2 text-sm">

            Smart Investment Platform

          </p>

        </div>


        {/* MENU */}
        <div className="px-5 py-8 space-y-3">

          {menuItems.map((item) => {

            const isActive =
            pathname === item.path;

            const Icon =
            item.icon;


            return (

              <button

                key={item.path}

                onClick={() =>
                  router.push(
                    item.path
                  )
                }

                className={`

                  group
                  w-full
                  flex
                  items-center
                  gap-4
                  px-5
                  py-4
                  rounded-2xl
                  transition-all
                  duration-300

                  ${

                    isActive

                    ? "bg-cyan-400 text-black shadow-lg shadow-cyan-400/20"

                    : "text-gray-400 hover:bg-white/5 hover:text-cyan-400"
                  }
                `}
              >

                {/* ICON */}
                <Icon
                  size={24}
                />


                {/* TEXT */}
                <span className="text-lg font-semibold">

                  {item.name}

                </span>

              </button>
            );
          })}

        </div>

      </div>


      {/* BOTTOM */}
      <div className="relative z-10 p-5 border-t border-white/5 bg-[#050816]">

        {/* PROFILE */}
       
         


        {/* LOGOUT */}
        <button

          onClick={() => {

            localStorage.removeItem(
              "token"
            );

            localStorage.removeItem(
              "investor"
            );

            router.push(
              "/login"
            );
          }}

          className="w-full flex items-center justify-center gap-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 py-4 rounded-2xl transition font-semibold text-lg"
        >

          <LogOut size={22} />

          Logout

        </button>

      </div>

    </div>
  );
}