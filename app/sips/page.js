"use client";

import {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import {
  useInvestor,
} from "../context/InvestorContext";

import {
  useFunds,
} from "../context/FundsContext";

export default function SIPsPage() {

  // =========================
  // CONTEXT
  // =========================

  const {

    sips,
    fetchSIPs,
    processSIPPayment,

  } = useInvestor();


  const {

    funds,
    fetchFunds,

  } = useFunds();


  // =========================
  // STATE
  // =========================

  const [showModal, setShowModal] =
  useState(false);

  const [selectedFund, setSelectedFund] =
  useState("");

  const [sipAmount, setSipAmount] =
  useState("");

  const [sipDate, setSipDate] =
  useState("");


  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {

    fetchSIPs();

    fetchFunds();

  }, []);


  // =========================
  // CREATE SIP
  // =========================

  const createSIP =
  async () => {

    try {

      const token =
      localStorage.getItem(
        "token"
      );


      const toastId =
      toast.loading(
        "Creating SIP..."
      );


      const response =
      await fetch(

        "http://localhost:5000/api/sips",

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
            Number(selectedFund),

            sip_amount:
            Number(sipAmount),

            sip_date:
            Number(sipDate),
          }),
        }
      );


      const data =
      await response.json();


      if (data.success) {

        toast.success(

          "SIP Created Successfully",

          {
            id: toastId,
          }
        );


        setShowModal(false);

        setSelectedFund("");

        setSipAmount("");

        setSipDate("");


        await fetchSIPs();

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
        "Failed To Create SIP"
      );
    }
  };


  // =========================
  // PROCESS PAYMENT
  // =========================

  const handlePayment =
  async (sipId) => {

    try {

      const toastId =
      toast.loading(
        "Processing Payment..."
      );


      const result =
      await processSIPPayment(
        sipId
      );


      if (result.success) {

        toast.success(

          "Investment Successful",

          {
            id: toastId,
          }
        );


        window.dispatchEvent(

          new Event(
            "portfolioUpdated"
          )
        );


        await fetchSIPs();

      } else {

        toast.error(

          result.message,

          {
            id: toastId,
          }
        );
      }

    } catch (error) {

      console.log(error);

      toast.error(
        "Payment Failed"
      );
    }
  };


  // =========================
  // PAUSE SIP
  // =========================

  const pauseSIP =
  async (sipId) => {

    try {

      const token =
      localStorage.getItem(
        "token"
      );


      const response =
      await fetch(

        `http://localhost:5000/api/sips/${sipId}/pause`,

        {

          method: "PATCH",

          headers: {

            Authorization:
            `Bearer ${token}`,
          },
        }
      );


      const data =
      await response.json();


      if (data.success) {

        toast.success(
          "SIP Paused"
        );

        await fetchSIPs();
      }

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed To Pause SIP"
      );
    }
  };


  // =========================
  // RESUME SIP
  // =========================

  const resumeSIP =
  async (sipId) => {

    try {

      const token =
      localStorage.getItem(
        "token"
      );


      const response =
      await fetch(

        `http://localhost:5000/api/sips/${sipId}/resume`,

        {

          method: "PATCH",

          headers: {

            Authorization:
            `Bearer ${token}`,
          },
        }
      );


      const data =
      await response.json();


      if (data.success) {

        toast.success(
          "SIP Resumed"
        );

        await fetchSIPs();
      }

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed To Resume SIP"
      );
    }
  };


  // =========================
  // CANCEL SIP
  // =========================

  const cancelSIP =
  async (sipId) => {

    try {

      const token =
      localStorage.getItem(
        "token"
      );


      const response =
      await fetch(

        `http://localhost:5000/api/sips/${sipId}/cancel`,

        {

          method: "PATCH",

          headers: {

            Authorization:
            `Bearer ${token}`,
          },
        }
      );


      const data =
      await response.json();


      if (data.success) {

        toast.success(
          "SIP Cancelled"
        );

        await fetchSIPs();
      }

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed To Cancel SIP"
      );
    }
  };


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

          {/* TOP */}
          <div className="flex justify-between items-center mb-10">

            <div>

              <h1 className="text-5xl font-bold text-cyan-400">

                SIP Investments

              </h1>

              <p className="text-gray-400 mt-3 text-lg">

                Manage and track your SIPs.

              </p>

            </div>


            <button

              onClick={() =>
                setShowModal(true)
              }

              className="bg-cyan-400 hover:bg-cyan-300 text-black px-8 py-4 rounded-2xl font-bold text-lg transition"
            >

              + Create SIP

            </button>

          </div>


          {/* SIP CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

            {sips.length > 0 ? (

              sips.map((sip) => (

                <div

                  key={sip.sip_id}

                  className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7 shadow-2xl hover:border-cyan-400/30 transition duration-300"
                >

                  {/* GLOW */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/10 blur-3xl rounded-full" />


                  {/* TOP */}
                  <div className="relative flex justify-between items-start">

                    {/* FUND */}
                    <div>

                      <h1 className="text-3xl font-bold text-cyan-400">

                        {sip.fund_name}

                      </h1>

                      <p className="text-gray-400 mt-2 text-lg">

                        {sip.amc_name}

                      </p>

                    </div>


                    {/* STATUS */}
                    <div>

                      <span

                        className={`

                          px-5
                          py-2
                          rounded-full
                          text-sm
                          font-semibold
                          shadow-lg

                          ${

                            sip.status === "ACTIVE"

                            ? "bg-green-500/20 text-green-400"

                            : sip.status === "PAUSED"

                            ? "bg-yellow-500/20 text-yellow-400"

                            : "bg-red-500/20 text-red-400"
                          }
                        `}
                      >

                        {sip.status}

                      </span>

                    </div>

                  </div>


                  {/* DETAILS */}
                  <div className="relative mt-10 space-y-7">

                    {/* SIP AMOUNT */}
                    <div>

                      <p className="text-gray-400 text-sm uppercase tracking-wider">

                        Monthly SIP

                      </p>

                      <h1 className="text-5xl font-black text-cyan-400 mt-2">

                        ₹ {sip.sip_amount}

                      </h1>

                    </div>


                    {/* SIP DATE */}
                    <div>

                      <p className="text-gray-400 text-sm uppercase tracking-wider">

                        SIP Schedule

                      </p>

                      <p className="text-white text-xl font-semibold mt-2">

                        Every Month on {sip.sip_date}

                      </p>

                    </div>

                  </div>


                  {/* ACTIONS */}
                  <div className="relative mt-10 space-y-4">

                    {/* PAY BUTTON */}
                    {sip.status !== "CANCELLED" && (

                      <button

                        onClick={() =>
                          handlePayment(
                            sip.sip_id
                          )
                        }

                        className="w-full bg-cyan-400 hover:bg-cyan-300 text-black py-4 rounded-2xl font-bold text-lg transition shadow-lg"
                      >

                        Proceed To Pay

                      </button>
                    )}


                    {/* ACTIVE SIP */}
                    {sip.status === "ACTIVE" && (

                      <div className="grid grid-cols-2 gap-4">

                        {/* PAUSE */}
                        <button

                          onClick={() =>
                            pauseSIP(
                              sip.sip_id
                            )
                          }

                          className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 py-3 rounded-2xl font-semibold transition"
                        >

                          Pause SIP

                        </button>


                        {/* CANCEL */}
                        <button

                          onClick={() =>
                            cancelSIP(
                              sip.sip_id
                            )
                          }

                          className="bg-red-500/20 hover:bg-red-500/30 text-red-400 py-3 rounded-2xl font-semibold transition"
                        >

                          Cancel SIP

                        </button>

                      </div>
                    )}


                    {/* PAUSED SIP */}
                    {sip.status === "PAUSED" && (

                      <div className="grid grid-cols-2 gap-4">

                        {/* RESUME */}
                        <button

                          onClick={() =>
                            resumeSIP(
                              sip.sip_id
                            )
                          }

                          className="bg-green-500/20 hover:bg-green-500/30 text-green-400 py-3 rounded-2xl font-semibold transition"
                        >

                          Resume SIP

                        </button>


                        {/* CANCEL */}
                        <button

                          onClick={() =>
                            cancelSIP(
                              sip.sip_id
                            )
                          }

                          className="bg-red-500/20 hover:bg-red-500/30 text-red-400 py-3 rounded-2xl font-semibold transition"
                        >

                          Cancel SIP

                        </button>

                      </div>
                    )}


                    {/* CANCELLED SIP */}
                    {sip.status === "CANCELLED" && (

                      <div className="bg-red-500/10 border border-red-500/20 text-red-400 py-4 rounded-2xl font-bold flex items-center justify-center">

                        SIP Cancelled

                      </div>
                    )}

                  </div>

                </div>
              ))

            ) : (

              <div className="text-gray-400 text-xl">

                No SIPs found

              </div>
            )}

          </div>

        </main>

      </div>


      {/* MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

          <div className="bg-zinc-900 p-8 rounded-3xl w-[450px] border border-white/10">

            {/* TITLE */}
            <h1 className="text-3xl font-bold text-cyan-400 mb-2">

              Create SIP

            </h1>

            <p className="text-gray-400 mb-8">

              Start investing instantly

            </p>


            {/* FUND SELECT */}
            <select

              value={selectedFund}

              onChange={(e) =>
                setSelectedFund(
                  e.target.value
                )
              }

              className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl mb-5 outline-none focus:border-cyan-400"
            >

              <option value="">
                Select Fund
              </option>


              {funds.map((fund) => (

                <option
                  key={fund.fund_id}
                  value={fund.fund_id}
                >

                  {fund.fund_name}

                </option>
              ))}

            </select>


            {/* SIP AMOUNT */}
            <input

              type="number"

              placeholder="Monthly SIP Amount"

              value={sipAmount}

              onChange={(e) =>
                setSipAmount(
                  e.target.value
                )
              }

              className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl mb-5 outline-none focus:border-cyan-400"
            />


            {/* SIP DATE */}
            <input

              type="number"

              placeholder="SIP Date (1-28)"

              value={sipDate}

              onChange={(e) =>
                setSipDate(
                  e.target.value
                )
              }

              className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl mb-8 outline-none focus:border-cyan-400"
            />


            {/* BUTTONS */}
            <div className="flex gap-4">

              <button

                onClick={createSIP}

                className="flex-1 bg-cyan-400 hover:bg-cyan-300 text-black py-4 rounded-2xl font-bold transition"
              >

                Create SIP

              </button>


              <button

                onClick={() =>
                  setShowModal(false)
                }

                className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 py-4 rounded-2xl font-bold transition"
              >

                Cancel

              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}