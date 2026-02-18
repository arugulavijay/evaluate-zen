import { useState } from "react";
import AppSidebar from "@/components/layout/AppSidebar";
import { ScoreBarChart, ClassBarChart, ScoreTrendChart } from "@/components/charts/ScoreCharts";
import { Users, BarChart3, Target, TrendingUp, Check, AlertCircle, Sliders, Save, Clock, Download, Edit3, Eye } from "lucide-react";

type Tab = "dashboard" | "rubrics" | "submissions" | "analytics";

const classSubmissions = [
  { name: "Alice M.", project: "ML Pipeline", score: 91, grade: "A", status: "reviewed", date: "2024-02-14" },
  { name: "Bob K.", project: "Graph Traversal", score: 77, grade: "B+", status: "pending", date: "2024-02-15" },
  { name: "Carol T.", project: "Sorting Algo", score: 63, grade: "C+", status: "reviewed", date: "2024-02-12" },
  { name: "David R.", project: "Binary Tree", score: 85, grade: "A-", status: "reviewed", date: "2024-02-13" },
  { name: "Eve S.", project: "Compression", score: 54, grade: "D+", status: "pending", date: "2024-02-15" },
  { name: "Frank L.", project: "Neural Net", score: 88, grade: "A-", status: "reviewed", date: "2024-02-11" },
];

const classAnalytics = [
  { name: "Code", avg: 72, top: 91 },
  { name: "Security", avg: 68, top: 88 },
  { name: "Report", avg: 76, top: 94 },
  { name: "Structure", avg: 70, top: 89 },
];

const trendData = [
  { name: "Proj 1", score: 68 },
  { name: "Proj 2", score: 71 },
  { name: "Proj 3", score: 74 },
  { name: "Proj 4", score: 76 },
];

const defaultRubric = {
  codeWeight: 40,
  reportWeight: 35,
  securityWeight: 15,
  presentationWeight: 10,
};

const InstructorDashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [rubric, setRubric] = useState(defaultRubric);
  const [savedRubric, setSavedRubric] = useState(false);
  const [overrideId, setOverrideId] = useState<string | null>(null);
  const [overrideScore, setOverrideScore] = useState("");

  const totalWeight = rubric.codeWeight + rubric.reportWeight + rubric.securityWeight + rubric.presentationWeight;
  const isValid = totalWeight === 100;

  const handleSaveRubric = () => {
    setSavedRubric(true);
    setTimeout(() => setSavedRubric(false), 2000);
  };

  const renderDashboard = () => (
    <div className="space-y-6 animate-fade-in-up">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Users, label: "Total Students", value: "24", color: "neon-cyan" },
          { icon: BarChart3, label: "Class Average", value: "73.2", color: "neon-purple" },
          { icon: Target, label: "Pending Reviews", value: "2", color: "neon-orange" },
          { icon: TrendingUp, label: "Improvement", value: "+8pts", color: "neon-green" },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="glass-card p-5">
            <div className={`w-9 h-9 rounded-lg bg-${color}/10 flex items-center justify-center mb-3`}>
              <Icon className={`w-4 h-4 text-${color}`} />
            </div>
            <div className="font-display font-bold text-2xl text-foreground">{value}</div>
            <div className="text-xs text-muted-foreground mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-neon-cyan" />
            Category Averages vs Top Scores
          </h3>
          <ClassBarChart data={classAnalytics} />
        </div>
        <div className="glass-card p-6">
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-neon-purple" />
            Class Score Trend
          </h3>
          <ScoreTrendChart data={trendData} />
        </div>
      </div>

      {/* Grade Distribution */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-foreground mb-4">Grade Distribution</h3>
        <div className="grid grid-cols-5 gap-3">
          {[
            { grade: "A", count: 2, color: "neon-green", pct: 33 },
            { grade: "B", count: 2, color: "neon-cyan", pct: 33 },
            { grade: "C", count: 1, color: "neon-orange", pct: 17 },
            { grade: "D", count: 1, color: "destructive", pct: 17 },
            { grade: "F", count: 0, color: "muted-foreground", pct: 0 },
          ].map(({ grade, count, color, pct }) => (
            <div key={grade} className="glass-card p-4 text-center">
              <div className={`font-display font-bold text-2xl text-${color} mb-1`}>{grade}</div>
              <div className="text-lg font-mono text-foreground">{count}</div>
              <div className="text-xs text-muted-foreground">{pct}%</div>
              <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                <div className={`h-full bg-${color} rounded-full`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRubrics = () => (
    <div className="max-w-2xl space-y-6 animate-fade-in-up">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-1">Rubric Builder</h2>
        <p className="text-muted-foreground text-sm">Configure scoring weights for automated evaluation</p>
      </div>

      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-neon-cyan" />
            <span className="font-display font-semibold text-foreground">Weight Configuration</span>
          </div>
          <div className={`flex items-center gap-1.5 text-sm font-mono font-medium ${isValid ? "text-neon-green" : "text-destructive"}`}>
            {isValid ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
            Total: {totalWeight}%
          </div>
        </div>

        {[
          { key: "codeWeight", label: "Code Quality", desc: "Static analysis, complexity, style", color: "neon-cyan" },
          { key: "reportWeight", label: "Report Quality", desc: "Clarity, technical depth, structure", color: "neon-purple" },
          { key: "securityWeight", label: "Security Score", desc: "Vulnerability detection, safe practices", color: "neon-orange" },
          { key: "presentationWeight", label: "Presentation", desc: "README, documentation quality", color: "neon-green" },
        ].map(({ key, label, desc, color }) => (
          <div key={key} className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-foreground">{label}</div>
                <div className="text-xs text-muted-foreground">{desc}</div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={rubric[key as keyof typeof rubric]}
                  onChange={(e) => setRubric(prev => ({ ...prev, [key]: Number(e.target.value) }))}
                  className="w-16 bg-muted border border-border rounded-lg px-2 py-1 text-sm text-center font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
                />
                <span className={`text-sm font-mono text-${color}`}>%</span>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={rubric[key as keyof typeof rubric]}
              onChange={(e) => setRubric(prev => ({ ...prev, [key]: Number(e.target.value) }))}
              className="w-full h-1.5 bg-muted rounded-full appearance-none cursor-pointer"
              style={{ accentColor: `hsl(var(--${color}))` }}
            />
          </div>
        ))}

        {!isValid && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/30 text-sm text-destructive">
            <AlertCircle className="w-4 h-4 shrink-0" />
            Weights must total exactly 100% (currently {totalWeight}%)
          </div>
        )}

        <button
          onClick={handleSaveRubric}
          disabled={!isValid}
          className={`w-full py-3 rounded-xl font-display font-semibold flex items-center justify-center gap-2 transition-all ${
            isValid ? "bg-neon-gradient text-background hover:opacity-90 cursor-pointer" : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}
        >
          {savedRubric ? <><Check className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Rubric</>}
        </button>
      </div>

      {/* Preview */}
      <div className="glass-card p-5 space-y-3">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Rubric Preview</p>
        {[
          { label: "Code Quality", weight: rubric.codeWeight, color: "neon-cyan" },
          { label: "Report Quality", weight: rubric.reportWeight, color: "neon-purple" },
          { label: "Security", weight: rubric.securityWeight, color: "neon-orange" },
          { label: "Presentation", weight: rubric.presentationWeight, color: "neon-green" },
        ].map(({ label, weight, color }) => (
          <div key={label} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">{label}</span>
              <span className={`font-mono text-${color}`}>{weight}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div className={`h-full bg-${color} rounded-full transition-all duration-300`} style={{ width: `${weight}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSubmissions = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">Class Submissions</h2>
          <p className="text-muted-foreground text-sm">{classSubmissions.length} submissions · {classSubmissions.filter(s => s.status === "pending").length} pending review</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-neon-cyan/30 text-neon-cyan rounded-lg text-sm hover:bg-neon-cyan/10 transition-colors">
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Student</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Project</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Date</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Score</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Status</th>
              <th className="text-left px-5 py-3.5 text-xs text-muted-foreground uppercase tracking-wider font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {classSubmissions.map((sub, i) => (
              <tr key={i} className="hover:bg-muted/30 transition-colors">
                <td className="px-5 py-4 font-medium text-foreground">{sub.name}</td>
                <td className="px-5 py-4 text-muted-foreground">{sub.project}</td>
                <td className="px-5 py-4 text-muted-foreground">{sub.date}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-neon-cyan">{sub.score}</span>
                    <span className="badge-cyan">{sub.grade}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className={sub.status === "reviewed" ? "badge-green" : "badge-orange"}>
                    {sub.status === "reviewed" ? "✓ Reviewed" : "⏳ Pending"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-1">
                    {overrideId === sub.name ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={overrideScore}
                          onChange={(e) => setOverrideScore(e.target.value)}
                          className="w-16 bg-muted border border-neon-purple/30 rounded px-2 py-1 text-xs font-mono text-foreground focus:outline-none"
                          placeholder="0-100"
                        />
                        <button onClick={() => setOverrideId(null)} className="p-1.5 rounded hover:bg-neon-green/20 text-neon-green transition-colors">
                          <Check className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          onClick={() => { setOverrideId(sub.name); setOverrideScore(String(sub.score)); }}
                          className="p-1.5 rounded hover:bg-neon-purple/20 text-muted-foreground hover:text-neon-purple transition-colors"
                          title="Override grade"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-neon-cyan/20 text-muted-foreground hover:text-neon-cyan transition-colors">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-muted text-muted-foreground transition-colors">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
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
      <AppSidebar role="instructor" activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as Tab)} />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                {activeTab === "dashboard" ? "Instructor Dashboard" : activeTab === "rubrics" ? "Rubric Builder" : activeTab === "submissions" ? "Class Submissions" : "Analytics"}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Welcome, <span className="text-neon-purple">{localStorage.getItem("userName")}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" /> {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
            </div>
          </div>

          {activeTab === "dashboard" && renderDashboard()}
          {activeTab === "rubrics" && renderRubrics()}
          {activeTab === "submissions" && renderSubmissions()}
          {activeTab === "analytics" && renderDashboard()}
        </div>
      </main>
    </div>
  );
};

export default InstructorDashboard;
