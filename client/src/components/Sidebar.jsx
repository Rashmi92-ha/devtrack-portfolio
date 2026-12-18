import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Code,
  FolderKanban,
  User,
  GitBranch,
  Settings,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Coding Tracker", path: "/coding-tracker", icon: Code },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Portfolio", path: "/portfolio", icon: User },
  { name: "GitHub", path: "/github", icon: GitBranch },
];

function Sidebar() {
  return (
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

      {/* Settings */}
      <div className="mt-auto pt-6">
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
      </div>
    </aside>
  );
}

export default Sidebar;
