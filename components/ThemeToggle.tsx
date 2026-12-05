"use client";

/** Light/dark toggle. The pre-paint script in app/layout.tsx sets html[data-theme] first, so this only flips and persists it. */
export const THEME_COLORS = { dark: "#0A1210", light: "#F6F8F7" } as const;

export default function ThemeToggle() {
  const toggle = () => {
    const d = document.documentElement;
    d.classList.add("rr-theme-switching");
    const next = d.dataset.theme === "light" ? "dark" : "light";
    d.dataset.theme = next;
    d.style.colorScheme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[next]);
    try {
      localStorage.setItem("rr-theme", next);
    } catch {}
    requestAnimationFrame(() => {
      requestAnimationFrame(() => d.classList.remove("rr-theme-switching"));
    });
  };
  return (
    <button type="button" onClick={toggle} className="rr-theme" aria-label="Toggle light or dark theme" title="Toggle light / dark">
      <svg className="rr-i-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="rr-i-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
