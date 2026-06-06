import Image from "next/image";
import Link from "next/link";

import { HeaderAuth } from "@/components/marketlab/header-auth";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import type { AuthState } from "@/lib/auth/session";

export function Header({ user, profile }: AuthState) {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-6">
          <Link href="/markets" className="flex items-center gap-3">
            <Image
              src="/logo/logo-marketlab.webp"
              alt="MarketLab"
              width={677}
              height={369}
              className="h-10 w-auto object-contain"
              priority
            />
            <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
              MarketLab
            </span>
          </Link>
          <nav aria-label="Main">
            <Link
              href="/markets"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Markets
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <HeaderAuth user={user} profile={profile} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
