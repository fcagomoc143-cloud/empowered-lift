import React, { createContext, useContext, useState, useEffect } from 'react';

// Define the type for safety data
export interface SafetyData {
  color: string;
  label: string;
  score: number;
}

// Define the type for the context value
interface SafetyContextType {
  safetyData: SafetyData;
  updateSafetyData: (data: SafetyData) => void;
}

// Create the context with a default value
const SafetyContext = createContext<SafetyContextType>({
  safetyData: {
    color: 'bg-green-500',
    label: 'Safe',
    score: 85
  },
  updateSafetyData: () => {}
});

// Custom hook to use the safety context
export const useSafety = () => useContext(SafetyContext);

// Safety provider component
export const SafetyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [safetyData, setSafetyData] = useState<SafetyData>({
    color: 'bg-green-500',
    label: 'Safe',
    score: 85
  });

  // Function to update the safety data
  const updateSafetyData = (data: SafetyData) => {
    setSafetyData(data);
    
    // Store in localStorage for persistence
    localStorage.setItem('safetyData', JSON.stringify(data));
  };

  // Load safety data from localStorage on mount
  useEffect(() => {
    const storedData = localStorage.getItem('safetyData');
    if (storedData) {
      try {
        setSafetyData(JSON.parse(storedData));
      } catch (e) {
        console.error('Failed to parse safety data from localStorage');
      }
    }
  }, []);

  return (
    <SafetyContext.Provider value={{ safetyData, updateSafetyData }}>
      {children}
    </SafetyContext.Provider>
  );
};

export default SafetyProvider;