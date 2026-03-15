import { useState } from "react";
import { Layout } from "@/components/layout";
import { useAuthStore } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Zap, User, CreditCard, Mail } from "lucide-react";
import { clsx } from "clsx";

export default function SettingsPage() {
  const { user } = useAuthStore();
  const [showUpgrade, setShowUpgrade] = useState(false);

  const isFree = user?.plan === "free";
  const usagePercent = user ? (user.usageThisMonth / 5) * 100 : 0;

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your account and billing.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-8">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-indigo-600 flex items-center justify-center text-2xl text-white font-bold uppercase shadow-xl">
                {user?.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{user?.name}</h2>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
              <div className={clsx(
                "ml-auto px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                isFree ? "bg-white/10 text-white/70" : "bg-primary text-white"
              )}>
                {user?.plan}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground block mb-1">Full Name</label>
                <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/5 text-foreground">{user?.name}</div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground block mb-1">Email Address</label>
                <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/5 text-foreground">{user?.email}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Usage & Plan Card */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border-primary/20 relative overflow-hidden">
            {/* Glow effect */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-3xl rounded-full" />
            
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2 relative z-10">
              <CreditCard className="w-5 h-5 text-primary" /> Subscription
            </h3>
            
            {isFree ? (
              <div className="relative z-10">
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Monthly Usage</span>
                    <span className="font-bold">{user.usageThisMonth} / 5</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className={clsx(
                        "h-full rounded-full transition-all duration-1000",
                        user.usageThisMonth >= 5 ? "bg-destructive" : "bg-primary"
                      )} 
                      style={{ width: `${Math.min(usagePercent, 100)}%` }} 
                    />
                  </div>
                  {user.usageThisMonth >= 5 && (
                    <p className="text-xs text-destructive mt-2">You've reached your free limit for this month.</p>
                  )}
                </div>
                
                <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 text-sm mb-6">
                  <p className="font-medium text-primary mb-1">Upgrade to Pro</p>
                  <p className="text-white/70">Get unlimited generations, bulk sending, and more.</p>
                </div>

                <Button className="w-full" size="lg" onClick={() => setShowUpgrade(true)}>
                  <Zap className="w-4 h-4 mr-2" /> Upgrade to Pro
                </Button>
              </div>
            ) : (
              <div className="relative z-10">
                <div className="flex items-center gap-3 text-green-400 mb-6 bg-green-400/10 p-4 rounded-xl border border-green-400/20">
                  <Zap className="w-6 h-6" />
                  <div>
                    <p className="font-bold">Pro Active</p>
                    <p className="text-xs text-green-400/70">You have unlimited generations.</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Generations this month:</p>
                  <p className="text-3xl font-display font-bold">{user?.usageThisMonth}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={showUpgrade} onOpenChange={setShowUpgrade}>
        <DialogContent className="bg-card border-white/10 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display flex items-center gap-2">
              <Zap className="w-6 h-6 text-primary" /> Upgrade to Pro
            </DialogTitle>
            <DialogDescription className="text-base pt-2">
              Unlock the full power of FreelanceAI with unlimited generations and advanced features for $9/month.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6">
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 text-center">
              <Mail className="w-10 h-10 text-primary mx-auto mb-3" />
              <p className="text-white mb-2">We are currently onboarding Pro users manually.</p>
              <p className="text-muted-foreground text-sm">Please email us to upgrade your account instantly.</p>
              <a 
                href="mailto:contact@freelanceai.com?subject=Upgrade to Pro" 
                className="inline-block mt-4 text-primary font-bold hover:underline"
              >
                contact@freelanceai.com
              </a>
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setShowUpgrade(false)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
