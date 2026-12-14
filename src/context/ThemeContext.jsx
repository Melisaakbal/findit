// THEME CONTEXT — owner: Melisa.
// Context + useReducer. The theme is saved in localStorage and
// applied as the "dark" class on the body element.
import { createContext, useContext, useEffect, useReducer } from 'react';

const ThemeContext = createContext(null);

function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE':
      return state === 'light' ? 'dark' : 'light';
    default:
      return state;
  }
}

function getSavedTheme() {
  return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, dispatch] = useReducer(themeReducer, 'light', getSavedTheme);

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    dispatch({ type: 'TOGGLE' });
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}