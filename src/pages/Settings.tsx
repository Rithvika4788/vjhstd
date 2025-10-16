import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const { toast } = useToast();
  const [examType, setExamType] = useState<"JEE" | "NEET">("JEE");

  useEffect(() => {
    const type = localStorage.getItem("examType") as "JEE" | "NEET" || "JEE";
    setExamType(type);
  }, []);

  const handleExamTypeChange = (type: "JEE" | "NEET") => {
    setExamType(type);
    localStorage.setItem("examType", type);
    toast({
      title: "Exam Type Updated",
      description: `Your subjects have been updated for ${type}`,
    });
  };

  return (
    <div className="space-y-8 animate-slide-up max-w-4xl">
      <div>
        <h1 className="text-4xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground text-lg">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" defaultValue="Alex Johnson" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="alex@example.com" />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Exam Preferences */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Exam Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Exam Type</Label>
            <div className="flex gap-4">
              <Button
                variant={examType === "JEE" ? "default" : "outline"}
                onClick={() => handleExamTypeChange("JEE")}
                className="flex-1"
              >
                JEE (Maths, Physics, Chemistry)
              </Button>
              <Button
                variant={examType === "NEET" ? "default" : "outline"}
                onClick={() => handleExamTypeChange("NEET")}
                className="flex-1"
              >
                NEET (Biology, Physics, Chemistry)
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">Test Reminders</div>
              <div className="text-sm text-muted-foreground">Get reminded about scheduled tests</div>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">Performance Updates</div>
              <div className="text-sm text-muted-foreground">Weekly performance summaries</div>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
