import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Video, FileText, ArrowRight } from "lucide-react";

const Learning = () => {
  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h1 className="text-4xl font-bold mb-2">Learning & Remediation</h1>
        <p className="text-muted-foreground text-lg">
          Personalized learning paths based on your performance and cognitive patterns
        </p>
      </div>

      {/* Recommended Focus Areas */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Recommended Focus Areas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Low Efficiency */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-primary mb-1">Low Efficiency - Strategy Guidance Needed</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  <strong>Insight:</strong> You're solving these correctly but using trial-and-error methods. 
                  Focus on learning efficient problem-solving strategies.
                </p>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Physics: Kinematics</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Chemistry: Stoichiometry</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Low LTI */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/20">
                <FileText className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-accent mb-1">Low LTI - Application Practice Needed</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  <strong>Insight:</strong> You can recall facts but struggle with novel applications. 
                  Practice real-world problem scenarios.
                </p>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Math: Calculus Applications</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Biology: Genetics</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* High Anxiety Risk */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-warning/20">
                <Video className="w-5 h-5 text-warning" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-warning mb-1">High Anxiety Risk - Emotional Support Needed</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  <strong>Insight:</strong> Score drops significantly when stress is detected. 
                  Practice with stress management techniques.
                </p>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Mathematics: Complex Problems</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Timed Practice Mode</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resource Types */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card border-border/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white mx-auto mb-4">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Concept Guides</h3>
            <p className="text-muted-foreground mb-4">Detailed explanations and mind maps</p>
            <Button variant="outline" className="w-full">Browse Guides</Button>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white mx-auto mb-4">
              <Video className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Video Lessons</h3>
            <p className="text-muted-foreground mb-4">Quick 2-min explanation videos</p>
            <Button variant="outline" className="w-full">Watch Videos</Button>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white mx-auto mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Practice Sets</h3>
            <p className="text-muted-foreground mb-4">Targeted problem-solving practice</p>
            <Button variant="outline" className="w-full">Start Practice</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Learning;
