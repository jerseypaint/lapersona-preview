import { useQuery } from "@tanstack/react-query";

export function useAuth() {
  const { data: user, isLoading, error } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });

  // If there's a 401 error, consider the user as not authenticated but not loading
  const isUnauthorized = error && String(error).includes('401');
  
  return {
    user: isUnauthorized ? null : user,
    isLoading: isUnauthorized ? false : isLoading,
    isAuthenticated: !!user && !isUnauthorized,
  };
}