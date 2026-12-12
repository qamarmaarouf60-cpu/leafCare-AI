
import { Outlet } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import BackToTop from "../components/common/BackToTop";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">

      <Navbar />

      <main className="min-w-0 flex-1">

        <Outlet />

      </main>

      <Footer />

      <BackToTop />

    </div>
  );
}
