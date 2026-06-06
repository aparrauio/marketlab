import type { User } from "@supabase/supabase-js";

import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Tables } from "@/lib/supabase/database.types";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type UserProfile = Pick<
  Tables<"profiles">,
  "balance_cents" | "first_name" | "last_name" | "id"
>;

export type AuthState = {
  user: User | null;
  profile: UserProfile | null;
};

export async function getAuthState(): Promise<AuthState> {
  if (!isSupabaseConfigured) {
    return { user: null, profile: null };
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, balance_cents, first_name, last_name")
    .eq("id", user.id)
    .maybeSingle();

  return {
    user,
    profile: profile ?? null,
  };
}
