import React, { createContext, useContext, ReactNode } from 'react';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

interface Theme {
  name: string;
  displayName: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  backgroundType: 'cathedral' | 'heavenly' | 'stainedGlass' | 'nature';
  isPremium: boolean;
}

interface ThemeContextType {
  currentTheme: Theme | null;
  allThemes: Theme[];
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  currentTheme: null,
  allThemes: [],
  isLoading: true,
});

export const useTheme = () => useContext(ThemeContext);

interface ThemeProviderProps {
  children: ReactNode;
  userId: string;
}

export function ThemeProvider({ children, userId }: ThemeProviderProps) {
  const allThemes = useQuery(api.themes.getAllThemes) || [];
  const userSettings = useQuery(api.themes.getUserSettings, { userId });
  
  const currentTheme = allThemes.find(theme => theme.name === userSettings?.currentTheme) || allThemes[0];
  
  const isLoading = allThemes === undefined || userSettings === undefined;

  return (
    <ThemeContext.Provider value={{ currentTheme, allThemes, isLoading }}>
      {children}
    </ThemeContext.Provider>
  );
}