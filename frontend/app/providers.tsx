"use client";

import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/providers/auth-provider";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AuthProvider>
        {children}
        <Toaster position="bottom-right" />
      </AuthProvider>
    </ThemeProvider>
  );
}
