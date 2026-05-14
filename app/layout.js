import "./globals.css";

import AppProvider
from "./providers/AppProvider";

import {
  Toaster,
} from "react-hot-toast";

export const metadata = {

  title: "FinTrack",

  description:
  "SIP Tracker & Portfolio Valuation System",
};

export default function RootLayout({
  children,
}) {

  return (

    <html lang="en">

      <body>

        <AppProvider>

          {children}

          <Toaster
            position="top-right"
          />

        </AppProvider>

      </body>

    </html>
  );
}