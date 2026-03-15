import React from 'react';
import { useAccessibility } from '@/lib/AccessibilityContext';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface AccessibilityToggleProps {
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'button' | 'switch';
  className?: string;
}

const AccessibilityToggle: React.FC<AccessibilityToggleProps> = ({ 
  showLabel = true, 
  size = 'md',
  variant = 'button',
  className = '' 
}) => {
  const { highContrastMode, toggleHighContrastMode } = useAccessibility();

  // Button sizes
  const buttonSizes = {
    sm: 'h-7 text-xs px-2',
    md: 'h-9 text-sm px-3',
    lg: 'h-10 text-base px-4'
  };

  if (variant === 'switch') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {showLabel && (
          <Label htmlFor="high-contrast-mode" className="text-sm font-medium">
            High Contrast
          </Label>
        )}
        <Switch
          id="high-contrast-mode"
          checked={highContrastMode}
          onCheckedChange={toggleHighContrastMode}
        />
      </div>
    );
  }

  return (
    <Button
      onClick={toggleHighContrastMode}
      className={`${buttonSizes[size]} ${
        highContrastMode 
          ? 'bg-yellow-500 text-black border-2 border-black' 
          : 'bg-gray-100 text-gray-700 border border-gray-200'
      } ${className}`}
      title="Toggle high contrast mode"
      type="button"
      variant="outline"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-4 w-4 mr-1" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" 
        />
      </svg>
      {showLabel && (highContrastMode ? 'Standard' : 'High Contrast')}
    </Button>
  );
};

export default AccessibilityToggle;