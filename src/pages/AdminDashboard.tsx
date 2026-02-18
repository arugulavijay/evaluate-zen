import { useState } from "react";
import AppSidebar from "@/components/layout/AppSidebar";
import { ScoreTrendChart, ClassBarChart } from "@/components/charts/ScoreCharts";
import { Users, Server, Activity, AlertTriangle, CheckCircle, Cpu, Zap, Shield, Clock, TrendingUp, BarChart3 } from "lucide-react";

type Tab = "dashboard" | "users" | "analytics" | "settings";

const recentUsers = [
  { name: "Alice M.", role: "student", joined: "2024-02-01", submissions: 4, status: "active" },
  { name: "Dr. Sarah M.", role: "instructor", joined: "2024-01-15", submissions: 0, status: "active" },
  { name: "Bob K.", role: "student", joined: "2024-02-03", submissions: 3, status: "active" },
  { name: "Carol T.", role: "student", joined: "2024-02-05", submissions: 2, status: "inactive" },
  { name: "Prof. James L.", role: "instructor", joined: "2024-01-20", submissions: 0, status: "active" },
];

const systemMetrics = [
  { name: "Jan", score: 71 },
  { name: "Feb", score: 74 },
  { name: "Mar", score: 76 },
  { name: "Apr", score: 79 },
];

const deptAnalytics = [
  { name: "CS", avg: 78, top: 95 },
  { name: "ECE", avg: 72, top: 89 },
  { name: "ME", avg: 68, top: 84 },
  { name: "CE", avg: 74, top: 91 },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");

  const renderDashboard = () => (
    <div className="space-y-6 animate-fade-in-up">
      {/* System Health */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Users, label: "Total Users", value: "142", sub: "+12 this week", color: "neon-cyan" },
          { icon: Activity, label: "Evaluations Run", value: "1,847", sub: "All time", color: "neon-purple" },
          { icon: Zap, label: "Avg Processing", value: "11.2s", sub: "Per submission", color: "neon-green" },
          { icon: Server, label: "System Uptime", value: "99.8%", sub: "Last 30 days", color: "neon-orange" },
        ].map(({ icon: Icon, label, value, sub, color }) => (
          <div key={label} className="glass-card p-5">
            <div className={`w-9 h-9 rounded-lg bg-${color}/10 flex items-center justify-center mb-3`}>
              <Icon className={`w-4 h-4 text-${color}`} />
            </div>
            <div className="font-display font-bold text-2xl text-foreground">{value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
            <div className={`text-xs text-${color} mt-1`}>{sub}</div>
          </div>
        ))}
      </div>

      {/* System Status */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
          <Server className="w-4 h-4 text-neon-green" />
          System Health Status
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { label: "AI Evaluation Engine", status: "operational", latency: "120ms" },
            { label: "File Upload Service", status: "operational", latency: "45ms" },
            { label: "Database Cluster", status: "operational", latency: "8ms" },
            { label: "Security Scanner", status: "operational", latency: "200ms" },
            { label: "PDF Report Generator", status: "degraded", latency: "1.2s" },
            { label: "NLP Analysis Service", status: "operational", latency: "340ms" },
          ].map(({ label, status, latency }) => (
            <div key={label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border">
              {status === "operational" ? (
                <CheckCircle className="w-4 h-4 text-neon-green shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-neon-orange shrink-0" />
              )}
              <span className="flex-1 text-sm text-foreground">{label}</span>
              <span className={`text-xs font-mono ${status === "operational" ? "text-neon-green" : "text-neon-orange"}`}>
                {latency}
              </span>
              <span className={status === "operational" ? "badge-green" : "badge-orange"}>
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-neon-cyan" />
            Platform Score Trend
          </h3>
          <ScoreTrendChart data={systemMetrics} />
        </div>
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-neon-purple" />
            Dept. Performance
          </h3>
          <ClassBarChart data={deptAnalytics} />
        </div>
      </div>

      {/* Resource Utilization */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-neon-cyan" />
          Resource Utilization
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "CPU Usage", value: 34, color: "neon-cyan" },
            { label: "Memory Usage", value: 61, color: "neon-purple" },
            { label: "Storage Used", value: 48, color: "neon-green" },
          ].map(({ label, value, color }) => (
            <div key={label} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className={`font-mono font-medium text-${color}`}>{value}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 bg-${color}`}
                  style={{ width: `${value}%`, boxShadow: `0 0 8px hsl(var(--${color}) / 0.4)` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">User Management</h2>
          <p className="text-muted-foreground text-sm">Manage all platform users and their roles</p>
        </div>
      </div>

      {/* Role Distribution */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Students", count: 118, color: "neon-cyan" },
          { label: "Instructors", count: 22, color: "neon-purple" },
          { label: "Admins", count: 2, color: "neon-green" },
        ].map(({ label, count, color }) => (
          <div key={label} className="glass-card p-5 text-center">
            <div className={`font-display font-bold text-3xl text-${color} mb-1`}>{count}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Name</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Role</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Joined</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Submissions</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {recentUsers.map((user, i) => (
              <tr key={i} className="hover:bg-muted/30 transition-colors">
                <td className="px-5 py-4 font-medium text-foreground">{user.name}</td>
                <td className="px-5 py-4">
                  <span className={user.role === "student" ? "badge-cyan" : user.role === "instructor" ? "badge-purple" : "badge-green"}>
                    {user.role}
                  </span>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{user.joined}</td>
                <td className="px-5 py-4 font-mono text-foreground">{user.submissions}</td>
                <td className="px-5 py-4">
                  <span className={user.status === "active" ? "badge-green" : "badge-orange"}>{user.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      <AppSidebar role="admin" activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as Tab)} />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                {activeTab === "dashboard" ? "Admin Overview" : activeTab === "users" ? "User Management" : activeTab === "analytics" ? "System Analytics" : "Settings"}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                <span className="text-neon-green">{localStorage.getItem("userName")}</span> · Full Access
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" /> {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
            </div>
          </div>

          {(activeTab === "dashboard" || activeTab === "analytics") && renderDashboard()}
          {activeTab === "users" && renderUsers()}
          {activeTab === "settings" && (
            <div className="glass-card p-8 text-center text-muted-foreground">
              <Shield className="w-8 h-8 mx-auto mb-3 text-neon-green" />
              <p className="font-display font-semibold text-foreground mb-1">System Settings</p>
              <p className="text-sm">Configure platform parameters, AI model settings, and security policies</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};


export default AdminDashboard;
