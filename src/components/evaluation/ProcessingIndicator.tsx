import { useEffect, useState } from "react";
import { CheckCircle, Loader2, Shield, FileText, Brain, BarChart3, Zap } from "lucide-react";

const steps = [
  { id: 1, icon: FileText, label: "Parsing files...", detail: "Extracting code and document content", duration: 1800 },
  { id: 2, icon: Zap, label: "Analyzing code...", detail: "Running static analysis & complexity check", duration: 2200 },
  { id: 3, icon: Shield, label: "Scanning security...", detail: "Detecting unsafe functions & vulnerabilities", duration: 1500 },
  { id: 4, icon: FileText, label: "Evaluating report...", detail: "NLP scoring: clarity, depth, structure", duration: 2000 },
  { id: 5, icon: BarChart3, label: "Calculating scores...", detail: "Applying rubric weights & grade formula", duration: 1200 },
  { id: 6, icon: Brain, label: "Generating AI feedback...", detail: "Building personalized recommendations", duration: 1800 },
];

interface ProcessingIndicatorProps {
  onComplete: () => void;
}

const ProcessingIndicator = ({ onComplete }: ProcessingIndicatorProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    let stepIndex = 0;
    let elapsed = 0;
    const totalTime = steps.reduce((s, st) => s + st.duration, 0);

    const runStep = () => {
      if (stepIndex >= steps.length) {
        setOverallProgress(100);
        setTimeout(onComplete, 500);
        return;
      }
      setCurrentStep(stepIndex);
      const step = steps[stepIndex];
      
      // Progress increment during this step
      const startProgress = (elapsed / totalTime) * 100;
      const endProgress = ((elapsed + step.duration) / totalTime) * 100;
      
      const progressInterval = setInterval(() => {
        setOverallProgress(prev => Math.min(prev + 0.5, endProgress));
      }, step.duration / ((endProgress - startProgress) / 0.5));

      setTimeout(() => {
        clearInterval(progressInterval);
        setCompletedSteps(prev => [...prev, stepIndex]);
        elapsed += step.duration;
        stepIndex++;
        runStep();
      }, step.duration);
    };

    runStep();
  }, [onComplete]);

  return (
    <div className="glass-card p-8 space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex w-16 h-16 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 items-center justify-center mb-4 animate-pulse-neon">
          <Brain className="w-8 h-8 text-neon-cyan" />
        </div>
        <h3 className="font-display text-xl font-semibold text-foreground">AI Evaluation in Progress</h3>
        <p className="text-sm text-muted-foreground mt-1">Please wait while we analyze your submission</p>
      </div>

      {/* Overall Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Overall Progress</span>
          <span className="text-neon-cyan font-mono font-medium">{Math.round(overallProgress)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${overallProgress}%`,
              background: "linear-gradient(90deg, hsl(188 100% 50%), hsl(270 75% 65%))",
              boxShadow: "0 0 10px hsl(188 100% 50% / 0.5)",
            }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isDone = completedSteps.includes(index);
          const isActive = currentStep === index && !isDone;
          const isPending = !isDone && !isActive;

          return (
            <div
              key={step.id}
              className={`flex items-center gap-4 p-3 rounded-lg transition-all duration-500 ${
                isActive ? "step-active" : isDone ? "step-done" : "step-pending opacity-50"
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                isDone ? "bg-neon-green/20" : isActive ? "bg-neon-cyan/20" : "bg-muted"
              }`}>
                {isDone ? (
                  <CheckCircle className="w-4 h-4 text-neon-green" />
                ) : isActive ? (
                  <Loader2 className="w-4 h-4 text-neon-cyan animate-spin" />
                ) : (
                  <Icon className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{step.label}</div>
                <div className="text-xs opacity-70">{step.detail}</div>
              </div>
              {isActive && (
                <div className="w-24 h-1 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-neon-cyan rounded-full animate-[progressBar_2s_ease-in-out_infinite]" />
                </div>
              )}
              {isDone && <span className="text-xs text-neon-green font-mono">✓ Done</span>}
            </div>
          );
        })}
      </div>

      {/* Scan line animation */}
      <div className="relative h-px bg-neon-cyan/10 overflow-hidden rounded">
        <div className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent animate-[shimmer_1.5s_linear_infinite]" />
      </div>
    </div>
  );
};

export default ProcessingIndicator;
