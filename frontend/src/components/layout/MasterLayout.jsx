import React from "react";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./footer";

export default function MasterLayout({ children }) {
  return (
    <div>
      <TopBar />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}