import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAuthHeaders } from "./use-auth";
import type { 
  GenerateBody, 
  GenerateResponse, 
  HistoryItem, 
  Template, 
  CreateTemplateBody 
} from "@workspace/api-client-react";

// We create lightweight fetch wrappers here because we need to inject the Authorization 
// header dynamically, and the generated hooks don't intercept perfectly without a custom Axios instance.

export function useGenerateContent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: GenerateBody): Promise<GenerateResponse> => {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders()
        },
        body: JSON.stringify(body),
      });
      
      if (!res.ok) {
        const error = await res.json().catch(() => ({ error: "Failed to generate" }));
        throw new Error(error.error || "Generation failed");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    }
  });
}

export function useHistory() {
  return useQuery({
    queryKey: ["/api/history"],
    queryFn: async (): Promise<HistoryItem[]> => {
      const res = await fetch("/api/history", { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch history");
      return res.json();
    }
  });
}

export function useDeleteHistoryItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/history/${id}`, { 
        method: "DELETE",
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error("Failed to delete history item");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    }
  });
}

export function useTemplates() {
  return useQuery({
    queryKey: ["/api/templates"],
    queryFn: async (): Promise<Template[]> => {
      const res = await fetch("/api/templates", { headers: getAuthHeaders() });
      if (!res.ok) throw new Error("Failed to fetch templates");
      return res.json();
    }
  });
}

export function useCreateTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: CreateTemplateBody) => {
      const res = await fetch("/api/templates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders()
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Failed to save template");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
    }
  });
}

export function useDeleteTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/templates/${id}`, { 
        method: "DELETE",
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error("Failed to delete template");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
    }
  });
}
