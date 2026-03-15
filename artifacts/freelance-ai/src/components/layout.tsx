import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuthStore } from "@/hooks/use-auth";
import { 
  FileText, 
  FileSpreadsheet, 
  Mail, 
  History, 
  Library, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Sparkles,
  Zap
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { path: "/dashboard/proposal", label: "Proposals", icon: FileText },
  { path: "/dashboard/invoice", label: "Invoices", icon: FileSpreadsheet },
  { path: "/dashboard/email", label: "Cold Emails", icon: Mail },
  { path: "/dashboard/history", label: "History", icon: History, divider: true },
  { path: "/dashboard/templates", label: "Templates", icon: Library },
  { path: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const usagePercent = user ? (user.usageThisMonth / 5) * 100 : 0;
  const isFree = user?.plan === "free";

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden selection:bg-primary/30">
      
      {/* Mobile Nav Toggle */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 border-b border-border bg-card/80 backdrop-blur-md z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-lg">FreelanceAI</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-muted-foreground hover:text-foreground">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-40 w-72 bg-card border-r border-border transition-transform duration-300 ease-in-out flex flex-col",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        "lg:mt-0 mt-16"
      )}>
        <div className="hidden lg:flex h-16 items-center px-6 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">FreelanceAI</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item, idx) => {
            const isActive = location.startsWith(item.path);
            return (
              <div key={item.path}>
                {item.divider && <div className="h-px bg-border my-4 mx-2" />}
                <Link
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200",
                    isActive 
                      ? "bg-primary/10 text-primary" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          {isFree && (
            <div className="mb-4 p-4 rounded-xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Free Tier</span>
                <span className="text-xs text-muted-foreground">{user.usageThisMonth} / 5</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-3">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    user.usageThisMonth >= 5 ? "bg-destructive" : "bg-primary"
                  )} 
                  style={{ width: `${Math.min(usagePercent, 100)}%` }} 
                />
              </div>
              <Link href="/dashboard/settings" className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium transition-colors text-foreground">
                <Zap className="w-3 h-3 text-yellow-500" /> Upgrade to Pro
              </Link>
            </div>
          )}

          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-indigo-600 flex items-center justify-center text-white font-bold uppercase shadow-lg">
              {user?.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.plan === 'pro' ? 'Pro Plan' : 'Free Plan'}</p>
            </div>
            <button 
              onClick={logout}
              className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
              title="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden lg:mt-0 mt-16 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.02] via-background to-background">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
