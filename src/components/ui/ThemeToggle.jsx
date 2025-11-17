export function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-2 rounded-md border bg-white/10 hover:bg-white/20 dark:bg-black/20 dark:hover:bg-black/40 transition"
    >
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
