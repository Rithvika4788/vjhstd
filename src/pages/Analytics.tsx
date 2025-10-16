import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Target, Zap, Brain } from "lucide-react";
import { useEffect, useState } from "react";
import { LineChart, Line, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const Analytics = () => {
  const [examType, setExamType] = useState<"JEE" | "NEET">("JEE");

  useEffect(() => {
    const type = localStorage.getItem("examType") as "JEE" | "NEET" || "JEE";
    setExamType(type);
  }, []);

  const jeeSubjects = ["Mathematics", "Physics", "Chemistry"];
  const neetSubjects = ["Biology", "Physics", "Chemistry"];
  const subjects = examType === "JEE" ? jeeSubjects : neetSubjects;

  // Emotional profile data (time series)
  const emotionalData = [
    { time: "0-10min", focus: 85, stress: 20, confusion: 15 },
    { time: "10-20min", focus: 78, stress: 35, confusion: 25 },
    { time: "20-30min", focus: 70, stress: 45, confusion: 35 },
    { time: "30-40min", focus: 75, stress: 40, confusion: 30 },
    { time: "40-50min", focus: 80, stress: 30, confusion: 20 },
    { time: "50-60min", focus: 82, stress: 25, confusion: 18 },
  ];

  // Strategy distribution data
  const strategyData = [
    { name: "Efficient", value: 65, color: "hsl(var(--success))" },
    { name: "Trial & Error", value: 25, color: "hsl(var(--warning))" },
    { name: "Guessing", value: 10, color: "hsl(var(--destructive))" },
  ];

  // Weekly progress data
  const weeklyData = [
    { week: "Week 1", score: 68 },
    { week: "Week 2", score: 72 },
    { week: "Week 3", score: 78 },
    { week: "Week 4", score: 82 },
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h1 className="text-4xl font-bold mb-2">Analytics & Insights</h1>
        <p className="text-muted-foreground text-lg">
          Deep dive into your performance metrics and learning patterns
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: "Overall Proficiency", value: "82%", icon: Target, color: "text-primary" },
          { title: "Efficiency Score", value: "75%", icon: Zap, color: "text-accent" },
          { title: "Learning Transfer", value: "72%", icon: Brain, color: "text-success" },
          { title: "Avg Improvement", value: "+12%", icon: TrendingUp, color: "text-warning" },
        ].map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} className="glass-card border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-8 h-8 ${card.color}`} />
                </div>
                <div className="text-3xl font-bold gradient-text mb-1">{card.value}</div>
                <div className="text-sm text-muted-foreground">{card.title}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Subject-wise Performance */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Subject-wise Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {subjects.map((subject, index) => {
              const accuracy = [82, 78, 85][index];
              const efficiency = [75, 72, 80][index];
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{subject}</span>
                    <span className="text-sm text-muted-foreground">
                      Accuracy: {accuracy}% | Efficiency: {efficiency}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-secondary/30 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${accuracy}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Strategy Analysis */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Strategy Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {[
              { strategy: "Efficient", percentage: 65, color: "from-success to-success/60" },
              { strategy: "Trial & Error", percentage: 25, color: "from-warning to-warning/60" },
              { strategy: "Guessing", percentage: 10, color: "from-destructive to-destructive/60" },
            ].map((item, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-secondary/20">
                <div className={`text-4xl font-bold bg-gradient-to-br ${item.color} bg-clip-text text-transparent mb-2`}>
                  {item.percentage}%
                </div>
                <div className="text-sm text-muted-foreground">{item.strategy}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emotional Profile (Time Series) */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Emotional Profile During Last Test</CardTitle>
          <p className="text-sm text-muted-foreground">Track cognitive states throughout the test duration</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={emotionalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem"
                }} 
              />
              <Legend />
              <Line type="monotone" dataKey="focus" stroke="hsl(var(--success))" strokeWidth={2} name="Focus" />
              <Line type="monotone" dataKey="stress" stroke="hsl(var(--destructive))" strokeWidth={2} name="Stress" />
              <Line type="monotone" dataKey="confusion" stroke="hsl(var(--warning))" strokeWidth={2} name="Confusion" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Strategy Distribution Pie Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle>Strategy Distribution</CardTitle>
            <p className="text-sm text-muted-foreground">Overall problem-solving approach</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={strategyData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {strategyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle>Weekly Progress Trend</CardTitle>
            <p className="text-sm text-muted-foreground">Performance improvement over time</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem"
                  }} 
                />
                <Bar dataKey="score" fill="hsl(var(--primary))" name="Score %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Tests */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Recent Test History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subjects.flatMap((subject, subjectIndex) => 
              [0, 1].map((testIndex) => {
                const score = [86, 78, 92, 84, 79, 88][subjectIndex * 2 + testIndex];
                const date = testIndex === 0 ? "2 hours ago" : "Yesterday";
                return (
                  <div
                    key={`${subjectIndex}-${testIndex}`}
                    className="flex items-center justify-between p-4 rounded-xl bg-secondary/20"
                  >
                    <div>
                      <div className="font-semibold">{subject}</div>
                      <div className="text-sm text-muted-foreground">{date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg gradient-text">{score}%</div>
                      <div className="text-xs text-muted-foreground">Strategy: Efficient</div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
