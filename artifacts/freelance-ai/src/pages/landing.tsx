import { Link } from "wouter";
import { motion } from "framer-motion";
import { FileText, FileSpreadsheet, Mail, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">FreelanceAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
              Log in
            </Link>
            <Link href="/login">
              <Button variant="glass" size="sm">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Image - Required by prompt */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Deep space abstract background" 
            className="w-full h-full object-cover opacity-40 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="flex w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-medium text-white/80">Gemini 2.0 Flash Powered</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-white mb-6 leading-[1.1]"
          >
            Win more jobs with <br/>
            <span className="text-gradient-primary">AI Superpowers.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            The ultimate toolkit for modern freelancers. Generate winning proposals, 
            professional invoices, and hyper-personalized cold emails in seconds.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/login">
              <Button size="lg" className="w-full sm:w-auto group">
                Start for free <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">No credit card required.</p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 relative z-10 bg-black/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Everything you need to scale.</h2>
            <p className="text-muted-foreground">Three powerful tools designed specifically for independent professionals.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                icon: FileText, 
                title: "Proposal Generator", 
                desc: "Paste a job description and instantly get a tailored, compelling proposal that highlights your strengths."
              },
              { 
                icon: FileSpreadsheet, 
                title: "Smart Invoices", 
                desc: "Create beautiful PDF invoices with line items, tax calculations, and multi-currency support in seconds."
              },
              { 
                icon: Mail, 
                title: "Cold Email Engine", 
                desc: "Generate hyper-personalized cold outreach emails that actually get replies, no templates required."
              }
            ].map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-3xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                  <feat.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feat.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Simple, transparent pricing.</h2>
            <p className="text-muted-foreground">Start for free, upgrade when you need more power.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free */}
            <div className="glass-card p-8 md:p-10 rounded-3xl flex flex-col relative overflow-hidden">
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">Starter</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-display font-bold">$0</span>
                  <span className="text-muted-foreground">/ forever</span>
                </div>
                <p className="text-muted-foreground">Perfect for trying out the platform.</p>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {["5 AI generations per month", "All 3 tools included", "Basic templates", "Standard support"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/login" className="mt-auto">
                <Button variant="outline" className="w-full">Get Started</Button>
              </Link>
            </div>

            {/* Pro */}
            <div className="glass-panel p-8 md:p-10 rounded-3xl flex flex-col relative overflow-hidden border-primary/30">
              <div className="absolute top-0 right-0 px-4 py-1 bg-primary text-xs font-bold rounded-bl-xl">POPULAR</div>
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-3xl rounded-full" />
              <div className="mb-8 relative z-10">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-display font-bold text-primary">$9</span>
                  <span className="text-muted-foreground">/ month</span>
                </div>
                <p className="text-muted-foreground">For freelancers ready to scale.</p>
              </div>
              <ul className="space-y-4 mb-8 flex-1 relative z-10">
                {["Unlimited AI generations", "Bulk CSV mode for emails", "Advanced custom templates", "Priority support"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/login" className="mt-auto relative z-10">
                <Button className="w-full">Contact Us to Upgrade</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10 text-center text-muted-foreground">
        <p>© {new Date().getFullYear()} FreelanceAI. All rights reserved.</p>
      </footer>
    </div>
  );
}
