import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, GraduationCap, BookOpen, Shield, ChevronRight, Zap, BarChart3, FileCode } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

type Role = "student" | "instructor" | "admin";

const roles = [
  {
    id: "student" as Role,
    icon: GraduationCap,
    label: "Student",
    description: "Submit projects, view AI feedback & track your scores",
    color: "neon-cyan",
    gradient: "from-cyan-500/20 to-blue-500/10",
    border: "border-cyan-500/30",
    glow: "shadow-neon-cyan",
  },
  {
    id: "instructor" as Role,
    icon: BookOpen,
    label: "Instructor",
    description: "Build rubrics, override grades & analyze class performance",
    color: "neon-purple",
    gradient: "from-purple-500/20 to-violet-500/10",
    border: "border-purple-500/30",
    glow: "shadow-neon-purple",
  },
  {
    id: "admin" as Role,
    icon: Shield,
    label: "Admin",
    description: "Manage users, view platform analytics & system health",
    color: "neon-green",
    gradient: "from-green-500/20 to-emerald-500/10",
    border: "border-green-500/30",
    glow: "shadow-neon-green",
  },
];

const features = [
  { icon: FileCode, label: "Code Analysis", desc: "Static analysis + security scanning" },
  { icon: Brain, label: "AI Feedback", desc: "Instant strengths & improvements" },
  { icon: BarChart3, label: "Visual Analytics", desc: "Radar + bar chart breakdowns" },
  { icon: Zap, label: "Real-time Processing", desc: "Live progress with step indicators" },
];

const Index = () => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [hoveredRole, setHoveredRole] = useState<Role | null>(null);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (selectedRole) {
      localStorage.setItem("userRole", selectedRole);
      localStorage.setItem("userName", selectedRole === "student" ? "Alex Chen" : selectedRole === "instructor" ? "Dr. Sarah Mitchell" : "System Admin");
      navigate(`/${selectedRole}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Background */}
      <div className="absolute inset-0 overflow-hidden">
        <img src={heroBanner} alt="" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/95 to-background" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-neon-gradient flex items-center justify-center">
            <Brain className="w-5 h-5 text-background" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg leading-none gradient-text-cyan">EvalAI</h1>
            <p className="text-xs text-muted-foreground">Project Evaluation System</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge-green">v2.0</span>
          <span className="badge-cyan">AI-Powered</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Hero Text */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan text-sm font-medium mb-6">
            <Zap className="w-3.5 h-3.5" />
            Intelligent Automated Grading
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
            AI-Based Automated<br />
            <span className="gradient-text-cyan">Project Evaluation</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Submit your projects and receive instant AI-powered feedback with detailed code analysis,
            report scoring, and personalized improvement suggestions.
          </p>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {features.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="glass-card px-4 py-2.5 flex items-center gap-2.5 group cursor-default">
              <Icon className="w-4 h-4 text-neon-cyan shrink-0" />
              <div>
                <div className="text-sm font-medium text-foreground">{label}</div>
                <div className="text-xs text-muted-foreground">{desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Role Selection */}
        <div className="w-full max-w-3xl">
          <p className="text-center text-sm text-muted-foreground mb-4 uppercase tracking-widest font-medium">
            Select your role to continue
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {roles.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              const isHovered = hoveredRole === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  onMouseEnter={() => setHoveredRole(role.id)}
                  onMouseLeave={() => setHoveredRole(null)}
                  className={`glass-card p-6 text-left transition-all duration-300 cursor-pointer ${
                    isSelected ? `border ${role.border} ${role.glow} scale-105` : ""
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center mb-4 transition-transform duration-300 ${isHovered || isSelected ? "scale-110" : ""}`}>
                    <Icon className={`w-6 h-6 ${isSelected || isHovered ? `text-${role.color}` : "text-muted-foreground"}`}
                      style={{ color: isSelected || isHovered ? (role.id === "student" ? "hsl(188 100% 50%)" : role.id === "instructor" ? "hsl(270 75% 65%)" : "hsl(145 100% 50%)") : undefined }}
                    />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-1">{role.label}</h3>
                  <p className="text-sm text-muted-foreground">{role.description}</p>
                  {isSelected && (
                    <div className="mt-3 flex items-center gap-1 text-xs font-medium"
                      style={{ color: role.id === "student" ? "hsl(188 100% 50%)" : role.id === "instructor" ? "hsl(270 75% 65%)" : "hsl(145 100% 50%)" }}>
                      Selected <ChevronRight className="w-3 h-3" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleLogin}
              disabled={!selectedRole}
              className={`animated-border px-8 py-3.5 rounded-xl font-display font-semibold text-base transition-all duration-300 ${
                selectedRole
                  ? "bg-neon-gradient text-background hover:opacity-90 hover:scale-105 shadow-neon-cyan cursor-pointer"
                  : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
              }`}
            >
              {selectedRole ? `Enter as ${roles.find(r => r.id === selectedRole)?.label}` : "Select a role first"}
              {selectedRole && <ChevronRight className="inline w-4 h-4 ml-1" />}
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-xs text-muted-foreground">
        EvalAI © 2024 · AI-Powered Project Evaluation System · Built with precision
      </footer>
    </div>
  );
};

export default Index;
