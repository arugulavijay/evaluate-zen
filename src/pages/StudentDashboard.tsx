import { useState, useCallback } from "react";
import AppSidebar from "@/components/layout/AppSidebar";
import FileUploadZone from "@/components/evaluation/FileUploadZone";
import ProcessingIndicator from "@/components/evaluation/ProcessingIndicator";
import AIFeedbackPanel from "@/components/evaluation/AIFeedbackPanel";
import { ScoreRadarChart, ScoreBarChart, ScoreTrendChart } from "@/components/charts/ScoreCharts";
import { Clock, Trophy, TrendingUp, FileText, Download, RefreshCw, Send, ChevronRight, Calendar, Star } from "lucide-react";

type Tab = "dashboard" | "submit" | "history";
type SubmitState = "idle" | "uploading" | "processing" | "done";

const mockEvaluation = {
  codeScore: 78,
  reportScore: 82,
  securityScore: 71,
  overallScore: 77,
  confidence: 92,
  feedback: {
    strengths: [
      "Well-structured modular code with clear function separation",
      "Good use of comments and inline documentation",
      "Efficient data structure selection for primary operations",
      "Report demonstrates strong technical understanding",
    ],
    weaknesses: [
      "Nested loop on line 47 causes O(n²) complexity",
      "Missing input validation for edge cases",
      "Report conclusion section lacks quantitative analysis",
    ],
    improvements: [
      "Add unit tests to cover at least 80% of functions",
      "Implement try-catch blocks for file I/O operations",
      "Expand the results section with performance benchmarks",
      "Use docstrings for all public functions",
    ],
    optimizations: [
      "Replace nested loop with hashmap lookup (O(1))",
      "Cache repeated database queries to reduce latency",
      "Consider lazy loading for large dataset operations",
    ],
    codeIssues: [
      { line: 12, severity: "warning" as const, message: "Variable 'data' is defined but never used" },
      { line: 47, severity: "error" as const, message: "Nested loop detected — O(n²) complexity. Consider flattening." },
      { line: 63, severity: "warning" as const, message: "Magic number 42 — define as named constant" },
      { line: 89, severity: "info" as const, message: "Function could be split for better readability (>50 lines)" },
      { line: 102, severity: "error" as const, message: "No exception handling for file open operation" },
    ],
    securityIssues: [
      "Use of eval() on line 34 — can execute arbitrary code",
      "User input passed directly to system call without sanitization",
    ],
  },
};

const trendData = [
  { name: "P1", score: 58 },
  { name: "P2", score: 65 },
  { name: "P3", score: 71 },
  { name: "P4", score: 77 },
];

const submissions = [
  { id: "PRJ-001", name: "Sorting Algorithm Analysis", date: "2024-01-15", score: 58, grade: "C", status: "reviewed" },
  { id: "PRJ-002", name: "Binary Tree Implementation", date: "2024-01-28", score: 65, grade: "B-", status: "reviewed" },
  { id: "PRJ-003", name: "Graph Traversal System", date: "2024-02-10", score: 71, grade: "B", status: "reviewed" },
  { id: "PRJ-004", name: "ML Pipeline Project", date: "2024-02-15", score: 77, grade: "B+", status: "reviewed" },
];

const scoreData = {
  codeQuality: mockEvaluation.codeScore,
  security: mockEvaluation.securityScore,
  performance: 74,
  reportClarity: 85,
  technicalDepth: mockEvaluation.reportScore,
  structure: 79,
};

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [projectTitle, setProjectTitle] = useState("");

  const handleFilesReady = useCallback((files: any[]) => {
    setUploadedFiles(files);
  }, []);

  const handleSubmit = () => {
    if (uploadedFiles.length === 0) return;
    setSubmitState("processing");
  };

  const handleProcessingComplete = () => {
    setSubmitState("done");
    setActiveTab("history");
  };

  const renderDashboard = () => (
    <div className="space-y-6 animate-fade-in-up">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: FileText, label: "Total Submissions", value: "4", color: "neon-cyan", badge: "badge-cyan" },
          { icon: Trophy, label: "Best Score", value: "77", color: "neon-green", badge: "badge-green" },
          { icon: TrendingUp, label: "Score Trend", value: "+19pts", color: "neon-purple", badge: "badge-purple" },
          { icon: Star, label: "Class Rank", value: "#12", color: "neon-orange", badge: "badge-orange" },
        ].map(({ icon: Icon, label, value, color, badge }) => (
          <div key={label} className="glass-card p-5">
            <div className={`w-9 h-9 rounded-lg bg-${color}/10 flex items-center justify-center mb-3`}>
              <Icon className={`w-4 h-4 text-${color}`} />
            </div>
            <div className="font-display font-bold text-2xl text-foreground">{value}</div>
            <div className="text-xs text-muted-foreground mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Score Trend Chart */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-neon-cyan" />
          Score Progression
        </h3>
        <ScoreTrendChart data={trendData} />
      </div>

      {/* Recent Submission Preview */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-neon-green" />
          Latest Evaluation — ML Pipeline Project
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Score Breakdown</p>
            <ScoreRadarChart data={scoreData} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Category Scores</p>
            <ScoreBarChart data={scoreData} />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSubmit = () => (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in-up">
      {submitState === "processing" && (
        <ProcessingIndicator onComplete={handleProcessingComplete} />
      )}
      {submitState === "done" && (
        <div className="glass-card p-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8 text-neon-green" />
          </div>
          <h3 className="font-display text-xl font-semibold text-foreground">Evaluation Complete!</h3>
          <p className="text-muted-foreground">Your project scored <span className="text-neon-cyan font-mono font-bold">77/100</span></p>
          <button onClick={() => setActiveTab("history")} className="px-6 py-2 bg-neon-gradient text-background rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity">
            View Full Results <ChevronRight className="inline w-4 h-4" />
          </button>
        </div>
      )}
      {submitState === "idle" && (
        <>
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-1">Submit Project</h2>
            <p className="text-muted-foreground text-sm">Upload your code and report files for AI-powered evaluation</p>
          </div>
          <div className="glass-card p-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Project Title</label>
              <input
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="e.g. Machine Learning Pipeline"
                className="w-full bg-muted border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 focus:border-neon-cyan/50 transition-all"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Project Files</label>
              <FileUploadZone onFilesReady={handleFilesReady} />
            </div>
            <button
              onClick={handleSubmit}
              disabled={uploadedFiles.length === 0 || !projectTitle}
              className={`w-full py-3 rounded-xl font-display font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                uploadedFiles.length > 0 && projectTitle
                  ? "bg-neon-gradient text-background hover:opacity-90 hover:scale-[1.02] shadow-neon-cyan"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              <Send className="w-4 h-4" />
              Submit for AI Evaluation
            </button>
          </div>
        </>
      )}
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">My Submissions</h2>
          <p className="text-muted-foreground text-sm">Track all your project evaluations</p>
        </div>
        <button onClick={() => setActiveTab("submit")} className="flex items-center gap-2 px-4 py-2 bg-neon-gradient text-background rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
          <Send className="w-3.5 h-3.5" /> New Submission
        </button>
      </div>

      <div className="space-y-3">
        {submissions.map((sub) => (
          <div key={sub.id} className="glass-card p-5 flex items-center gap-4 hover:scale-[1.01] transition-transform cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-neon-gradient flex items-center justify-center shrink-0">
              <span className="font-display font-bold text-background text-sm">{sub.grade}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate">{sub.name}</h4>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" /> {sub.date}
                </span>
                <span className="badge-cyan">{sub.id}</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-display font-bold text-xl text-neon-cyan font-mono">{sub.score}</div>
              <div className="text-xs text-muted-foreground">/ 100</div>
            </div>
            <div className="w-24 hidden md:block">
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-neon-gradient rounded-full" style={{ width: `${sub.score}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-neon-cyan">
                <Download className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-neon-purple">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Latest Detailed Feedback */}
      <div>
        <h3 className="font-display font-semibold text-foreground mb-4">Latest Evaluation Detail — ML Pipeline</h3>
        <AIFeedbackPanel
          feedback={mockEvaluation.feedback}
          codeScore={mockEvaluation.codeScore}
          reportScore={mockEvaluation.reportScore}
          securityScore={mockEvaluation.securityScore}
          overallScore={mockEvaluation.overallScore}
          confidence={mockEvaluation.confidence}
        />
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      <AppSidebar role="student" activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as Tab)} />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                {activeTab === "dashboard" ? "Student Dashboard" : activeTab === "submit" ? "Submit Project" : "My Submissions"}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Welcome back, <span className="text-neon-cyan">{localStorage.getItem("userName")}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" /> {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
            </div>
          </div>

          {activeTab === "dashboard" && renderDashboard()}
          {activeTab === "submit" && renderSubmit()}
          {activeTab === "history" && renderHistory()}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
