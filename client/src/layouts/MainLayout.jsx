import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function MainLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 min-w-0 p-6 md:p-8 lg:p-10">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
