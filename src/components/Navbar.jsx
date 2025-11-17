import { motion } from "framer-motion";
import { ThemeToggle } from "./ui/ThemeToggle";
import { useTheme } from "../hooks/useTheme";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 w-full backdrop-blur-lg bg-white/30 dark:bg-black/30 shadow z-50"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="font-bold text-xl">Bharath.dev</a>

        <div className="hidden md:flex gap-6 items-center text-lg">
          <a href="#about" className="hover:text-indigo-500">About</a>
          <a href="#skills" className="hover:text-indigo-500">Skills</a>
          <a href="#projects" className="hover:text-indigo-500">Projects</a>
          <a href="#contact" className="hover:text-indigo-500">Contact</a>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </motion.nav>
  );
}
