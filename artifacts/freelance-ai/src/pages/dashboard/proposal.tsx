import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import { useGenerateContent, useCreateTemplate } from "@/hooks/use-api-wrappers";
import { useToast } from "@/hooks/use-toast";
import { Copy, FileText, RefreshCw, Save, Sparkles } from "lucide-react";

export default function ProposalTool() {
  const { toast } = useToast();
  const generateMut = useGenerateContent();
  const saveTemplateMut = useCreateTemplate();

  const [form, setForm] = useState({
    job: "",
    name: "",
    skills: "",
    experience: "",
    rate: "",
    tone: "professional"
  });

  const [output, setOutput] = useState("");

  const handleGenerate = () => {
    if (!form.job || !form.name) {
      toast({ title: "Required fields", description: "Job description and your name are required.", variant: "destructive" });
      return;
    }

    generateMut.mutate(
      { type: "proposal", proposal: form },
      {
        onSuccess: (data) => setOutput(data.result),
        onError: (err) => toast({ title: "Error", description: err.message, variant: "destructive" })
      }
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast({ title: "Copied!", description: "Proposal copied to clipboard." });
  };

  const handleSaveTemplate = () => {
    if (!output) return;
    saveTemplateMut.mutate(
      { name: `Proposal for ${form.job.slice(0, 20)}...`, type: "proposal", content: output },
      {
        onSuccess: () => toast({ title: "Saved!", description: "Template saved successfully." }),
        onError: () => toast({ title: "Error", description: "Failed to save template.", variant: "destructive" })
      }
    );
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Proposal Generator</h1>
        <p className="text-muted-foreground mt-2">Turn job descriptions into winning proposals instantly.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-200px)] min-h-[600px]">
        
        {/* Left Form Panel */}
        <div className="glass-card rounded-2xl p-6 flex flex-col overflow-y-auto">
          <div className="space-y-5 flex-1">
            <div className="space-y-2">
              <Label>Job Description <span className="text-destructive">*</span></Label>
              <Textarea 
                placeholder="Paste the client's job posting here..." 
                value={form.job}
                onChange={e => setForm({...form, job: e.target.value})}
                className="h-32"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Your Name <span className="text-destructive">*</span></Label>
                <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Hourly Rate / Budget</Label>
                <Input placeholder="$50/hr" value={form.rate} onChange={e => setForm({...form, rate: e.target.value})} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Core Skills</Label>
              <Input placeholder="React, Node.js, Design..." value={form.skills} onChange={e => setForm({...form, skills: e.target.value})} />
            </div>

            <div className="space-y-2">
              <Label>Relevant Experience (Optional)</Label>
              <Textarea 
                placeholder="Briefly mention past similar projects..." 
                value={form.experience}
                onChange={e => setForm({...form, experience: e.target.value})}
                className="h-20"
              />
            </div>

            <div className="space-y-2">
              <Label>Tone</Label>
              <select 
                className="flex h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                value={form.tone}
                onChange={e => setForm({...form, tone: e.target.value})}
              >
                <option value="professional">Professional</option>
                <option value="confident">Confident & Direct</option>
                <option value="friendly">Friendly & Approachable</option>
              </select>
            </div>
          </div>

          <Button 
            className="w-full mt-6" 
            size="lg"
            onClick={handleGenerate}
            isLoading={generateMut.isPending}
          >
            <Sparkles className="w-5 h-5 mr-2" /> Generate Proposal
          </Button>
        </div>

        {/* Right Output Panel */}
        <div className="glass-card rounded-2xl flex flex-col overflow-hidden border-primary/20">
          <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between">
            <span className="font-medium text-sm">AI Output</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={handleSaveTemplate} disabled={!output || saveTemplateMut.isPending} title="Save as Template">
                <Save className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleGenerate} disabled={!output || generateMut.isPending} title="Regenerate">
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
                <div className="whitespace-pre-wrap text-white/90 leading-relaxed font-sans">{output}</div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
                <FileText className="w-16 h-16 mb-4" />
                <p>Fill out the details and generate to see your proposal here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
