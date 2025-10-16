import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Zap, Target } from "lucide-react";

const Challenges = () => {
  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h1 className="text-4xl font-bold mb-2">Application Challenges</h1>
        <p className="text-muted-foreground text-lg">
          Test your learning transferability with cross-domain problems
        </p>
      </div>

      {/* LTI Explanation */}
      <Card className="glass-card border-border/50 border-l-4 border-l-primary">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold mb-3 gradient-text">
            What is Learning Transferability Index (LTI)?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            LTI measures your ability to apply learned concepts to novel situations and different domains. 
            High LTI indicates deep understanding beyond memorization. These challenges help build your 
            capacity to transfer knowledge across subjects and real-world applications.
          </p>
        </CardContent>
      </Card>

      {/* Active Challenges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            title: "Physics Application Challenge",
            description: "Apply kinematics concepts to solve real-world budget optimization",
            lti: "+15",
            difficulty: "Medium",
            participants: 234,
          },
          {
            title: "Chemistry Synthesis Challenge",
            description: "Design reaction pathways using organic chemistry principles",
            lti: "+20",
            difficulty: "Hard",
            participants: 156,
          },
          {
            title: "Math Problem Solving",
            description: "Use calculus to optimize engineering design problems",
            lti: "+18",
            difficulty: "Medium",
            participants: 312,
          },
        ].map((challenge, index) => (
          <Card key={index} className="glass-card border-border/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="mb-2">{challenge.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{challenge.description}</p>
                </div>
                <Trophy className="w-6 h-6 text-warning" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Zap className="w-4 h-4 text-primary" />
                  <span>LTI Boost: {challenge.lti}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Target className="w-4 h-4 text-accent" />
                  <span>{challenge.difficulty}</span>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                {challenge.participants} students participating
              </div>
              <Button className="w-full">Start Challenge</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Leaderboard */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Weekly Leaderboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { rank: 1, name: "Sarah Chen", lti: 94, badge: "🥇" },
              { rank: 2, name: "Rahul Sharma", lti: 89, badge: "🥈" },
              { rank: 3, name: "Emily Parker", lti: 86, badge: "🥉" },
              { rank: 4, name: "You (Alex)", lti: 72, badge: "" },
              { rank: 5, name: "Michael Wong", lti: 68, badge: "" },
            ].map((entry, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-xl ${
                  entry.name.includes("You") ? "bg-primary/10 border border-primary" : "bg-secondary/20"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold w-8">{entry.badge || entry.rank}</span>
                  <span className="font-semibold">{entry.name}</span>
                </div>
                <span className="font-bold gradient-text">LTI: {entry.lti}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Challenges;
