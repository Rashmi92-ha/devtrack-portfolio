import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function MainLayout() {
  return (
    <div className="flex min-h-screen bg-[#0B1020] text-slate-100">
      <Sidebar />

      <main className="w-full min-w-0 max-w-full flex-1 overflow-x-hidden px-4 pb-6 pt-20 md:p-8 lg:p-10">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
