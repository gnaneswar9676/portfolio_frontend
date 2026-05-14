"use client";

import {
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import toast from "react-hot-toast";

export default function FundsTable({
  funds,
}) {

  const router =
  useRouter();


  // =========================
  // STATE
  // =========================

  const [

    showInvestModal,

    setShowInvestModal,

  ] = useState(false);

  const [

    selectedFund,

    setSelectedFund,

  ] = useState(null);

  const [

    investmentAmount,

    setInvestmentAmount,

  ] = useState("");


  // =========================
  // OPEN INVEST MODAL
  // =========================

  const openInvestModal =
  (fund) => {

    setSelectedFund(
      fund
    );

    setShowInvestModal(true);
  };


  // =========================
  // INVEST NOW
  // =========================

  const investNow =
  async () => {

    try {

      const token =
      localStorage.getItem(
        "token"
      );


      const toastId =
      toast.loading(
        "Processing Investment..."
      );


      const response =
      await fetch(

        "http://localhost:5000/api/investments",

        {

          method: "POST",

          headers: {

            "Content-Type":
            "application/json",

            Authorization:
            `Bearer ${token}`,
          },

          body: JSON.stringify({

            fund_id:
            selectedFund.fund_id,

            amount:
            Number(
              investmentAmount
            ),
          }),
        }
      );


      const data =
      await response.json();


      if (data.success) {

        toast.success(

          "Investment Successful",

          {
            id: toastId,
          }
        );


        setShowInvestModal(false);

        setInvestmentAmount("");


        // REFRESH PORTFOLIO
        window.dispatchEvent(

          new Event(
            "portfolioUpdated"
          )
        );

      } else {

        toast.error(

          data.message,

          {
            id: toastId,
          }
        );
      }

    } catch (error) {

      console.log(error);

      toast.error(
        "Investment Failed"
      );
    }
  };


  return (

    <>

      {/* TABLE */}
      <div className="bg-zinc-900 rounded-3xl p-6 overflow-x-auto border border-white/5">

        <table className="w-full">

          {/* HEADER */}
          <thead>

            <tr className="text-cyan-400 border-b border-white/10">

              <th className="p-5 text-left">
                Fund
              </th>

              <th className="p-5 text-left">
                AMC
              </th>

              <th className="p-5 text-left">
                Category
              </th>

              <th className="p-5 text-left">
                NAV
              </th>

              <th className="p-5 text-left">
                Risk
              </th>

              <th className="p-5 text-left">
                Action
              </th>

            </tr>

          </thead>


          {/* BODY */}
          <tbody>

            {funds.length > 0 ? (

              funds.map((fund) => (

                <tr

                  key={fund.fund_id}

                  className="border-b border-white/5 hover:bg-white/5 transition"
                >

                  {/* FUND */}
                  <td className="p-5">

                    <div>

                      <p className="font-semibold text-white text-lg">

                        {fund.fund_name}

                      </p>

                    </div>

                  </td>


                  {/* AMC */}
                  <td className="p-5 text-gray-300">

                    {fund.amc_name}

                  </td>


                  {/* CATEGORY */}
                  <td className="p-5">

                    <span className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-sm">

                      {fund.category}

                    </span>

                  </td>


                  {/* NAV */}
                  <td className="p-5 text-cyan-400 font-bold text-lg">

                    ₹ {fund.nav}

                  </td>


                  {/* RISK */}
                  <td className="p-5">

                    <span

                      className={`

                        px-3
                        py-1
                        rounded-full
                        text-sm

                        ${

                          fund.risk_level === "High"

                          ? "bg-red-500/20 text-red-400"

                          : fund.risk_level === "Moderate"

                          ? "bg-yellow-500/20 text-yellow-400"

                          : "bg-green-500/20 text-green-400"
                        }
                      `}
                    >

                      {fund.risk_level}

                    </span>

                  </td>


                  {/* ACTION */}
                  <td className="p-5">

                    <div className="flex gap-3">

                      {/* INVEST NOW */}
                      <button

                        onClick={() =>
                          openInvestModal(
                            fund
                          )
                        }

                        className="bg-cyan-400 hover:bg-cyan-300 text-black px-4 py-3 rounded-2xl font-semibold transition"
                      >

                        Invest Now

                      </button>


                      {/* START SIP */}
                      <button

                        onClick={() =>
                          router.push(

                            `/sips?fundId=${fund.fund_id}`
                          )
                        }

                        className="bg-white/5 hover:bg-white/10 text-white px-4 py-3 rounded-2xl font-semibold transition border border-white/10"
                      >

                        Start SIP

                      </button>

                    </div>

                  </td>

                </tr>
              ))

            ) : (

              <tr>

                <td
                  colSpan="6"

                  className="text-center py-16 text-gray-400 text-xl"
                >

                  No funds found

                </td>

              </tr>
            )}

          </tbody>

        </table>

      </div>


      {/* INVEST MODAL */}
      {showInvestModal && (

        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

          <div className="bg-zinc-900 p-8 rounded-3xl w-[450px] border border-white/10">

            {/* TITLE */}
            <h1 className="text-3xl font-bold text-cyan-400 mb-2">

              One-Time Investment

            </h1>

            <p className="text-gray-400 mb-8">

              Invest instantly into mutual fund

            </p>


            {/* FUND */}
            <div className="bg-zinc-800 p-5 rounded-2xl mb-6">

              <p className="text-white font-semibold text-xl">

                {selectedFund?.fund_name}

              </p>

              <p className="text-gray-400 mt-1">

                {selectedFund?.amc_name}

              </p>

            </div>


            {/* AMOUNT */}
            <input

              type="number"

              placeholder="Investment Amount"

              value={investmentAmount}

              onChange={(e) =>
                setInvestmentAmount(
                  e.target.value
                )
              }

              className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl mb-8 outline-none focus:border-cyan-400"
            />


            {/* BUTTONS */}
            <div className="flex gap-4">

              <button

                onClick={investNow}

                className="flex-1 bg-cyan-400 hover:bg-cyan-300 text-black py-4 rounded-2xl font-bold transition"
              >

                Invest Now

              </button>


              <button

                onClick={() =>
                  setShowInvestModal(false)
                }

                className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 py-4 rounded-2xl font-bold transition"
              >

                Cancel

              </button>

            </div>

          </div>

        </div>
      )}

    </>
  );
}