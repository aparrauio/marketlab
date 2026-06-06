import { redirect } from "next/navigation";

import { SignInForm } from "@/components/auth/sign-in-form";
import { getAuthState } from "@/lib/auth/session";

export default async function SignInPage() {
  const { user } = await getAuthState();

  if (user) {
    redirect("/markets");
  }

  return <SignInForm />;
}
