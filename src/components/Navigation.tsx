"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDarkMode =
      localStorage.getItem("darkMode") === "true" ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    localStorage.setItem("darkMode", String(newDarkMode));

    if (newDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              M
            </div>
            <span className="font-bold text-lg hidden sm:inline text-foreground">
              Mara
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-foreground hover:text-primary transition font-medium"
            >
              Inicio
            </Link>
            <Link
              href="/mentoria"
              className="text-foreground hover:text-primary transition font-medium"
            >
              Mentoría
            </Link>
            <Link
              href="/empresas"
              className="text-foreground hover:text-primary transition font-medium"
            >
              Empresas
            </Link>
            <Link
              href="/libro"
              className="text-foreground hover:text-primary transition font-medium"
            >
              El Libro
            </Link>
          </div>

          {/* CTA Button and Dark Mode Toggle */}
          <div className="hidden md:flex items-center gap-4">
            {mounted && (
              <button
                onClick={toggleDarkMode}
                className="p-2 hover:bg-muted rounded-lg transition text-foreground"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}
            <Link
              href="/agenda"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition font-semibold"
            >
              Agendar
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <Link
              href="/"
              className="text-foreground hover:text-primary transition py-2 font-medium"
            >
              Inicio
            </Link>
            <Link
              href="/mentoria"
              className="text-foreground hover:text-primary transition py-2 font-medium"
            >
              Mentoría
            </Link>
            <Link
              href="/empresas"
              className="text-foreground hover:text-primary transition py-2 font-medium"
            >
              Empresas
            </Link>
            <Link
              href="/libro"
              className="text-foreground hover:text-primary transition py-2 font-medium"
            >
              El Libro
            </Link>
            <div className="flex items-center gap-2">
              {mounted && (
                <button
                  onClick={toggleDarkMode}
                  className="p-2 hover:bg-muted rounded-lg transition text-foreground"
                  aria-label="Toggle dark mode"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              )}
              <Link
                href="/agenda"
                className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition flex-1 text-center font-semibold"
              >
                Agendar
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
