import { useNavigate } from "react-router-dom";
import { Brain, GraduationCap, BookOpen, Shield, LogOut, Upload, LayoutDashboard, History, Settings, Users, BarChart3, FileText, Sliders } from "lucide-react";

interface SidebarProps {
  role: "student" | "instructor" | "admin";
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = {
  student: [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "submit", icon: Upload, label: "Submit Project" },
    { id: "history", icon: History, label: "My Submissions" },
  ],
  instructor: [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "rubrics", icon: Sliders, label: "Rubric Builder" },
    { id: "submissions", icon: FileText, label: "Class Submissions" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
  ],
  admin: [
    { id: "dashboard", icon: LayoutDashboard, label: "Platform Overview" },
    { id: "users", icon: Users, label: "User Management" },
    { id: "analytics", icon: BarChart3, label: "System Analytics" },
    { id: "settings", icon: Settings, label: "Settings" },
  ],
};

const roleConfig = {
  student: { icon: GraduationCap, label: "Student", color: "text-neon-cyan", badge: "badge-cyan" },
  instructor: { icon: BookOpen, label: "Instructor", color: "text-neon-purple", badge: "badge-purple" },
  admin: { icon: Shield, label: "Admin", color: "text-neon-green", badge: "badge-green" },
};

const AppSidebar = ({ role, activeTab, onTabChange }: SidebarProps) => {
  const navigate = useNavigate();
  const config = roleConfig[role];
  const RoleIcon = config.icon;
  const userName = localStorage.getItem("userName") || "User";

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <aside className="w-64 h-screen flex flex-col border-r border-border sticky top-0" style={{ background: "hsl(var(--sidebar-background))" }}>
      {/* Brand */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-neon-gradient flex items-center justify-center shrink-0">
            <Brain className="w-5 h-5 text-background" />
          </div>
          <div>
            <h2 className="font-display font-bold text-sm gradient-text-cyan">EvalAI</h2>
            <p className="text-xs text-muted-foreground">v2.0 · AI Evaluation</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-border">
        <div className="glass-card p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-neon-gradient flex items-center justify-center shrink-0">
            <RoleIcon className="w-4 h-4 text-background" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{userName}</p>
            <span className={config.badge}>{config.label}</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        <p className="text-xs text-muted-foreground uppercase tracking-widest px-3 py-2 font-medium">Menu</p>
        {navItems[role].map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`nav-item w-full ${activeTab === id ? "active" : ""}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-border">
        <button
          onClick={handleLogout}
          className="nav-item w-full text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;
