import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { Brain } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [examType, setExamType] = useState<"JEE" | "NEET">("JEE");
  const [userName, setUserName] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const nameInput = form.querySelector<HTMLInputElement>("#login-name");
    const name = nameInput?.value || "Student";
    
    // Store user data in localStorage
    localStorage.setItem("userName", name);
    localStorage.setItem("examType", examType);
    localStorage.setItem("isAuthenticated", "true");
    
    toast({
      title: "Login Successful! 🎉",
      description: "Welcome back to your learning journey",
    });
    
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const nameInput = form.querySelector<HTMLInputElement>("#name");
    const name = nameInput?.value || "Student";
    
    // Store user data in localStorage
    localStorage.setItem("userName", name);
    localStorage.setItem("examType", examType);
    localStorage.setItem("isAuthenticated", "true");
    
    toast({
      title: "Account Created Successfully! 🎉",
      description: "Let's begin your preparation journey",
    });
    
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-primary/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-slide-up">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-card mb-4">
            <Brain className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold gradient-text">NeetJEEt</h1>
          </div>
          <h2 className="text-2xl font-bold mb-2">Welcome to NeetJEEt</h2>
          <p className="text-muted-foreground">
            Continue to login and resume your preparation
          </p>
        </div>

        {/* Auth Card */}
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle>Get Started</CardTitle>
            <CardDescription>Login or create a new account to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-name">Full Name</Label>
                    <Input
                      id="login-name"
                      type="text"
                      placeholder="Alex Johnson"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="student@example.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Exam Type</Label>
                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant={examType === "JEE" ? "default" : "outline"}
                        onClick={() => setExamType("JEE")}
                        className="flex-1"
                      >
                        JEE
                      </Button>
                      <Button
                        type="button"
                        variant={examType === "NEET" ? "default" : "outline"}
                        onClick={() => setExamType("NEET")}
                        className="flex-1"
                      >
                        NEET
                      </Button>
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent">
                    Login
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Alex Johnson"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="student@example.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Exam Type</Label>
                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant={examType === "JEE" ? "default" : "outline"}
                        onClick={() => setExamType("JEE")}
                        className="flex-1"
                      >
                        JEE
                      </Button>
                      <Button
                        type="button"
                        variant={examType === "NEET" ? "default" : "outline"}
                        onClick={() => setExamType("NEET")}
                        className="flex-1"
                      >
                        NEET
                      </Button>
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent">
                    Create Account
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
