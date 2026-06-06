import { Header } from "@/components/marketlab/header";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { getAuthState } from "@/lib/auth/session";

export async function AppShell({ children }: { children: React.ReactNode }) {
  const { user, profile } = await getAuthState();

  return (
    <ThemeProvider>
      <div className="min-h-svh bg-background text-foreground">
        <Header user={user} profile={profile} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>
      </div>
    </ThemeProvider>
  );
}
