import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import { useGenerateContent } from "@/hooks/use-api-wrappers";
import { useToast } from "@/hooks/use-toast";
import { generateInvoicePDF } from "@/lib/pdf-generator";
import { Plus, Trash2, Download, Eye, Sparkles } from "lucide-react";
import type { InvoicePayload } from "@workspace/api-client-react";

export default function InvoiceTool() {
  const { toast } = useToast();
  const generateMut = useGenerateContent();

  const [form, setForm] = useState<InvoicePayload>({
    from: "",
    to: "",
    invoiceNum: `INV-${new Date().getFullYear()}-${Math.floor(Math.random()*1000)}`,
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    currency: "USD",
    items: [{ description: "", quantity: 1, unitPrice: 0 }],
    tax: 0,
    notes: "Thank you for your business!"
  });

  const [aiOutput, setAiOutput] = useState("");

  const updateItem = (index: number, field: string, value: string | number) => {
    const newItems = [...form.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setForm({ ...form, items: newItems });
  };

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { description: "", quantity: 1, unitPrice: 0 }] });
  };

  const removeItem = (index: number) => {
    setForm({ ...form, items: form.items.filter((_, i) => i !== index) });
  };

  const handleGenerateAI = () => {
    if (!form.from || !form.to || form.items.length === 0) {
      toast({ title: "Incomplete", description: "Please fill out From, To, and at least one item.", variant: "destructive" });
      return;
    }
    
    generateMut.mutate(
      { type: "invoice", invoice: form },
      {
        onSuccess: (data) => setAiOutput(data.result),
        onError: (err) => toast({ title: "Error", description: err.message, variant: "destructive" })
      }
    );
  };

  const handleDownloadPDF = () => {
    if (!form.from || !form.to) {
      toast({ title: "Incomplete", description: "Please fill out From and To fields before downloading.", variant: "destructive" });
      return;
    }
    try {
      generateInvoicePDF(form);
      toast({ title: "Success", description: "Invoice downloaded successfully." });
    } catch (e) {
      toast({ title: "Error", description: "Failed to generate PDF.", variant: "destructive" });
    }
  };

  const subtotal = form.items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
  const taxAmount = form.tax ? subtotal * (form.tax / 100) : 0;
  const total = subtotal + taxAmount;

  return (
    <Layout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold">Smart Invoices</h1>
          <p className="text-muted-foreground mt-2">Generate beautiful PDF invoices instantly.</p>
        </div>
        <Button onClick={handleDownloadPDF} variant="default">
          <Download className="w-4 h-4 mr-2" /> Download PDF
        </Button>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        
        {/* Form Panel */}
        <div className="lg:col-span-3 glass-card rounded-2xl p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>From (Your Details)</Label>
              <Textarea 
                className="h-24" 
                placeholder="Your Name / Company&#10;Address&#10;Email"
                value={form.from}
                onChange={e => setForm({...form, from: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>To (Client Details)</Label>
              <Textarea 
                className="h-24" 
                placeholder="Client Name / Company&#10;Address"
                value={form.to}
                onChange={e => setForm({...form, to: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Invoice #</Label>
              <Input value={form.invoiceNum} onChange={e => setForm({...form, invoiceNum: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Due Date</Label>
              <Input type="date" value={form.dueDate} onChange={e => setForm({...form, dueDate: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Currency</Label>
              <select 
                className="flex h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                value={form.currency}
                onChange={e => setForm({...form, currency: e.target.value})}
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label className="text-base font-semibold">Line Items</Label>
              <Button size="sm" variant="outline" onClick={addItem}>
                <Plus className="w-4 h-4 mr-1" /> Add Item
              </Button>
            </div>
            
            {form.items.map((item, idx) => (
              <div key={idx} className="flex gap-2 items-start bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="flex-1 space-y-2">
                  <Input 
                    placeholder="Description" 
                    value={item.description} 
                    onChange={e => updateItem(idx, 'description', e.target.value)} 
                  />
                </div>
                <div className="w-20 space-y-2">
                  <Input 
                    type="number" 
                    min="1" 
                    value={item.quantity} 
                    onChange={e => updateItem(idx, 'quantity', parseFloat(e.target.value) || 0)} 
                  />
                </div>
                <div className="w-32 space-y-2">
                  <Input 
                    type="number" 
                    min="0" 
                    step="0.01" 
                    value={item.unitPrice} 
                    onChange={e => updateItem(idx, 'unitPrice', parseFloat(e.target.value) || 0)} 
                  />
                </div>
                <Button variant="ghost" size="icon" className="text-destructive mt-0.5" onClick={() => removeItem(idx)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div className="space-y-2">
              <Label>Tax % (Optional)</Label>
              <Input type="number" min="0" value={form.tax} onChange={e => setForm({...form, tax: parseFloat(e.target.value) || 0})} />
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Input value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
            </div>
          </div>

        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live Preview Card */}
          <div className="glass-card rounded-2xl p-6 bg-white text-black min-h-[400px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full pointer-events-none" />
            
            <h2 className="text-2xl font-bold text-primary mb-6">INVOICE</h2>
            
            <div className="flex justify-between text-sm mb-8">
              <div>
                <p className="font-bold">From:</p>
                <p className="whitespace-pre-wrap opacity-80">{form.from || '...'}</p>
              </div>
              <div className="text-right">
                <p className="font-bold">To:</p>
                <p className="whitespace-pre-wrap opacity-80">{form.to || '...'}</p>
              </div>
            </div>

            <table className="w-full text-sm mb-6">
              <thead className="border-b-2 border-gray-200">
                <tr>
                  <th className="text-left py-2">Item</th>
                  <th className="text-right py-2">Qty</th>
                  <th className="text-right py-2">Price</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {form.items.map((item, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-2">{item.description || '...'}</td>
                    <td className="text-right py-2">{item.quantity}</td>
                    <td className="text-right py-2">{item.unitPrice}</td>
                    <td className="text-right py-2">{(item.quantity * item.unitPrice).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end text-sm">
              <div className="w-48 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{subtotal.toFixed(2)}</span>
                </div>
                {form.tax ? (
                  <div className="flex justify-between text-gray-500">
                    <span>Tax ({form.tax}%):</span>
                    <span>{taxAmount.toFixed(2)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between font-bold text-lg text-primary pt-2 border-t border-gray-200">
                  <span>Total:</span>
                  <span>{total.toFixed(2)} {form.currency}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-medium mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> AI Text Version
            </h3>
            <p className="text-xs text-muted-foreground mb-4">Need a plain-text version for an email? Generate it here.</p>
            <Button className="w-full mb-4" variant="outline" onClick={handleGenerateAI} isLoading={generateMut.isPending}>
              Generate Text Invoice
            </Button>
            {aiOutput && (
              <div className="bg-black/30 p-3 rounded-lg text-xs font-mono whitespace-pre-wrap text-white/80 max-h-40 overflow-y-auto">
                {aiOutput}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
