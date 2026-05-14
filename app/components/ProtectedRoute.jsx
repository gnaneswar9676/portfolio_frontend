"use client";

import {
  useEffect,
} from "react";

import {
  useRouter,
} from "next/navigation";

import {
  useAuth,
} from "../context/AuthContext";

export default function ProtectedRoute({
  children,
}) {

  const router =
  useRouter();

  const {
    token,
    loading,
  } = useAuth();


  useEffect(() => {

    if (
      !loading &&
      !token
    ) {

      router.push(
        "/login"
      );
    }

  }, [token, loading]);


  if (
    loading ||
    !token
  ) {

    return (

      <div className="min-h-screen bg-black text-white flex justify-center items-center">

        Loading...

      </div>
    );
  }


  return children;
}