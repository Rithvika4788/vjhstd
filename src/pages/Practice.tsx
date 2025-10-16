import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, Zap, FlaskConical, Dna, Clock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Practice = () => {
  const navigate = useNavigate();
  const [examType, setExamType] = useState<"JEE" | "NEET">("JEE");

  useEffect(() => {
    const type = localStorage.getItem("examType") as "JEE" | "NEET" || "JEE";
    setExamType(type);
  }, []);

  const jeeSubjects = [
    {
      name: "Mathematics",
      icon: <Calculator className="w-12 h-12" />,
      chapters: ["Calculus", "Algebra", "Trigonometry", "Vectors", "3D Geometry"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Physics",
      icon: <Zap className="w-12 h-12" />,
      chapters: ["Mechanics", "Thermodynamics", "Electromagnetism", "Optics", "Modern Physics"],
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Chemistry",
      icon: <FlaskConical className="w-12 h-12" />,
      chapters: ["Organic", "Inorganic", "Physical Chemistry", "Chemical Bonding", "Equilibrium"],
      color: "from-green-500 to-emerald-500",
    },
  ];

  const neetSubjects = [
    {
      name: "Biology",
      icon: <Dna className="w-12 h-12" />,
      chapters: ["Genetics", "Ecology", "Human Physiology", "Plant Physiology", "Cell Biology"],
      color: "from-green-500 to-teal-500",
    },
    {
      name: "Physics",
      icon: <Zap className="w-12 h-12" />,
      chapters: ["Mechanics", "Thermodynamics", "Electromagnetism", "Optics", "Modern Physics"],
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Chemistry",
      icon: <FlaskConical className="w-12 h-12" />,
      chapters: ["Organic", "Inorganic", "Physical Chemistry", "Chemical Bonding", "Equilibrium"],
      color: "from-orange-500 to-red-500",
    },
  ];

  const subjects = examType === "JEE" ? jeeSubjects : neetSubjects;

  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h1 className="text-4xl font-bold mb-2">Practice & Test</h1>
        <p className="text-muted-foreground text-lg">
          Choose a subject and chapter to start your adaptive practice session
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {subjects.map((subject, index) => (
          <Card key={index} className="glass-card border-border/50">
            <CardHeader>
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center text-white mb-4`}>
                {subject.icon}
              </div>
              <CardTitle className="text-2xl">{subject.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {subject.chapters.map((chapter, chapterIndex) => (
                <Button
                  key={chapterIndex}
                  variant="outline"
                  className="w-full justify-between group hover:bg-primary/10 hover:border-primary"
                  onClick={() => navigate(`/test?subject=${subject.name}&chapter=${chapter}`)}
                >
                  <span>{chapter}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              ))}
              <div className="pt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>~30 mins per test</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Your Practice Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">127</div>
              <div className="text-sm text-muted-foreground">Questions Solved</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">82%</div>
              <div className="text-sm text-muted-foreground">Avg Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">24h</div>
              <div className="text-sm text-muted-foreground">Practice Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text">41</div>
              <div className="text-sm text-muted-foreground">Tests Taken</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Practice;
