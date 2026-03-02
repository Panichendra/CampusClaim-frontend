import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

// Define themes
export const themes = {
  dark: {
    name: 'Dark',
    primaryBg: '#111827',
    secondaryBg: '#1f2937',
    tertiaryBg: '#374151',
    textPrimary: '#f9fafb',
    textSecondary: '#d1d5db',
    textTertiary: '#9ca3af',
    borderColor: '#374151',
    cardBg: '#1f2937',
  },
  white: {
    name: 'Light',
    primaryBg: '#ffffff',
    secondaryBg: '#f9fafb',
    tertiaryBg: '#f3f4f6',
    textPrimary: '#111827',
    textSecondary: '#4b5563',
    textTertiary: '#9ca3af',
    borderColor: '#e5e7eb',
    cardBg: '#ffffff',
  },
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('dark');
  const [isMounted, setIsMounted] = useState(false);

  // Initialize on mount
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved && themes[saved]) {
      setCurrentTheme(saved);
      applyTheme(saved);
    }
    setIsMounted(true);
  }, []);

  const applyTheme = (themeName) => {
    const theme = themes[themeName];
    const root = document.documentElement;
    
    root.style.setProperty('--bg-primary', theme.primaryBg);
    root.style.setProperty('--bg-secondary', theme.secondaryBg);
    root.style.setProperty('--bg-tertiary', theme.tertiaryBg);
    root.style.setProperty('--text-primary', theme.textPrimary);
    root.style.setProperty('--text-secondary', theme.textSecondary);
    root.style.setProperty('--text-tertiary', theme.textTertiary);
    root.style.setProperty('--border-color', theme.borderColor);
    root.style.setProperty('--card-bg', theme.cardBg);
  };

  const switchTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      localStorage.setItem('theme', themeName);
      applyTheme(themeName);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, switchTheme, theme: themes[currentTheme] }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
