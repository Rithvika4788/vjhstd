import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, Flag, CheckCircle2, XCircle, MinusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Test = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const subject = searchParams.get("subject");
  const chapter = searchParams.get("chapter");

  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isTestComplete, setIsTestComplete] = useState(false);

  // Mock questions
  const questions = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    question: `Question ${i + 1}: Sample ${subject} question about ${chapter}?`,
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: Math.floor(Math.random() * 4),
  }));

  useEffect(() => {
    if (timeLeft > 0 && !isTestComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, isTestComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentQuestion]: optionIndex.toString() });
  };

  const handleSubmit = () => {
    setIsTestComplete(true);
    toast({
      title: "Test Submitted! 🎉",
      description: "Analyzing your performance...",
    });
  };

  if (isTestComplete) {
    const attempted = Object.keys(answers).length;
    const unattempted = questions.length - attempted;
    const correct = questions.filter((q, i) => answers[i] === q.correct.toString()).length;
    const wrong = attempted - correct;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    // Mock comparative data
    const avgCorrect = Math.floor(questions.length * 0.7);
    const betterThanAvg = correct > avgCorrect;

    return (
      <div className="space-y-8 animate-slide-up">
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="text-3xl">Test Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Main Score */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10">
              <div className="text-6xl font-bold gradient-text mb-2">{accuracy}%</div>
              <div className="text-xl text-muted-foreground">Overall Accuracy</div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-secondary/20 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-2xl font-bold text-success">{correct}</span>
                </div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/20 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <XCircle className="w-5 h-5 text-destructive" />
                  <span className="text-2xl font-bold text-destructive">{wrong}</span>
                </div>
                <div className="text-sm text-muted-foreground">Wrong</div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/20 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <MinusCircle className="w-5 h-5 text-warning" />
                  <span className="text-2xl font-bold text-warning">{unattempted}</span>
                </div>
                <div className="text-sm text-muted-foreground">Unattempted</div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/20 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Flag className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold text-primary">{attempted}</span>
                </div>
                <div className="text-sm text-muted-foreground">Attempted</div>
              </div>
            </div>

            {/* Comparative Analysis */}
            <Card className="bg-secondary/20 border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Comparative Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Average Student Performance</span>
                      <span className="font-bold">{avgCorrect}/{questions.length}</span>
                    </div>
                    <Progress value={(avgCorrect / questions.length) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Your Performance</span>
                      <span className="font-bold">{correct}/{questions.length}</span>
                    </div>
                    <Progress value={(correct / questions.length) * 100} className="h-2" />
                  </div>
                  <div className={`p-4 rounded-xl ${betterThanAvg ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                    <p className="font-semibold">
                      {betterThanAvg
                        ? `🎉 Great job! You performed ${correct - avgCorrect} questions better than the average student.`
                        : `📚 ${avgCorrect - correct} questions were correctly answered by most students but you missed them. Review these topics!`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button onClick={() => navigate("/analytics")} className="flex-1">
                View Detailed Analytics
              </Button>
              <Button onClick={() => navigate("/practice")} variant="outline" className="flex-1">
                Take Another Test
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <Card className="glass-card border-border/50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold">{subject} - {chapter}</h1>
              <p className="text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/20">
                <Clock className="w-5 h-5 text-primary" />
                <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
              </div>
              <Button onClick={handleSubmit} variant="default">
                Submit Test
              </Button>
            </div>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="mt-4" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle className="text-xl">{questions[currentQuestion].question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {questions[currentQuestion].options.map((option, index) => (
            <Button
              key={index}
              variant={answers[currentQuestion] === index.toString() ? "default" : "outline"}
              className="w-full justify-start h-auto p-4 text-left"
              onClick={() => handleAnswer(index)}
            >
              <span className="font-semibold mr-3">{String.fromCharCode(65 + index)}.</span>
              {option}
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          disabled={currentQuestion === 0}
          onClick={() => setCurrentQuestion(currentQuestion - 1)}
        >
          Previous
        </Button>
        <Button
          disabled={currentQuestion === questions.length - 1}
          onClick={() => setCurrentQuestion(currentQuestion + 1)}
        >
          Next
        </Button>
      </div>

      {/* Question Grid */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Question Navigator</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
            {questions.map((_, index) => (
              <Button
                key={index}
                variant={currentQuestion === index ? "default" : answers[index] ? "secondary" : "outline"}
                className="h-10 w-10 p-0"
                onClick={() => setCurrentQuestion(index)}
              >
                {index + 1}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Test;
