import { useEffect, useState } from 'react';
import { DEFAULT_APPEARANCE, type ThemeMode } from '../appearance';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('labcore-theme');
    return saved === 'dark' || saved === 'light' ? saved : DEFAULT_APPEARANCE.theme;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('labcore-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return { theme, setTheme, toggleTheme };
}
