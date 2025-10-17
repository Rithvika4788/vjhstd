import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Target, Zap, Award, BookOpen, FlaskConical, Calculator, Dna, Flame } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface SubjectData {
  name: string;
  icon: React.ReactNode;
  accuracy: number;
  testsCompleted: number;
  color: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [examType, setExamType] = useState<"JEE" | "NEET">("JEE");
  const [userName, setUserName] = useState("Student");

  useEffect(() => {
    const type = localStorage.getItem("examType") as "JEE" | "NEET" || "JEE";
    const name = localStorage.getItem("userName") || "Student";
    setExamType(type);
    setUserName(name);
  }, []);

  const jeeSubjects: SubjectData[] = [
    { name: "Mathematics", icon: <Calculator className="w-8 h-8" />, accuracy: 82, testsCompleted: 15, color: "from-blue-500 to-cyan-500" },
    { name: "Physics", icon: <Zap className="w-8 h-8" />, accuracy: 78, testsCompleted: 12, color: "from-purple-500 to-pink-500" },
    { name: "Chemistry", icon: <FlaskConical className="w-8 h-8" />, accuracy: 85, testsCompleted: 14, color: "from-green-500 to-emerald-500" },
  ];

  const neetSubjects: SubjectData[] = [
    { name: "Biology", icon: <Dna className="w-8 h-8" />, accuracy: 88, testsCompleted: 18, color: "from-green-500 to-teal-500" },
    { name: "Physics", icon: <Zap className="w-8 h-8" />, accuracy: 75, testsCompleted: 11, color: "from-purple-500 to-pink-500" },
    { name: "Chemistry", icon: <FlaskConical className="w-8 h-8" />, accuracy: 82, testsCompleted: 13, color: "from-orange-500 to-red-500" },
  ];

  const subjects = examType === "JEE" ? jeeSubjects : neetSubjects;

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Welcome Section */}
      <div className="glass-card rounded-2xl p-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome back, {userName}! 👋</h1>
            <p className="text-muted-foreground text-lg">
              Ready to continue your {examType} preparation journey?
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">1,500</div>
              <div className="text-sm text-muted-foreground">Total XP</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">Level 5</div>
              <div className="text-sm text-muted-foreground">Your Rank</div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-card border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Overall Proficiency</CardTitle>
              <Target className="w-5 h-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold gradient-text mb-2">82%</div>
            <Progress value={82} className="h-2" />
            <p className="text-sm text-muted-foreground mt-2">
              +5% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Average Efficiency</CardTitle>
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold gradient-text mb-2">75%</div>
            <Progress value={75} className="h-2" />
            <p className="text-sm text-muted-foreground mt-2">
              Strategy: Efficient
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Daily Streak</CardTitle>
              <Flame className="w-5 h-5 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold gradient-text mb-2">12 Days</div>
            <Progress value={80} className="h-2" />
            <p className="text-sm text-muted-foreground mt-2">
              Keep it up! 🔥
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Tests Completed</CardTitle>
              <Award className="w-5 h-5 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold gradient-text mb-2">41</div>
            <Progress value={65} className="h-2" />
            <p className="text-sm text-muted-foreground mt-2">
              Target: 60 this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Subject Cards */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Your Subjects</h2>
          <Button variant="outline" onClick={() => navigate("/practice")}>
            Start Practice
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subjects.map((subject, index) => (
            <Card
              key={index}
              className="glass-card border-border/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all duration-300 cursor-pointer"
              onClick={() => navigate("/practice")}
            >
              <CardContent className="p-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center text-white mb-4`}>
                  {subject.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">Accuracy</span>
                      <span className="text-sm font-bold">{subject.accuracy}%</span>
                    </div>
                    <Progress value={subject.accuracy} className="h-2" />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Tests Completed</span>
                    <span className="font-bold">{subject.testsCompleted}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <CardTitle>Recent Tests</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { subject: subjects[0].name, date: "2 hours ago", score: 86, strategy: "Efficient" },
              { subject: subjects[1].name, date: "Yesterday", score: 78, strategy: "Analytical" },
              { subject: subjects[2].name, date: "2 days ago", score: 92, strategy: "Efficient" },
            ].map((test, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors"
              >
                <div>
                  <div className="font-semibold">{test.subject}</div>
                  <div className="text-sm text-muted-foreground">{test.date}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg gradient-text">{test.score}%</div>
                  <div className="text-xs text-muted-foreground">Strategy: {test.strategy}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
