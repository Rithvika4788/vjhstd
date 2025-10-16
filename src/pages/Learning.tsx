import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Video, FileText, ArrowRight } from "lucide-react";

const Learning = () => {
  return (
    <div className="space-y-8 animate-slide-up">
      <div>
        <h1 className="text-4xl font-bold mb-2">Learning Resources</h1>
        <p className="text-muted-foreground text-lg">
          Personalized content based on your performance and learning gaps
        </p>
      </div>

      {/* Recommended Topics */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Recommended for You</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { topic: "Calculus - Integration Techniques", reason: "Low Efficiency", priority: "High" },
            { topic: "Electromagnetism - Maxwell's Equations", reason: "High Anxiety Risk", priority: "Medium" },
            { topic: "Organic Chemistry - Reaction Mechanisms", reason: "Low LTI", priority: "High" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors"
            >
              <div className="flex-1">
                <div className="font-semibold mb-1">{item.topic}</div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>Reason: {item.reason}</span>
                  <span className={`px-2 py-1 rounded ${item.priority === "High" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"}`}>
                    {item.priority} Priority
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          ))}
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
