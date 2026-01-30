import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertProfile } from "@shared/schema";

export function useAdminUsers() {
  return useQuery({
    queryKey: [api.admin.listUsers.path],
    queryFn: async () => {
      const res = await fetch(api.admin.listUsers.path, { credentials: "include" });
      if (!res.ok) {
        if (res.status === 403) throw new Error("Unauthorized");
        throw new Error("Failed to fetch users");
      }
      return await res.json();
    },
  });
}

export function useAdminUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertProfile> }) => {
      const url = buildUrl(api.admin.updateUser.path, { id });
      const res = await fetch(url, {
        method: api.admin.updateUser.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update user");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.admin.listUsers.path] });
    },
  });
}

export function useAdminSupportThreads() {
  return useQuery({
    queryKey: [api.admin.getSupportThreads.path],
    queryFn: async () => {
      const res = await fetch(api.admin.getSupportThreads.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch threads");
      return await res.json();
    },
  });
}

export function useAdminThreadMessages(userId: string | null) {
  return useQuery({
    queryKey: [api.admin.getThreadMessages.path, userId],
    enabled: !!userId,
    queryFn: async () => {
      if (!userId) return [];
      const url = buildUrl(api.admin.getThreadMessages.path, { userId });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch messages");
      return await res.json();
    },
    refetchInterval: 5000,
  });
}

export function useAdminReply() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ userId, text }: { userId: string; text: string }) => {
      const res = await fetch(api.admin.replySupport.path, {
        method: api.admin.replySupport.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, text }),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to send reply");
      return await res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.admin.getThreadMessages.path, variables.userId] });
      queryClient.invalidateQueries({ queryKey: [api.admin.getSupportThreads.path] });
    },
  });
}
