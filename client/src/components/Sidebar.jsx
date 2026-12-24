import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Code,
  FolderKanban,
  User,
  GitBranch,
  Settings,
  LogOut,
  Code2,
  Menu,
  X,
  ShieldCheck,
  Users,
} from "lucide-react";

import useAuth from "../context/useAuth";
import Dialog from "../components/common/Dialog";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Coding Tracker", path: "/coding-tracker", icon: Code },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Portfolio", path: "/portfolio", icon: User },
  { name: "GitHub", path: "/github", icon: GitBranch },
];

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();

    setShowLogoutDialog(false);
    setMobileMenuOpen(false);

    navigate("/login", { replace: true });
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const renderNavigation = () => (
    <>
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <React.Fragment key={item.name}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg shadow-fuchsia-900/20"
                      : "text-slate-400 hover:bg-slate-800/70 hover:text-cyan-300"
                  }`
                }
              >
                <Icon size={20} className="shrink-0" />
                <span className="text-sm font-medium">{item.name}</span>
              </NavLink>
              {item.path === "/" && user?.role === "admin" && (
                <>
                  <NavLink
                    to="/admin"
                    end
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg shadow-fuchsia-900/20"
                          : "text-slate-400 hover:bg-slate-800/70 hover:text-cyan-300"
                      }`
                    }
                  >
                    <ShieldCheck size={20} />
                    <span className="text-sm font-medium">Admin Dashboard</span>
                  </NavLink>

                  <NavLink
                    to="/admin/users"
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg shadow-fuchsia-900/20"
                          : "text-slate-400 hover:bg-slate-800/70 hover:text-cyan-300"
                      }`
                    }
                  >
                    <Users size={20} />
                    <span className="text-sm font-medium">User Management</span>
                  </NavLink>
                </>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      <div className="mt-auto space-y-2 border-t border-slate-800 pt-6">
        <NavLink
          to="/settings"
          onClick={closeMobileMenu}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
              isActive
                ? "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-lg shadow-fuchsia-900/20"
                : "text-slate-400 hover:bg-slate-800/70 hover:text-cyan-300"
            }`
          }
        >
          <Settings size={20} />
          <span className="text-sm font-medium">Settings</span>
        </NavLink>

        <button
          type="button"
          onClick={() => setShowLogoutDialog(true)}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-400 transition-all duration-300 hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Header */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-800 bg-[#080D1D] px-5 md:hidden">
        <div className="flex items-center gap-2">
          <Code2 size={25} className="text-cyan-400" />
          <h1 className="text-xl font-bold text-white">
            Dev<span className="text-fuchsia-400">Track</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((previous) => !previous)}
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          className="rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-[#080D1D] p-5 text-white transition-transform duration-300 md:hidden
           ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-10 border-b border-slate-800 pb-7">
          <div className="flex items-center gap-2">
            <Code2 size={29} className="text-cyan-400" />
            <h1 className="text-2xl font-bold tracking-tight">
              Dev<span className="text-fuchsia-400">Track</span>
            </h1>
          </div>
          <p className="mt-2 pl-1 text-xs tracking-wide text-slate-400">
            DEVELOPER WORKSPACE
          </p>
        </div>

        {renderNavigation()}
      </aside>

      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-slate-800 bg-[#080D1D] p-5 text-white md:flex">
        <div className="mb-10 border-b border-slate-800 pb-7">
          <div className="flex items-center gap-2">
            <Code2 size={29} className="text-cyan-400" />
            <h1 className="text-2xl font-bold tracking-tight">
              Dev<span className="text-fuchsia-400">Track</span>
            </h1>
          </div>
          <p className="mt-2 pl-1 text-xs tracking-wide text-slate-400">
            DEVELOPER WORKSPACE
          </p>
        </div>

        {renderNavigation()}
      </aside>

      {/* Logout Confirmation Dialog */}
      <Dialog
        isOpen={showLogoutDialog}
        title="Confirm Logout"
        message="Are you sure you want to logout from your DevTrack account?"
        type="confirmation"
        confirmText="Yes, Logout"
        onClose={() => setShowLogoutDialog(false)}
        onConfirm={handleLogout}
      />
    </>
  );
}

export default Sidebar;
