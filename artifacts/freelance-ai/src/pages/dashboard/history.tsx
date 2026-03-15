import { useState } from "react";
import { Layout } from "@/components/layout";
import { useHistory, useDeleteHistoryItem } from "@/hooks/use-api-wrappers";
import { format } from "date-fns";
import { Trash2, FileText, Mail, FileSpreadsheet, ExternalLink, History } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HistoryPage() {
  const { data: history, isLoading } = useHistory();
  const deleteMut = useDeleteHistoryItem();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'proposal': return <FileText className="w-5 h-5 text-blue-400" />;
      case 'invoice': return <FileSpreadsheet className="w-5 h-5 text-green-400" />;
      case 'email': return <Mail className="w-5 h-5 text-purple-400" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Generation History</h1>
        <p className="text-muted-foreground mt-2">Review and recover your past AI generations.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      ) : history?.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center text-muted-foreground">
          <History className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No history found. Start generating to see your past work here.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {history?.map((item) => (
            <div key={item.id} className="glass-card rounded-xl p-5 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}>
                  <div className="p-3 bg-white/5 rounded-lg">
                    {getIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold capitalize text-foreground">{item.type}</span>
                      <span className="text-xs text-muted-foreground">• {format(new Date(item.createdAt), 'MMM d, yyyy h:mm a')}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{item.preview}</p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-muted-foreground hover:text-destructive shrink-0"
                  onClick={(e) => { e.stopPropagation(); deleteMut.mutate(item.id); }}
                  disabled={deleteMut.isPending}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {expandedId === item.id && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="bg-black/30 p-4 rounded-lg whitespace-pre-wrap text-sm text-white/80 font-mono overflow-auto max-h-96">
                    {item.content}
                  </div>
                  <div className="mt-3 flex justify-end">
                    <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(item.content)}>
                      Copy to Clipboard
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
