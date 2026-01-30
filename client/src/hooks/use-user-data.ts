import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type InsertProfile } from "@shared/schema";

export function useUserProfile() {
  return useQuery({
    queryKey: [api.user.getProfile.path],
    queryFn: async () => {
      const res = await fetch(api.user.getProfile.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch profile");
      return await res.json();
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<InsertProfile>) => {
      const res = await fetch(api.user.updateProfile.path, {
        method: api.user.updateProfile.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update profile");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.user.getProfile.path] });
    },
  });
}
