import { Layout } from "@/components/layout";
import { useTemplates, useDeleteTemplate } from "@/hooks/use-api-wrappers";
import { format } from "date-fns";
import { Trash2, Copy, Library } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function TemplatesPage() {
  const { data: templates, isLoading } = useTemplates();
  const deleteMut = useDeleteTemplate();
  const { toast } = useToast();

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    toast({ title: "Copied!", description: "Template content copied." });
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Saved Templates</h1>
        <p className="text-muted-foreground mt-2">Your proven winners, saved for quick access.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      ) : templates?.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center text-muted-foreground">
          <Library className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No templates yet. Save outputs from the tools to build your library.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates?.map((template) => (
            <div key={template.id} className="glass-card flex flex-col rounded-2xl overflow-hidden group">
              <div className="p-5 border-b border-white/5 flex justify-between items-start bg-white/[0.02]">
                <div>
                  <h3 className="font-bold text-foreground mb-1 truncate pr-4" title={template.name}>
                    {template.name}
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-primary/20 text-primary capitalize">
                    {template.type}
                  </span>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => deleteMut.mutate(template.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="p-5 flex-1 bg-black/10">
                <p className="text-sm text-muted-foreground line-clamp-4 font-mono">
                  {template.content}
                </p>
              </div>

              <div className="p-4 border-t border-white/5 flex items-center justify-between bg-white/[0.01]">
                <span className="text-xs text-muted-foreground">
                  {format(new Date(template.createdAt), 'MMM d, yyyy')}
                </span>
                <Button variant="outline" size="sm" onClick={() => handleCopy(template.content)}>
                  <Copy className="w-4 h-4 mr-2" /> Use
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
