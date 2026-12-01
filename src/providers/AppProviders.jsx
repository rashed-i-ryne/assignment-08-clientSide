"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

export const AppProviders = ({ children }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      {children}
      <Toaster position="top-right" richColors closeButton />
    </ThemeProvider>
  );
};