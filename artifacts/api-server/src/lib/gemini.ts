import { ai } from "@workspace/integrations-gemini-ai";

export interface ProposalInput {
  job: string;
  name: string;
  skills?: string;
  experience?: string;
  rate?: string;
  tone?: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceInput {
  from: string;
  to: string;
  invoiceNum: string;
  dueDate?: string;
  currency?: string;
  items: InvoiceItem[];
  tax?: number;
  notes?: string;
}

export interface EmailInput {
  prospect: string;
  fromName: string;
  service: string;
  goal?: string;
  tone?: string;
}

export async function generateProposal(input: ProposalInput): Promise<string> {
  const tone = input.tone ?? "professional";
  const prompt = `You are a professional freelance proposal writer. Write a winning freelance proposal based on the following:

Job Description:
${input.job}

Freelancer Details:
- Name: ${input.name}
- Skills: ${input.skills ?? "Not specified"}
- Experience: ${input.experience ?? "Not specified"}
- Rate: ${input.rate ?? "Not specified"}
- Tone: ${tone}

Write a ${tone} proposal that is 200-250 words. Be specific to the job, avoid clichés, sound human and genuine. Do NOT use phrases like "I hope this finds you well" or "I am writing to apply". Start directly with value. Show you understand the client's problem.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: { maxOutputTokens: 8192 },
  });

  return response.text ?? "";
}

export async function generateInvoice(input: InvoiceInput): Promise<string> {
  const currency = input.currency ?? "USD";
  const tax = input.tax ?? 0;
  const subtotal = input.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const taxAmount = (subtotal * tax) / 100;
  const total = subtotal + taxAmount;

  const prompt = `Generate a clean, professional plain-text invoice with the following details. Format it nicely with aligned columns and clear sections.

INVOICE DETAILS:
Invoice Number: ${input.invoiceNum}
Date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
Due Date: ${input.dueDate ?? "30 days from invoice date"}
Currency: ${currency}

FROM:
${input.from}

TO:
${input.to}

LINE ITEMS:
${input.items.map(item => `- ${item.description} | Qty: ${item.quantity} | Unit Price: ${currency} ${item.unitPrice.toFixed(2)} | Total: ${currency} ${(item.quantity * item.unitPrice).toFixed(2)}`).join("\n")}

SUBTOTAL: ${currency} ${subtotal.toFixed(2)}
${tax > 0 ? `TAX (${tax}%): ${currency} ${taxAmount.toFixed(2)}` : ""}
TOTAL DUE: ${currency} ${total.toFixed(2)}

${input.notes ? `NOTES:\n${input.notes}` : ""}

Format this as a clean, professional invoice text. Use clear sections, proper alignment, and professional language.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: { maxOutputTokens: 8192 },
  });

  return response.text ?? "";
}

export async function generateEmail(input: EmailInput): Promise<string> {
  const tone = input.tone ?? "professional";
  const prompt = `You are an expert cold email writer for freelancers. Write a highly personalized cold email.

Prospect Information:
${input.prospect}

Freelancer: ${input.fromName}
Service Offered: ${input.service}
Goal: ${input.goal ?? "Get a discovery call or response"}
Tone: ${tone}

Write a cold email that:
1. Has a compelling subject line (prefix it with "Subject: ")
2. Is under 150 words total (body only)
3. References something specific about the prospect
4. Does NOT start with "I hope this email finds you well" or any similar opener
5. Is hyper-personalized, not generic
6. Has a clear, low-friction call to action
7. Sounds human, not like a template
8. Tone: ${tone}

Format:
Subject: [subject line]

[email body]`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: { maxOutputTokens: 8192 },
  });

  return response.text ?? "";
}
