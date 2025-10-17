import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Brain, TrendingUp, Target, Sparkles } from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-primary/10 dark:from-secondary dark:via-background dark:to-primary/20">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col items-center justify-center text-center space-y-8 animate-slide-up">
          {/* Logo & Brand */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-card">
            <Brain className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold gradient-text">NeetJEEt</h1>
          </div>

          {/* Hero Title */}
          <div className="max-w-4xl space-y-4">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
              Adaptive Student Practice
              <span className="block gradient-text">& Analytics System</span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              AI-powered learning platform for JEE & NEET preparation with emotion-aware analytics and adaptive difficulty
            </p>
          </div>

          {/* CTA Button */}
          <Button
            size="lg"
            onClick={() => navigate("/auth")}
            className="bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] transition-all duration-300 text-lg px-12 py-6 h-auto font-semibold"
          >
            Get Started
            <Sparkles className="ml-2 w-5 h-5" />
          </Button>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-4xl">
            <div className="glass-card p-6 rounded-2xl">
              <TrendingUp className="w-10 h-10 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold gradient-text">15,000+</div>
              <div className="text-sm text-muted-foreground">Active Learners</div>
            </div>
            <div className="glass-card p-6 rounded-2xl">
              <Target className="w-10 h-10 text-accent mx-auto mb-3" />
              <div className="text-3xl font-bold gradient-text">98.5%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
            <div className="glass-card p-6 rounded-2xl">
              <Brain className="w-10 h-10 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold gradient-text">50K+</div>
              <div className="text-sm text-muted-foreground">Practice Questions</div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Adaptive Difficulty",
              description: "Dynamic complexity that adjusts to your performance in real-time",
              icon: "🎯",
            },
            {
              title: "Emotion Analytics",
              description: "Track cognitive load and stress patterns during practice",
              icon: "🧠",
            },
            {
              title: "Learning Transfer",
              description: "Measure concept application depth across domains",
              icon: "🔄",
            },
            {
              title: "Smart Insights",
              description: "AI-powered recommendations for efficient learning",
              icon: "💡",
            },
            {
              title: "Progress Tracking",
              description: "Detailed analytics on speed, accuracy, and strategy",
              icon: "📊",
            },
            {
              title: "Gamification",
              description: "XP, levels, badges, and competitive leaderboards",
              icon: "🏆",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landing;
