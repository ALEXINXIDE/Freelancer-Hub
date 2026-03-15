import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import { useGenerateContent, useCreateTemplate } from "@/hooks/use-api-wrappers";
import { useToast } from "@/hooks/use-toast";
import { Copy, RefreshCw, Save, Mail, Sparkles } from "lucide-react";

export default function EmailTool() {
  const { toast } = useToast();
  const generateMut = useGenerateContent();
  const saveTemplateMut = useCreateTemplate();

  const [form, setForm] = useState({
    prospect: "",
    fromName: "",
    service: "",
    goal: "Schedule a 15-minute intro call",
    tone: "casual"
  });

  const [output, setOutput] = useState("");

  const handleGenerate = () => {
    if (!form.prospect || !form.fromName || !form.service) {
      toast({ title: "Required fields", description: "Please fill out prospect, your name, and service.", variant: "destructive" });
      return;
    }

    generateMut.mutate(
      { type: "email", email: form },
      {
        onSuccess: (data) => setOutput(data.result),
        onError: (err) => toast({ title: "Error", description: err.message, variant: "destructive" })
      }
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast({ title: "Copied!", description: "Email copied to clipboard." });
  };

  const handleSaveTemplate = () => {
    if (!output) return;
    saveTemplateMut.mutate(
      { name: `Cold Email - ${form.service}`, type: "email", content: output },
      {
        onSuccess: () => toast({ title: "Saved!", description: "Template saved successfully." }),
      }
    );
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Cold Email Engine</h1>
        <p className="text-muted-foreground mt-2">Generate hyper-personalized cold outreach that gets replies.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-200px)] min-h-[600px]">
        
        {/* Form Panel */}
        <div className="glass-card rounded-2xl p-6 flex flex-col overflow-y-auto">
          <div className="space-y-5 flex-1">
            <div className="space-y-2">
              <Label>Prospect Info <span className="text-destructive">*</span></Label>
              <Textarea 
                placeholder="Name, company, recent news, LinkedIn bio... anything to personalize the hook." 
                value={form.prospect}
                onChange={e => setForm({...form, prospect: e.target.value})}
                className="h-28"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Your Name <span className="text-destructive">*</span></Label>
                <Input value={form.fromName} onChange={e => setForm({...form, fromName: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Tone</Label>
                <select 
                  className="flex h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  value={form.tone}
                  onChange={e => setForm({...form, tone: e.target.value})}
                >
                  <option value="casual">Casual & Direct</option>
                  <option value="professional">Professional</option>
                  <option value="provocative">Provocative / Pattern Interrupt</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Service You Offer <span className="text-destructive">*</span></Label>
              <Input 
                placeholder="e.g. SEO optimization for Webflow sites" 
                value={form.service} 
                onChange={e => setForm({...form, service: e.target.value})} 
              />
            </div>

            <div className="space-y-2">
              <Label>Call to Action (Goal)</Label>
              <Input 
                value={form.goal} 
                onChange={e => setForm({...form, goal: e.target.value})} 
              />
            </div>
          </div>

          <Button 
            className="w-full mt-6" 
            size="lg"
            onClick={handleGenerate}
            isLoading={generateMut.isPending}
          >
            <Sparkles className="w-5 h-5 mr-2" /> Generate Email
          </Button>
        </div>

        {/* Output Panel */}
        <div className="glass-card rounded-2xl flex flex-col overflow-hidden border-primary/20">
          <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between">
            <span className="font-medium text-sm">Draft Email</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={handleSaveTemplate} disabled={!output || saveTemplateMut.isPending}>
                <Save className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleGenerate} disabled={!output || generateMut.isPending}>
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleCopy} disabled={!output}>
                <Copy className="w-4 h-4 mr-2" /> Copy
              </Button>
            </div>
          </div>
          <div className="p-6 flex-1 overflow-y-auto bg-black/20">
            {output ? (
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-white/90 font-sans">{output}</div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
                <Mail className="w-16 h-16 mb-4" />
                <p>Provide prospect details to generate a highly personalized email.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
