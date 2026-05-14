"use client";

import {
  useState,
} from "react";

import Link from "next/link";

import {
  useRouter,
} from "next/navigation";

import toast from "react-hot-toast";

import {
  useAuth,
} from "../context/AuthContext";

export default function LoginPage() {

  const router =
    useRouter();

  const { login } =
    useAuth();

  // ======================
  // STATE
  // ======================

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // ======================
  // LOGIN
  // ======================

  const handleLogin =
    async () => {

      try {

        setLoading(true);

        const response =
          await fetch(
            "http://localhost:5000/api/auth/login",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                email,
                password,
              }),
            }
          );

        const data =
          await response.json();

        console.log(data);

        if (data.success) {

          // SAVE TO CONTEXT
          login(
            data.data.token,
            data.data.investor
          );

          toast.success(
            "Login Successful"
          );

          router.push(
            "/dashboard"
          );

        } else {

          toast.error(
            data.message
          );
        }

      } catch (error) {

        console.log(error);

        toast.error(
          "Login Failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-black flex justify-center items-center px-4">

      {/* CARD */}
      <div className="bg-zinc-900 w-full max-w-[450px] p-10 rounded-3xl border border-white/10 shadow-2xl">

        {/* TITLE */}
        <div className="mb-10 text-center">

          <h1 className="text-5xl font-bold text-cyan-400">

            FinTrack

          </h1>

          <p className="text-gray-400 mt-3">

            Welcome back to your portfolio

          </p>

        </div>

        {/* FORM */}
        <div className="space-y-5">

          {/* EMAIL */}
          <input
            type="email"

            placeholder="Email"

            value={email}

            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }

            className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl text-white outline-none focus:border-cyan-400"
          />

          {/* PASSWORD */}
          <input
            type="password"

            placeholder="Password"

            value={password}

            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }

            className="w-full bg-zinc-800 border border-white/5 p-4 rounded-2xl text-white outline-none focus:border-cyan-400"
          />

          {/* BUTTON */}
          <button
            onClick={handleLogin}

            disabled={loading}

            className="w-full bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed text-black py-4 rounded-2xl font-bold text-lg transition"
          >

            {loading
              ? "Signing In..."
              : "Login"}

          </button>

        </div>

        {/* REGISTER LINK */}
        <div className="mt-8 text-center">

          <p className="text-gray-400">

            Don&apos;t have an account?

            <Link
              href="/register"

              className="text-cyan-400 font-semibold ml-2 hover:underline"
            >

              Register

            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}