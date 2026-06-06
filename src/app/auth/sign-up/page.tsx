import { redirect } from "next/navigation";

import { SignUpForm } from "@/components/auth/sign-up-form";
import { getAuthState } from "@/lib/auth/session";

export default async function SignUpPage() {
  const { user } = await getAuthState();

  if (user) {
    redirect("/markets");
  }

  return <SignUpForm />;
}
