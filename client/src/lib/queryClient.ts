import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    // Show user-friendly error messages instead of technical details
    if (res.status >= 500) {
      throw new Error('Something went wrong on our end. Please try again later.');
    } else if (res.status === 404) {
      throw new Error('The requested content is not available.');
    } else if (res.status === 401) {
      throw new Error('You need to log in to access this feature.');
    } else if (res.status === 403) {
      throw new Error('You don\'t have permission to access this content.');
    } else {
      throw new Error('Unable to complete your request. Please try again.');
    }
  }
}

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
  const res = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return res;
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const res = await fetch(queryKey[0] as string, {
      credentials: "include",
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: 15 * 60 * 1000, // 15 minutes cache for better performance
      gcTime: 30 * 60 * 1000, // 30 minutes garbage collection
      retry: 2,
      retryDelay: 300,
      // Performance optimizations
      networkMode: 'online',
      structuralSharing: true,
    },
    mutations: {
      retry: 1,
      retryDelay: 200,
      networkMode: 'online',
    },
  },
});
