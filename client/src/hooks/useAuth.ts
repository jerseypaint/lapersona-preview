import { useQuery } from "@tanstack/react-query";

export function useAuth() {
  // In development, check for demo role
  const demoRole = localStorage.getItem('demo_user_role');
  
  const { data: user, isLoading, error } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  // If there's a 401 error, consider the user as not authenticated but not loading
  const isUnauthorized = error && String(error).includes('401');
  
  // For demo purposes, override user data with demo role
  let finalUser = isUnauthorized ? null : user;
  if (demoRole && !isLoading && !error) {
    finalUser = {
      ...(user || {}),
      role: demoRole,
      id: 'demo-user-123',
      email: `demo-${demoRole}@fashionsense.ai`,
      firstName: 'Demo',
      lastName: demoRole.charAt(0).toUpperCase() + demoRole.slice(1)
    };
  }
  
  return {
    user: finalUser,
    isLoading: demoRole ? false : (isUnauthorized ? false : isLoading),
    isAuthenticated: demoRole ? true : (!!user && !isUnauthorized),
  };
}