import { authClient } from "@/lib/auth-client";

// Custom hook to manage user session
export const useUserSession = () => {
  const { data: session, isPending, refetch } = authClient.useSession();

  return {
    user: session?.user,
    isAuthenticated: !!session?.user,
    isLoading: isPending,
    signIn: authClient.signIn,
    signOut: authClient.signOut,
    refetch,
  };
};