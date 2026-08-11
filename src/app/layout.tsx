import type { Metadata } from "next";
import { cookies } from "next/headers";
import { THEME_COOKIE_KEY, ThemeMode } from "@/theme/theme";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import AppProvider from "@/providers/AppProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "produck",
  description: "A productivity app for notes",
};

export default async function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  const cookieStore = await cookies();
  const initialThemeMode: ThemeMode = cookieStore.get(THEME_COOKIE_KEY)?.value === "dark" ? "dark" : "light";

  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <AppProvider initialThemeMode={initialThemeMode}>
            {children}
          </AppProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}