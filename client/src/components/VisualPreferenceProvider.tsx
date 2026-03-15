import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type VisualMode = 'vibrant' | 'elegant' | 'classic' | 'comfort';

export interface VisualPreferences {
  mode: VisualMode;
  animationSpeed: number;
  particleDensity: number;
  colorIntensity: number;
  threeDIntensity: number;
  contrastLevel: number;
  fontSize: number;
}

interface VisualPreferenceContextType {
  preferences: VisualPreferences;
  setMode: (mode: VisualMode) => void;
  getThemeConfig: () => ThemeConfig;
}

interface ThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  animations: {
    duration: number;
    easing: string;
    reduce: boolean;
  };
  effects: {
    blur: number;
    glow: number;
    particles: boolean;
    shadows: boolean;
  };
}

const defaultPreferences: VisualPreferences = {
  mode: 'elegant',
  animationSpeed: 1,
  particleDensity: 1,
  colorIntensity: 1,
  threeDIntensity: 1,
  contrastLevel: 1,
  fontSize: 1
};

const VisualPreferenceContext = createContext<VisualPreferenceContextType | undefined>(undefined);

export const useVisualPreferences = () => {
  const context = useContext(VisualPreferenceContext);
  if (!context) {
    throw new Error('useVisualPreferences must be used within a VisualPreferenceProvider');
  }
  return context;
};

const modeConfigs: Record<VisualMode, VisualPreferences> = {
  vibrant: {
    mode: 'vibrant',
    animationSpeed: 1.5,
    particleDensity: 2,
    colorIntensity: 1.3,
    threeDIntensity: 1.5,
    contrastLevel: 1.2,
    fontSize: 1
  },
  elegant: {
    mode: 'elegant',
    animationSpeed: 1,
    particleDensity: 1,
    colorIntensity: 1,
    threeDIntensity: 1,
    contrastLevel: 1,
    fontSize: 1
  },
  classic: {
    mode: 'classic',
    animationSpeed: 0.7,
    particleDensity: 0.6,
    colorIntensity: 0.8,
    threeDIntensity: 0.7,
    contrastLevel: 1.1,
    fontSize: 1.1
  },
  comfort: {
    mode: 'comfort',
    animationSpeed: 0.5,
    particleDensity: 0.3,
    colorIntensity: 0.6,
    threeDIntensity: 0.4,
    contrastLevel: 1.4,
    fontSize: 1.3
  }
};

const themeConfigs: Record<VisualMode, ThemeConfig> = {
  vibrant: {
    colors: {
      primary: '#FF1493',
      secondary: '#00FFFF',
      accent: '#FFD700',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    animations: {
      duration: 0.4,
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      reduce: false
    },
    effects: {
      blur: 20,
      glow: 30,
      particles: true,
      shadows: true
    }
  },
  elegant: {
    colors: {
      primary: '#FF69B4',
      secondary: '#9932CC',
      accent: '#FFD700',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
    },
    animations: {
      duration: 0.6,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      reduce: false
    },
    effects: {
      blur: 15,
      glow: 20,
      particles: true,
      shadows: true
    }
  },
  classic: {
    colors: {
      primary: '#DB7093',
      secondary: '#8A2BE2',
      accent: '#DAA520',
      background: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
    },
    animations: {
      duration: 0.8,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      reduce: false
    },
    effects: {
      blur: 10,
      glow: 15,
      particles: true,
      shadows: false
    }
  },
  comfort: {
    colors: {
      primary: '#CD5C5C',
      secondary: '#6A5ACD',
      accent: '#B8860B',
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    },
    animations: {
      duration: 1.2,
      easing: 'ease-in-out',
      reduce: true
    },
    effects: {
      blur: 5,
      glow: 8,
      particles: false,
      shadows: false
    }
  }
};

interface VisualPreferenceProviderProps {
  children: ReactNode;
}

export const VisualPreferenceProvider = ({ children }: VisualPreferenceProviderProps) => {
  const [preferences, setPreferences] = useState<VisualPreferences>(() => {
    const saved = localStorage.getItem('empowerLift_visualPreferences');
    return saved ? JSON.parse(saved) : defaultPreferences;
  });

  useEffect(() => {
    localStorage.setItem('empowerLift_visualPreferences', JSON.stringify(preferences));
    
    // Apply CSS custom properties for global theming
    const theme = themeConfigs[preferences.mode];
    const root = document.documentElement;
    
    root.style.setProperty('--primary-color', theme.colors.primary);
    root.style.setProperty('--secondary-color', theme.colors.secondary);
    root.style.setProperty('--accent-color', theme.colors.accent);
    root.style.setProperty('--animation-duration', `${theme.animations.duration}s`);
    root.style.setProperty('--animation-easing', theme.animations.easing);
    root.style.setProperty('--blur-intensity', `${theme.effects.blur}px`);
    root.style.setProperty('--glow-intensity', `${theme.effects.glow}px`);
    root.style.setProperty('--font-scale', preferences.fontSize.toString());
    
    // Apply motion preferences
    if (theme.animations.reduce) {
      root.style.setProperty('--animation-duration', '0.1s');
    }
  }, [preferences]);

  const setMode = (mode: VisualMode) => {
    setPreferences(modeConfigs[mode]);
  };

  const getThemeConfig = () => themeConfigs[preferences.mode];

  return (
    <VisualPreferenceContext.Provider value={{ preferences, setMode, getThemeConfig }}>
      {children}
    </VisualPreferenceContext.Provider>
  );
};

// Hook for applying mode-specific styles
export const useAdaptiveStyles = () => {
  const { preferences, getThemeConfig } = useVisualPreferences();
  
  const getAnimationDuration = (baseDuration: number = 1) => {
    return baseDuration / preferences.animationSpeed;
  };
  
  const getParticleCount = (baseCount: number = 100) => {
    return Math.floor(baseCount * preferences.particleDensity);
  };
  
  const getColorIntensity = (baseColor: string) => {
    // Adjust color saturation based on intensity preference
    return baseColor; // Would implement color manipulation here
  };
  
  const get3DScale = (baseScale: number = 1) => {
    return baseScale * preferences.threeDIntensity;
  };

  return {
    preferences,
    getThemeConfig,
    getAnimationDuration,
    getParticleCount,
    getColorIntensity,
    get3DScale
  };
};