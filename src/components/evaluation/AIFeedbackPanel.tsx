import { CheckCircle, XCircle, Lightbulb, Zap, Shield, TrendingUp, AlertTriangle, Code } from "lucide-react";

interface Feedback {
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  optimizations: string[];
  codeIssues: { line: number; severity: "error" | "warning" | "info"; message: string }[];
  securityIssues: string[];
}

interface AIFeedbackPanelProps {
  feedback: Feedback;
  codeScore: number;
  reportScore: number;
  securityScore: number;
  overallScore: number;
  confidence: number;
}

const severityColor = {
  error: "text-destructive",
  warning: "text-neon-orange",
  info: "text-neon-cyan",
};

const severityBg = {
  error: "bg-destructive/10 border-destructive/30",
  warning: "bg-neon-orange/10 border-neon-orange/30",
  info: "bg-neon-cyan/10 border-neon-cyan/30",
};

const ScoreRing = ({ score, label, color }: { score: number; label: string; color: string }) => {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 88 88">
          <circle cx="44" cy="44" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
          <circle
            cx="44" cy="44" r={r}
            stroke={color} strokeWidth="6" fill="none"
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: "stroke-dasharray 1s ease-out" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono font-bold text-xl text-foreground">{score}</span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground font-medium">{label}</span>
    </div>
  );
};

const AIFeedbackPanel = ({ feedback, codeScore, reportScore, securityScore, overallScore, confidence }: AIFeedbackPanelProps) => {
  const grade = overallScore >= 90 ? "A+" : overallScore >= 80 ? "A" : overallScore >= 70 ? "B" : overallScore >= 60 ? "C" : "D";
  const gradeColor = overallScore >= 80 ? "hsl(145, 100%, 50%)" : overallScore >= 60 ? "hsl(188, 100%, 50%)" : "hsl(30, 100%, 55%)";

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Overall Score Hero */}
      <div className="glass-card p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Big Grade */}
          <div className="flex flex-col items-center justify-center w-32 h-32 rounded-2xl animated-border"
            style={{ background: `${gradeColor}10`, border: `1px solid ${gradeColor}30` }}>
            <span className="font-display font-bold text-5xl" style={{ color: gradeColor, textShadow: `0 0 20px ${gradeColor}80` }}>
              {grade}
            </span>
            <span className="text-sm text-muted-foreground mt-1">Grade</span>
          </div>
          
          {/* Score Rings */}
          <div className="flex gap-4 flex-wrap justify-center">
            <ScoreRing score={overallScore} label="Overall" color="hsl(188, 100%, 50%)" />
            <ScoreRing score={codeScore} label="Code" color="hsl(270, 75%, 65%)" />
            <ScoreRing score={reportScore} label="Report" color="hsl(145, 100%, 50%)" />
            <ScoreRing score={securityScore} label="Security" color="hsl(30, 100%, 55%)" />
          </div>

          {/* Confidence */}
          <div className="flex flex-col items-center gap-2">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">AI Confidence</div>
            <div className="w-full bg-muted rounded-full h-2 min-w-[100px]">
              <div className="h-2 rounded-full bg-neon-gradient" style={{ width: `${confidence}%` }} />
            </div>
            <span className="font-mono text-sm text-neon-cyan">{confidence}%</span>
          </div>
        </div>
      </div>

      {/* Feedback Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Strengths */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-neon-green/10 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-neon-green" />
            </div>
            <h4 className="font-display font-semibold text-foreground">Strengths</h4>
          </div>
          <ul className="space-y-2">
            {feedback.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-neon-green mt-0.5 shrink-0">✓</span> {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
              <XCircle className="w-4 h-4 text-destructive" />
            </div>
            <h4 className="font-display font-semibold text-foreground">Weaknesses</h4>
          </div>
          <ul className="space-y-2">
            {feedback.weaknesses.map((w, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-destructive mt-0.5 shrink-0">✗</span> {w}
              </li>
            ))}
          </ul>
        </div>

        {/* Improvements */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-neon-cyan/10 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-neon-cyan" />
            </div>
            <h4 className="font-display font-semibold text-foreground">Suggested Improvements</h4>
          </div>
          <ul className="space-y-2">
            {feedback.improvements.map((imp, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-neon-cyan mt-0.5 shrink-0">→</span> {imp}
              </li>
            ))}
          </ul>
        </div>

        {/* Optimizations */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-neon-purple/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-neon-purple" />
            </div>
            <h4 className="font-display font-semibold text-foreground">Optimizations</h4>
          </div>
          <ul className="space-y-2">
            {feedback.optimizations.map((opt, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-neon-purple mt-0.5 shrink-0">⚡</span> {opt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Code Issues */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-neon-cyan/10 flex items-center justify-center">
            <Code className="w-4 h-4 text-neon-cyan" />
          </div>
          <h4 className="font-display font-semibold text-foreground">Line-Based Code Feedback</h4>
        </div>
        <div className="space-y-2">
          {feedback.codeIssues.map((issue, i) => (
            <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border text-sm ${severityBg[issue.severity]}`}>
              <span className="font-mono text-xs bg-muted px-2 py-0.5 rounded shrink-0">L{issue.line}</span>
              <span className={`${severityColor[issue.severity]} shrink-0 font-medium capitalize`}>{issue.severity}</span>
              <span className="text-muted-foreground">{issue.message}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Security Issues */}
      {feedback.securityIssues.length > 0 && (
        <div className="glass-card p-5 border border-neon-orange/20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-neon-orange/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-neon-orange" />
            </div>
            <h4 className="font-display font-semibold text-foreground">Security Findings</h4>
          </div>
          <ul className="space-y-2">
            {feedback.securityIssues.map((issue, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <AlertTriangle className="w-3.5 h-3.5 text-neon-orange mt-0.5 shrink-0" /> {issue}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AIFeedbackPanel;
