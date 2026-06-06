import { AppShell } from "@/components/marketlab/app-shell";

export default function MarketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
