"use client";

import {
  AuthProvider,
} from "../context/AuthContext";

import {
  FundsProvider,
} from "../context/FundsContext";

import {
  InvestorProvider,
} from "../context/InvestorContext";

export default function AppProvider({
  children,
}) {

  return (

    <AuthProvider>

      <FundsProvider>

        <InvestorProvider>

          {children}

        </InvestorProvider>

      </FundsProvider>

    </AuthProvider>
  );
}