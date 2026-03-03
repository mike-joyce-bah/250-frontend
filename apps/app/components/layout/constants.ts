import {
  Activity,
  FileText,
  Home,
  Puzzle,
  Settings,
  Users,
} from "lucide-react";

export const sidebarItems = [
  { icon: Home, label: "Dashboard", to: "/" },
  { icon: Activity, label: "Analytics", to: "/analytics" },
  { icon: Users, label: "Users", to: "/users" },
  { icon: FileText, label: "Reports", to: "/reports" },
  { icon: Puzzle, label: "GW Puzzle", to: "/puzzle" },
  { icon: Settings, label: "Settings", to: "/settings" },
] as const;
