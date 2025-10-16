import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Target, Zap, Brain } from "lucide-react";
import { useEffect, useState } from "react";

const Analytics = () => {
  const [examType, setExamType] = useState<"JEE" | "NEET">("JEE");

  useEffect(() => {
    const type = localStorage.getItem("examType") as "JEE" | "NEET" || "JEE";
    setExamType(type);
  }, []);

  const jeeSubjects = ["Mathematics", "Physics", "Chemistry"];
  const neetSubjects = ["Biology", "Physics", "Chemistry"];
  const subjects = examType === "JEE" ? jeeSubjects : neetSubjects;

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
