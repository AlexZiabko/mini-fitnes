"use client";

import "../styles/globals.scss";
import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "../store";
import Navbar from "../components/Navbar";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <Navbar />
          <div className="layout">{children}</div>
        </Provider>
      </body>
    </html>
  );
}
