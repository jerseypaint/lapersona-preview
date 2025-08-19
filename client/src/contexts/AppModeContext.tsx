import { createContext, useContext, useState, ReactNode } from 'react';

export type AppMode = 'creator' | 'subscriber' | 'admin';

interface AppModeContextType {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  isCreatorMode: boolean;
  isSubscriberMode: boolean;
  isAdminMode: boolean;
}

const AppModeContext = createContext<AppModeContextType | undefined>(undefined);

interface AppModeProviderProps {
  children: ReactNode;
}

export function AppModeProvider({ children }: AppModeProviderProps) {
  const [mode, setMode] = useState<AppMode>('creator');

  const value = {
    mode,
    setMode,
    isCreatorMode: mode === 'creator',
    isSubscriberMode: mode === 'subscriber',
    isAdminMode: mode === 'admin',
  };

  return (
    <AppModeContext.Provider value={value}>
      {children}
    </AppModeContext.Provider>
  );
}

export function useAppMode() {
  const context = useContext(AppModeContext);
  if (context === undefined) {
    throw new Error('useAppMode must be used within an AppModeProvider');
  }
  return context;
}