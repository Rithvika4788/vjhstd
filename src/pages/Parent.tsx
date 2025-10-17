import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, TrendingUp, Clock, BookOpen, Target, ArrowUp } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";

const Parent = () => {
  const [userName, setUserName] = useState("Student");

  useEffect(() => {
    const name = localStorage.getItem("userName") || "Student";
    setUserName(name);
  }, []);
  const stressData = [
    { week: "Week 1", stress: 8, optimal: 35, confused: 5 },
    { week: "Week 2", stress: 12, optimal: 32, confused: 8 },
    { week: "Week 3", stress: 15, optimal: 28, confused: 10 },
    { week: "Week 4", stress: 18, optimal: 30, confused: 12 },
  ];

  const subjectPerformance = [
    { subject: "Math", score: 85 },
    { subject: "Physics", score: 72 },
    { subject: "Chemistry", score: 88 },
    { subject: "Biology", score: 76 },
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h1 className="text-4xl font-bold mb-2">Parent Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Monitor {userName}'s well-being, performance, and learning insights
        </p>
      </div>

      {/* Well-being Alert */}
      <Card className="glass-card border-border/50 border-l-4 border-l-warning">
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-warning/20">
              <AlertTriangle className="w-6 h-6 text-warning" />
            </div>
            <div className="flex-1">
              <CardTitle className="mb-2">Well-being Insight</CardTitle>
              <p className="text-muted-foreground">
                {userName} spent <span className="font-bold text-warning">15% of test time</span> in high-stress/confusion state this week. 
                This is slightly above the healthy threshold of 10%.
              </p>
              <Button variant="outline" className="mt-4">
                View Recommendations
              </Button>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-warning flex items-center gap-1">
                +5% <ArrowUp className="w-5 h-5" />
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Target className="w-8 h-8 text-primary" />
              <div className="text-sm text-success flex items-center gap-1">
                +2% <ArrowUp className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold gradient-text">82%</div>
            <div className="text-sm text-muted-foreground">Overall Performance</div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-accent" />
              <div className="text-sm text-success flex items-center gap-1">
                +2h <ArrowUp className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold gradient-text">24h</div>
            <div className="text-sm text-muted-foreground">Study Hours (Week)</div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <BookOpen className="w-8 h-8 text-success" />
              <div className="text-sm text-success flex items-center gap-1">
                +3 <ArrowUp className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold gradient-text">18</div>
            <div className="text-sm text-muted-foreground">Tests Completed</div>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-warning" />
              <div className="text-sm text-success flex items-center gap-1">
                +4% <ArrowUp className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-bold gradient-text">78%</div>
            <div className="text-sm text-muted-foreground">Focus Score</div>
          </CardContent>
        </Card>
      </div>

      {/* Stress vs Optimal Learning Time */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Stress vs Optimal Learning Time</CardTitle>
          <p className="text-sm text-muted-foreground">
            Minutes spent per week in different cognitive states
          </p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stressData}>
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
              <Bar dataKey="stress" fill="hsl(var(--destructive))" name="High Stress" />
              <Bar dataKey="optimal" fill="hsl(var(--success))" name="Optimal State" />
              <Bar dataKey="confused" fill="hsl(var(--warning))" name="Confused" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Subject Performance */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Subject Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {subjectPerformance.map((subject, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{subject.subject}</span>
                  <span className="text-lg font-bold gradient-text">{subject.score}%</span>
                </div>
                <div className="h-3 rounded-full bg-secondary/30 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                    style={{ width: `${subject.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Remediation Insights */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>AI Remediation Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-primary mb-2">Strategy Guidance Recommended</h4>
                <p className="text-sm text-muted-foreground">
                  {userName} is solving problems correctly in Physics but using inefficient trial-and-error methods. 
                  Focus on teaching problem-solving strategies rather than more practice problems.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/20">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-accent mb-2">Application Practice Needed</h4>
                <p className="text-sm text-muted-foreground">
                  Chemistry concepts are well-understood but LTI score shows difficulty applying knowledge to novel scenarios. 
                  Recommend real-world application challenges.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-warning/10 border border-warning/20">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-warning/20">
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-warning mb-2">Emotional Support Suggested</h4>
                <p className="text-sm text-muted-foreground">
                  Mathematics performance drops 15% when stress is detected during tests. 
                  Consider stress management techniques and timed practice in low-pressure environments.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommended Actions */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Recommended Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              "Schedule a conversation about test anxiety management techniques",
              "Encourage breaks during study sessions to maintain optimal cognitive load",
              "Focus on conceptual understanding in Physics rather than repetitive practice",
              "Introduce real-world problem scenarios to improve application skills",
            ].map((action, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary">{index + 1}</span>
                </div>
                <p className="text-sm flex-1 pt-1">{action}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Parent;
