import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type AccessibilityContextType = {
  highContrastMode: boolean;
  toggleHighContrastMode: () => void;
  setHighContrastMode: (enabled: boolean) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  textToSpeech: boolean;
  setTextToSpeech: (enabled: boolean) => void;
  largeText: boolean;
  setLargeText: (enabled: boolean) => void;
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  // Read from localStorage on initial load
  const [highContrastMode, setHighContrastMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('highContrastMode');
      return saved === 'true' ? true : false;
    }
    return false;
  });

  const [fontSize, setFontSize] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('fontSize');
      return saved ? parseInt(saved, 10) : 100;
    }
    return 100;
  });

  const [textToSpeech, setTextToSpeech] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('textToSpeech');
      return saved === 'true' ? true : false;
    }
    return false;
  });

  const [largeText, setLargeText] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('largeText');
      return saved === 'true' ? true : false;
    }
    return false;
  });

  // Update localStorage when values change
  useEffect(() => {
    localStorage.setItem('highContrastMode', highContrastMode.toString());
    
    // Apply high contrast class to body for global styling
    if (highContrastMode) {
      document.body.classList.add('high-contrast-mode');
    } else {
      document.body.classList.remove('high-contrast-mode');
    }
  }, [highContrastMode]);

  useEffect(() => {
    localStorage.setItem('fontSize', fontSize.toString());
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('textToSpeech', textToSpeech.toString());
    // In a real implementation, this would initialize or disable a text-to-speech service
  }, [textToSpeech]);
  
  useEffect(() => {
    localStorage.setItem('largeText', largeText.toString());
    if (largeText) {
      document.body.classList.add('large-text');
    } else {
      document.body.classList.remove('large-text');
    }
  }, [largeText]);

  const toggleHighContrastMode = () => {
    setHighContrastMode(prev => !prev);
  };

  return (
    <AccessibilityContext.Provider 
      value={{ 
        highContrastMode, 
        toggleHighContrastMode, 
        setHighContrastMode,
        fontSize,
        setFontSize,
        textToSpeech,
        setTextToSpeech,
        largeText,
        setLargeText
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}