"use client";

// Better Auth doesn't use a SessionProvider - it uses createAuthClient and hooks directly.
// This wrapper exists for future auth-related context if needed.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}