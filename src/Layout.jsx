import React from "react";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/common/Footer";

export default function Layout({ children, currentPageName }) {
  const hideNavbarPages = [];
  const hideFooterPages = [];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {!hideNavbarPages.includes(currentPageName) && <Navbar />}
      <main className="flex-1">{children}</main>
      {!hideFooterPages.includes(currentPageName) && <Footer />}
    </div>
  );
}
