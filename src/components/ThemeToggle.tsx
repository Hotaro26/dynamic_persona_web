import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved as 'light' | 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    const currentAccent = localStorage.getItem('accent');
    if (newTheme === 'light' && (!currentAccent || currentAccent.toLowerCase() === '#ffffff')) {
      localStorage.setItem('accent', '#495057');
    } else if (newTheme === 'dark' && (!currentAccent || currentAccent.toLowerCase() === '#495057' || currentAccent.toLowerCase() === '#1a1a1a')) {
      localStorage.setItem('accent', '#ffffff');
    }
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    window.location.reload();
  };

  return (
    <motion.button 
      onClick={toggle}
      whileHover={{ scale: 1.1, color: 'var(--accent)' }}
      whileTap={{ scale: 0.95 }}
      className="cursor-target"
      style={{ 
        background: 'transparent',
        border: 'none',
        color: 'var(--text-primary)',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'color 0.2s ease',
        padding: '8px'
      }}
      title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      aria-label={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
    >
      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </motion.button>
  );
};
