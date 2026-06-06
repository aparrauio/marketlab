import Link from "next/link";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { Button } from "@/components/ui/button";
import { formatFakeBalance } from "@/lib/auth/format-balance";
import type { AuthState } from "@/lib/auth/session";

export function HeaderAuth({ user, profile }: AuthState) {
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link href="/auth/sign-in">Sign in</Link>
        </Button>
        <Button asChild size="sm">
          <Link href="/auth/sign-up">Sign up</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right sm:block">
        <p className="text-xs text-muted-foreground">Fake balance</p>
        <p className="text-sm font-semibold text-foreground">
          {profile ? formatFakeBalance(profile.balance_cents) : "Unavailable"}
        </p>
      </div>
      <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 sm:hidden">
        <p className="text-xs text-muted-foreground">Balance</p>
        <p className="text-sm font-semibold text-foreground">
          {profile ? formatFakeBalance(profile.balance_cents) : "Unavailable"}
        </p>
      </div>
      <SignOutButton />
    </div>
  );
}
