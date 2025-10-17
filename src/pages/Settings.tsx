import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const Settings = () => {
  const { toast } = useToast();
  const [examType, setExamType] = useState<"JEE" | "NEET">("JEE");
  const [userName, setUserName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [webcamTracking, setWebcamTracking] = useState(true);
  const [keystrokeTracking, setKeystrokeTracking] = useState(true);

  useEffect(() => {
    const type = localStorage.getItem("examType") as "JEE" | "NEET" || "JEE";
    const name = localStorage.getItem("userName") || "Student";
    setExamType(type);
    setUserName(name);
  }, []);

  const handleSaveProfile = () => {
    localStorage.setItem("userName", userName);
    toast({
      title: "Profile Updated",
      description: "Your changes have been saved successfully",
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
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="studentId">Student ID</Label>
              <Input id="studentId" defaultValue="24071A05T3" disabled className="bg-muted" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="alex@example.com" disabled className="bg-muted" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input 
              id="name" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Exam Type</Label>
            <div className="flex gap-4">
              <Button
                type="button"
                variant={examType === "JEE" ? "default" : "outline"}
                disabled
                className="flex-1"
              >
                JEE
              </Button>
              <Button
                type="button"
                variant={examType === "NEET" ? "default" : "outline"}
                disabled
                className="flex-1"
              >
                NEET
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">Contact admin to change exam type</p>
          </div>

          <Separator />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <Label className="text-sm text-muted-foreground">Level</Label>
              <div className="text-2xl font-bold">5</div>
            </div>
            <div className="space-y-1">
              <Label className="text-sm text-muted-foreground">XP</Label>
              <div className="text-2xl font-bold">1500</div>
            </div>
            <div className="space-y-1">
              <Label className="text-sm text-muted-foreground">Global Rank</Label>
              <div className="text-2xl font-bold">#142</div>
            </div>
            <div className="space-y-1">
              <Label className="text-sm text-muted-foreground">Streak</Label>
              <div className="text-2xl font-bold">7 days</div>
            </div>
          </div>

          <Button onClick={handleSaveProfile} className="w-full">Save Profile</Button>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="dark-mode">Use dark theme across the platform</Label>
            </div>
            <Switch
              id="dark-mode"
              checked={darkMode}
              onCheckedChange={setDarkMode}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Receive updates about tests, challenges, and achievements
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="notifications">Enable notifications</Label>
            </div>
            <Switch
              id="notifications"
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>
        </CardContent>
      </Card>

      {/* Data Privacy */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Data Privacy & Tracking</CardTitle>
          <CardDescription>
            Control what data is collected for AI-powered analytics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <Label htmlFor="webcam-tracking">Webcam Emotion Tracking</Label>
                  <Badge variant="secondary" className="text-xs">Emotion Analysis</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Tracks facial expressions to analyze emotional states during tests. Used for Focus Pulse and Emotion Timeline features.
                </p>
              </div>
              <Switch
                id="webcam-tracking"
                checked={webcamTracking}
                onCheckedChange={setWebcamTracking}
              />
            </div>

            <Separator />

            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <Label htmlFor="keystroke-tracking">Keystroke & Mouse Tracking</Label>
                  <Badge variant="secondary" className="text-xs">Strategy Analysis</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Monitors typing patterns and mouse movements to classify problem-solving strategies (Efficient/Trial-Error/Guessing).
                </p>
              </div>
              <Switch
                id="keystroke-tracking"
                checked={keystrokeTracking}
                onCheckedChange={setKeystrokeTracking}
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Data Usage Policy</h4>
            <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
              <li>All collected data is encrypted and stored securely</li>
              <li>Data is used only for personalized learning analytics</li>
              <li>No personally identifiable information (PII) is shared with third parties</li>
              <li>You can request data deletion at any time</li>
            </ul>
          </div>

          <div className="p-4 bg-warning/10 border border-warning/30 rounded-lg">
            <p className="text-sm text-warning-foreground">
              <strong>⚠️ Important:</strong> NeetJEEt is not designed for collecting PII or securing highly sensitive data. 
              This is a demonstration platform. For production use, implement proper security measures.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Account Actions */}
      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle>Account Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <Button variant="outline">Change Password</Button>
            <Button variant="outline">Download My Data</Button>
            <Button variant="destructive">Delete Account</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
