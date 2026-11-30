
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function MainLayout() {
  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#f8f9fb]">

      {/* SIDEBAR */}
      <Sidebar />

      {/* PAGE CONTENT */}
      <main className="flex-1 min-w-0 min-h-0 h-full overflow-hidden">
        <Outlet />
      </main>

    </div>
  );
}
