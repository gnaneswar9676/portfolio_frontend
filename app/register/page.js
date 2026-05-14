"use client";

import {
  useState,
} from "react";

import Link from "next/link";

import {
  useRouter,
} from "next/navigation";

import toast from "react-hot-toast";

export default function RegisterPage() {

  const router =
    useRouter();

  // ======================
  // STATE
  // ======================

  const [formData, setFormData] =
    useState({

      first_name: "",
      last_name: "",

      email: "",
      password: "",

      mobile: "",
      city: "",
    });

  const [loading, setLoading] =
    useState(false);

  // ======================
  // HANDLE CHANGE
  // ======================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // ======================
  // REGISTER
  // ======================

  const handleRegister =
    async () => {

      try {

        setLoading(true);

        const response =
          await fetch(
            "http://localhost:5000/api/auth/register",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify(
                formData
              ),
            }
          );

        const data =
          await response.json();

        if (data.success) {

          toast.success(
            "Registration Successful"
          );

          router.push(
            "/login"
          );

        } else {

          toast.error(
            data.message
          );
        }

      } catch (error) {

        console.log(error);

        toast.error(
          "Registration Failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-black flex justify-center items-center px-4">

      {/* CARD */}
      <div className="bg-zinc-900 w-full max-w-[500px] p-10 rounded-3xl border border-white/10 shadow-2xl">

        {/* TITLE */}
        <div className="mb-10 text-center">

          <h1 className="text-5xl font-bold text-cyan-400">

            FinTrack

          </h1>

          <p className="text-gray-400 mt-3">

            Create your investment account

          </p>

        </div>

        {/* FORM */}
        <div className="space-y-5">

          {/* FIRST NAME */}
          <input
            type="text"

            name="first_name"

            placeholder="First Name"

            value={formData.first_name}

            onChange={handleChange}

            className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl text-white outline-none focus:border-cyan-400"
          />

          {/* LAST NAME */}
          <input
            type="text"

            name="last_name"

            placeholder="Last Name"

            value={formData.last_name}

            onChange={handleChange}

            className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl text-white outline-none focus:border-cyan-400"
          />

          {/* EMAIL */}
          <input
            type="email"

            name="email"

            placeholder="Email"

            value={formData.email}

            onChange={handleChange}

            className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl text-white outline-none focus:border-cyan-400"
          />

          {/* PASSWORD */}
          <input
            type="password"

            name="password"

            placeholder="Password"

            value={formData.password}

            onChange={handleChange}

            className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl text-white outline-none focus:border-cyan-400"
          />

          {/* MOBILE */}
          <input
            type="text"

            name="mobile"

            placeholder="Mobile Number"

            value={formData.mobile}

            onChange={handleChange}

            className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl text-white outline-none focus:border-cyan-400"
          />

          {/* CITY */}
          <input
            type="text"

            name="city"

            placeholder="City"

            value={formData.city}

            onChange={handleChange}

            className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl text-white outline-none focus:border-cyan-400"
          />

          {/* BUTTON */}
          <button
            onClick={handleRegister}

            disabled={loading}

            className="w-full bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed text-black py-4 rounded-2xl font-bold text-lg transition"
          >

            {loading
              ? "Creating Account..."
              : "Create Account"}

          </button>

        </div>

        {/* LOGIN LINK */}
        <div className="mt-8 text-center">

          <p className="text-gray-400">

            Already have an account?

            <Link
              href="/login"

              className="text-cyan-400 font-semibold ml-2 hover:underline"
            >

              Login

            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}