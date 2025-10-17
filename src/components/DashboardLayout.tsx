import { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Lightbulb,
  Trophy,
  Settings,
  LogOut,
  Menu,
  Brain,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [userName, setUserName] = useState("Student");

  useEffect(() => {
    const isAuth = localStorage.getItem("isAuthenticated");
    if (!isAuth) {
      navigate("/auth");
    }
    const name = localStorage.getItem("userName") || "Student";
    setUserName(name);
  }, [navigate]);

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: BookOpen, label: "Practice", path: "/practice" },
    { icon: BarChart3, label: "Analytics", path: "/analytics" },
    { icon: Lightbulb, label: "Learning", path: "/learning" },
    { icon: Trophy, label: "Application Challenges", path: "/challenges" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("examType");
    toast({
      title: "Logged out successfully",
      description: "See you soon!",
    });
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen bg-secondary/30 backdrop-blur-xl border-r border-border/50 transition-all duration-300",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="flex flex-col h-full p-4">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            {isSidebarOpen && (
              <span className="text-xl font-bold gradient-text">NeetJEEt</span>
            )}
          </div>

          {/* Menu Items */}
          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Button
                  key={item.path}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 h-12",
                    isActive && "bg-primary/10 text-primary font-semibold border-l-4 border-primary"
                  )}
                  onClick={() => navigate(item.path)}
                >
                  <Icon className="w-5 h-5" />
                  {isSidebarOpen && <span>{item.label}</span>}
                </Button>
              );
            })}
          </nav>

          {/* Parent Access */}
          <div className="border-t border-border/50 pt-4 mt-4">
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 h-12",
                location.pathname === "/parent" && "bg-primary/10 text-primary font-semibold border-l-4 border-primary"
              )}
              onClick={() => navigate("/parent")}
            >
              <Users className="w-5 h-5" />
              {isSidebarOpen && <span>Parent</span>}
            </Button>
          </div>

          {/* Logout Button */}
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 h-12 text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={cn(
          "flex-1 transition-all duration-300",
          isSidebarOpen ? "ml-64" : "ml-20"
        )}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50">
          <div className="flex items-center justify-between px-8 py-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-4">
              <div className="text-sm font-medium">
                Welcome back, <span className="gradient-text">{userName}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
