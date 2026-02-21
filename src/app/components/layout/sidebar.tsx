import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  FileText,
  Users,
  UserCheck,
  Network,
  Workflow,
  CheckSquare,
  Calendar,
  Heart,
  Plane,
  DollarSign,
  BarChart3,
  FolderOpen,
  Settings,
  FileBarChart,
  ChevronDown,
} from "lucide-react";

interface SidebarItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

interface SidebarGroup {
  id: string;
  label: string;
  items: SidebarItem[];
}

const sidebarGroups: SidebarGroup[] = [
  {
    id: "overview",
    label: "Vue générale",
    items: [{ label: "Tableau de bord", icon: <LayoutDashboard className="w-5 h-5" />, path: "/" }],
  },
  {
    id: "workforce",
    label: "Effectifs",
    items: [
      { label: "Référentiel RH", icon: <FileText className="w-5 h-5" />, path: "/hr-reference" },
      { label: "Agents", icon: <Users className="w-5 h-5" />, path: "/agents" },
      { label: "Stagiaires", icon: <UserCheck className="w-5 h-5" />, path: "/interns" },
      { label: "Contrats", icon: <FileText className="w-5 h-5" />, path: "/contracts" },
      { label: "Organigramme", icon: <Network className="w-5 h-5" />, path: "/org-chart" },
    ],
  },
  {
    id: "operations",
    label: "Opérations",
    items: [
      { label: "Workflows", icon: <Workflow className="w-5 h-5" />, path: "/workflows" },
      { label: "Mes tâches", icon: <CheckSquare className="w-5 h-5" />, path: "/tasks" },
      { label: "Demandes de congé", icon: <Calendar className="w-5 h-5" />, path: "/leave-requests/1" },
      { label: "Congés maladie", icon: <Heart className="w-5 h-5" />, path: "/sick-leave" },
      { label: "Missions", icon: <Plane className="w-5 h-5" />, path: "/missions/1" },
    ],
  },
  {
    id: "finance-compliance",
    label: "Finance & Conformité",
    items: [
      { label: "Paie", icon: <DollarSign className="w-5 h-5" />, path: "/payroll" },
      { label: "Évaluations", icon: <BarChart3 className="w-5 h-5" />, path: "/reviews" },
      { label: "Documents", icon: <FolderOpen className="w-5 h-5" />, path: "/documents" },
      { label: "Rapports", icon: <FileBarChart className="w-5 h-5" />, path: "/reports" },
    ],
  },
  {
    id: "configuration",
    label: "Configuration",
    items: [{ label: "Paramètres RH", icon: <Settings className="w-5 h-5" />, path: "/settings" }],
  },
];

const isItemActive = (pathname: string, path: string) => {
  if (path === "/") {
    return pathname === "/";
  }

  if (path === "/agents") {
    return pathname === "/agents" || pathname.startsWith("/agents/");
  }

  if (path === "/leave-requests/1") {
    return pathname.startsWith("/leave-requests/");
  }

  if (path === "/missions/1") {
    return pathname.startsWith("/missions/");
  }

  return pathname === path;
};

export function Sidebar() {
  const location = useLocation();

  const activeGroupIds = useMemo(
    () =>
      sidebarGroups
        .filter((group) => group.items.some((item) => isItemActive(location.pathname, item.path)))
        .map((group) => group.id),
    [location.pathname]
  );

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    workforce: true,
    operations: true,
    "finance-compliance": true,
    configuration: true,
  });

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  return (
    <aside className="w-72 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="text-white text-sm font-bold">GRH</span>
          </div>
          <span className="text-sidebar-foreground font-semibold">Gestion RH</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-2">
        {sidebarGroups.map((group) => {
          const isOverview = group.id === "overview";
          const isGroupActive = activeGroupIds.includes(group.id);
          const isOpen = isOverview || openGroups[group.id] || isGroupActive;

          return (
            <div key={group.id}>
              {!isOverview && (
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className={`w-full flex items-center justify-between px-4 py-2 text-xs font-semibold uppercase tracking-wide ${
                    isGroupActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
              )}

              {isOpen && (
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const isActive = isItemActive(location.pathname, item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors ${
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-4 border-primary"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                        }`}
                      >
                        {item.icon}
                        <span className="text-sm">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
