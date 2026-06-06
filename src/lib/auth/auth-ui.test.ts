import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

describe("auth-aware header", () => {
  it("renders signed-out actions in the header auth component", () => {
    const headerAuth = readFileSync(
      path.join(root, "components/marketlab/header-auth.tsx"),
      "utf8",
    );

    expect(headerAuth).toContain('href="/auth/sign-in"');
    expect(headerAuth).toContain('href="/auth/sign-up"');
    expect(headerAuth).toContain("Sign in");
    expect(headerAuth).toContain("Sign up");
  });

  it("renders signed-in balance and sign-out actions", () => {
    const headerAuth = readFileSync(
      path.join(root, "components/marketlab/header-auth.tsx"),
      "utf8",
    );

    expect(headerAuth).toContain("formatFakeBalance");
    expect(headerAuth).toContain("SignOutButton");
    expect(headerAuth).toContain("Unavailable");
  });

  it("keeps theme toggle in the header", () => {
    const header = readFileSync(
      path.join(root, "components/marketlab/header.tsx"),
      "utf8",
    );

    expect(header).toContain("ThemeToggle");
    expect(header).toContain("HeaderAuth");
  });

  it("passes signup metadata for profile creation", () => {
    const actions = readFileSync(
      path.join(root, "app/auth/actions.ts"),
      "utf8",
    );

    expect(actions).toContain("first_name");
    expect(actions).toContain("last_name");
    expect(actions).toContain("needsEmailConfirmation");
  });

  it("shows check-your-email state after signup without a session", () => {
    const signUpForm = readFileSync(
      path.join(root, "components/auth/sign-up-form.tsx"),
      "utf8",
    );

    expect(signUpForm).toContain("Check your email");
    expect(signUpForm).toContain("needsEmailConfirmation");
  });

  it("loads auth state in the app shell", () => {
    const appShell = readFileSync(
      path.join(root, "components/marketlab/app-shell.tsx"),
      "utf8",
    );

    expect(appShell).toContain("getAuthState");
    expect(appShell).toContain("profile={profile}");
  });
});
