import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useSupportHistory() {
  return useQuery({
    queryKey: [api.support.getHistory.path],
    queryFn: async () => {
      const res = await fetch(api.support.getHistory.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch message history");
      return await res.json();
    },
    refetchInterval: 5000,
  });
}

export function useSendMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (text: string) => {
      const res = await fetch(api.support.sendMessage.path, {
        method: api.support.sendMessage.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to send message");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.support.getHistory.path] });
    },
  });
}
