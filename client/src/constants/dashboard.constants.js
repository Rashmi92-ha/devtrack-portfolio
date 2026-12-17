import { Code, CheckCircle, FolderKanban, Flame } from "lucide-react";

export const DASHBOARD_STATS = [
  {
    title: "Problems Solved",
    key: "solved",
    icon: Code,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Easy Problems",
    key: "easy",
    icon: CheckCircle,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    title: "Projects",
    key: "projects",
    icon: FolderKanban,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    title: "Current Streak",
    key: "streak",
    icon: Flame,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
];
