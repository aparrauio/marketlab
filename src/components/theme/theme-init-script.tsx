const themeInitScript = `
(() => {
  const storageKey = "marketlab-theme";
  const stored = localStorage.getItem(storageKey);
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = stored === "dark" || (stored !== "light" && systemDark);
  document.documentElement.classList.toggle("dark", resolved);
})();
`;

export function ThemeInitScript() {
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: static theme bootstrap script with no user input
    <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
  );
}
