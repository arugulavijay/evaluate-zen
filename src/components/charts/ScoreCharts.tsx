import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, LineChart, Line, Legend
} from "recharts";

interface ScoreData {
  codeQuality: number;
  security: number;
  performance: number;
  reportClarity: number;
  technicalDepth: number;
  structure: number;
}

const NEON_CYAN = "hsl(188, 100%, 50%)";
const NEON_PURPLE = "hsl(270, 75%, 65%)";
const NEON_GREEN = "hsl(145, 100%, 50%)";
const NEON_ORANGE = "hsl(30, 100%, 55%)";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-3 py-2 text-sm">
        <p className="text-muted-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="font-mono font-medium">
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const ScoreRadarChart = ({ data }: { data: ScoreData }) => {
  const radarData = [
    { subject: "Code Quality", value: data.codeQuality, fullMark: 100 },
    { subject: "Security", value: data.security, fullMark: 100 },
    { subject: "Performance", value: data.performance, fullMark: 100 },
    { subject: "Report Clarity", value: data.reportClarity, fullMark: 100 },
    { subject: "Tech Depth", value: data.technicalDepth, fullMark: 100 },
    { subject: "Structure", value: data.structure, fullMark: 100 },
  ];

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={radarData}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 11, fontFamily: "Inter" }}
        />
        <Radar
          name="Score"
          dataKey="value"
          stroke={NEON_CYAN}
          fill={NEON_CYAN}
          fillOpacity={0.15}
          strokeWidth={2}
          dot={{ fill: NEON_CYAN, r: 3 }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export const ScoreBarChart = ({ data }: { data: ScoreData }) => {
  const barData = [
    { name: "Code", value: data.codeQuality, color: NEON_CYAN },
    { name: "Security", value: data.security, color: NEON_GREEN },
    { name: "Performance", value: data.performance, color: NEON_PURPLE },
    { name: "Report", value: data.reportClarity, color: NEON_ORANGE },
    { name: "Tech Depth", value: data.technicalDepth, color: NEON_CYAN },
    { name: "Structure", value: data.structure, color: NEON_GREEN },
  ];

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={barData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="name" tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10, fontFamily: "Inter" }} />
        <YAxis domain={[0, 100]} tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10, fontFamily: "JetBrains Mono" }} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
          {barData.map((entry, index) => (
            <Cell key={index} fill={entry.color} opacity={0.85} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export const ScoreTrendChart = ({ data }: { data: { name: string; score: number }[] }) => {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="name" tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10 }} />
        <YAxis domain={[0, 100]} tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10, fontFamily: "JetBrains Mono" }} />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="score"
          stroke={NEON_CYAN}
          strokeWidth={2.5}
          dot={{ fill: NEON_CYAN, r: 4, strokeWidth: 0 }}
          activeDot={{ r: 6, fill: NEON_CYAN, stroke: "rgba(0,212,255,0.3)", strokeWidth: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const ClassBarChart = ({ data }: { data: { name: string; avg: number; top: number }[] }) => {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="name" tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10 }} />
        <YAxis domain={[0, 100]} tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10 }} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: 11, color: "hsl(215, 20%, 55%)" }} />
        <Bar dataKey="avg" name="Class Avg" fill={NEON_CYAN} opacity={0.75} radius={[4, 4, 0, 0]} />
        <Bar dataKey="top" name="Top Score" fill={NEON_GREEN} opacity={0.75} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};
