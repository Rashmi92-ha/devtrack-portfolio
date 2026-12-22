import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Code,
  FolderKanban,
  User,
  GitBranch,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Dialog from "../components/common/Dialog";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Coding Tracker", path: "/coding-tracker", icon: Code },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Portfolio", path: "/portfolio", icon: User },
  { name: "GitHub", path: "/github", icon: GitBranch },
];

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogout = () => {
    logout();
    setShowLogoutDialog(false);
    navigate("/login", { replace: true });
  };

  return (
    <>
      <aside className="w-64 shrink-0 h-screen sticky top-0 bg-slate-900 text-white p-5 flex flex-col">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-blue-400">DevTrack</h1>
          <p className="text-sm text-slate-400 mt-2">Developer Workspace</p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800"
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Settings and Logout */}
        <div className="mt-auto pt-6 space-y-2">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`
            }
          >
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>

          <button
            onClick={() => setShowLogoutDialog(true)}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-slate-800 transition"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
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
