import React, { createContext, useState, useEffect } from 'react';

export const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize on mount
  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      const darkMode = JSON.parse(saved);
      setIsDark(darkMode);
      applyDarkMode(darkMode);
    }
    setIsMounted(true);
  }, []);

  const applyDarkMode = (isDarkMode) => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
      console.log('Dark mode enabled');
    } else {
      html.classList.remove('dark');
      console.log('Dark mode disabled');
    }
  };

  // Update when isDark changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('darkMode', JSON.stringify(isDark));
      applyDarkMode(isDark);
    }
  }, [isDark, isMounted]);

  const toggleDarkMode = () => {
    console.log('Toggle clicked, current isDark:', isDark);
    setIsDark(prev => !prev);
  };

  return (
    <DarkModeContext.Provider value={{ isDark, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => {
  const context = React.useContext(DarkModeContext);
  if (!context) {
    throw new Error('useDarkMode must be used within DarkModeProvider');
  }
  return context;
};
