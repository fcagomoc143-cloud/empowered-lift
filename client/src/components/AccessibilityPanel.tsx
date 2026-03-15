import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAccessibility } from '@/lib/AccessibilityContext';
import { 
  Sun, Moon, ZoomIn, Volume2, Type, 
  Move, MousePointer, Eye, MessageSquare, 
  Accessibility, Monitor, PanelLeft
} from 'lucide-react';

const AccessibilityPanel: React.FC = () => {
  const { 
    highContrastMode, 
    setHighContrastMode,
    fontSize,
    setFontSize,
    textToSpeech,
    setTextToSpeech
  } = useAccessibility();
  
  const [textSize, setTextSize] = React.useState([fontSize]);
  const [simplifiedNavigation, setSimplifiedNavigation] = React.useState(false);
  const [colorBlindMode, setColorBlindMode] = React.useState<string>("none");
  const [voiceSpeed, setVoiceSpeed] = React.useState([100]);
  const [screenReader, setScreenReader] = React.useState(textToSpeech);
  const [motionReduced, setMotionReduced] = React.useState(false);
  const [keyboardNavigation, setKeyboardNavigation] = React.useState(false);
  
  // Update context when slider changes complete
  React.useEffect(() => {
    setFontSize(textSize[0]);
  }, [textSize, setFontSize]);
  
  // Update context when screen reader changes
  React.useEffect(() => {
    setTextToSpeech(screenReader);
  }, [screenReader, setTextToSpeech]);
  
  // Apply body classes for motion reduction
  React.useEffect(() => {
    if (motionReduced) {
      document.body.classList.add('motion-reduced');
    } else {
      document.body.classList.remove('motion-reduced');
    }
  }, [motionReduced]);
  
  // Apply color blind modes
  React.useEffect(() => {
    // Remove all color blind modes first
    document.body.classList.remove(
      'protanopia', 'deuteranopia', 'tritanopia', 'achromatopsia'
    );
    
    // Apply selected mode if any
    if (colorBlindMode) {
      document.body.classList.add(colorBlindMode);
    }
  }, [colorBlindMode]);
  
  // Apply simplified navigation
  React.useEffect(() => {
    if (simplifiedNavigation) {
      document.body.classList.add('simplified-nav');
    } else {
      document.body.classList.remove('simplified-nav');
    }
  }, [simplifiedNavigation]);
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Accessibility className="mr-2 h-5 w-5" />
          Accessibility Settings
        </CardTitle>
        <CardDescription>
          Customize your experience to improve accessibility
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Display section */}
        <div>
          <h3 className="text-lg font-medium mb-4 flex items-center">
            <Monitor className="mr-2 h-4 w-4" />
            Display Settings
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="high-contrast" className="font-medium">High Contrast Mode</Label>
                <p className="text-sm text-gray-500">Enhances text visibility</p>
              </div>
              <Switch 
                id="high-contrast" 
                checked={highContrastMode} 
                onCheckedChange={setHighContrastMode}
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <Label htmlFor="text-size" className="font-medium">Text Size</Label>
                <span className="text-sm">{textSize[0]}%</span>
              </div>
              <Slider
                id="text-size"
                value={textSize}
                onValueChange={setTextSize}
                min={75}
                max={150}
                step={5}
              />
              <div className="flex justify-between mt-1 text-sm text-gray-500">
                <span>Smaller</span>
                <span>Default</span>
                <span>Larger</span>
              </div>
            </div>
            
            <div>
              <Label htmlFor="color-blind-mode" className="font-medium mb-2 block">Color Blind Mode</Label>
              <Select value={colorBlindMode || ""} onValueChange={setColorBlindMode}>
                <SelectTrigger id="color-blind-mode">
                  <SelectValue placeholder="Select a color blind mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="protanopia">Protanopia (Red-Blind)</SelectItem>
                  <SelectItem value="deuteranopia">Deuteranopia (Green-Blind)</SelectItem>
                  <SelectItem value="tritanopia">Tritanopia (Blue-Blind)</SelectItem>
                  <SelectItem value="achromatopsia">Achromatopsia (Monochrome)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="reduce-motion" className="font-medium">Reduce Motion</Label>
                <p className="text-sm text-gray-500">Minimizes animations</p>
              </div>
              <Switch 
                id="reduce-motion" 
                checked={motionReduced} 
                onCheckedChange={setMotionReduced}
              />
            </div>
          </div>
        </div>
        
        {/* Reading and audio section */}
        <div>
          <h3 className="text-lg font-medium mb-4 flex items-center">
            <MessageSquare className="mr-2 h-4 w-4" />
            Reading and Audio
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="screen-reader" className="font-medium">Screen Reader Support</Label>
                <p className="text-sm text-gray-500">Enhances compatibility with screen readers</p>
              </div>
              <Switch 
                id="screen-reader" 
                checked={screenReader} 
                onCheckedChange={setScreenReader}
              />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <Label htmlFor="voice-speed" className="font-medium">Voice Speed</Label>
                <span className="text-sm">{voiceSpeed[0]}%</span>
              </div>
              <Slider
                id="voice-speed"
                value={voiceSpeed}
                onValueChange={setVoiceSpeed}
                min={50}
                max={200}
                step={10}
                disabled={!screenReader}
              />
              <div className="flex justify-between mt-1 text-sm text-gray-500">
                <span>Slower</span>
                <span>Normal</span>
                <span>Faster</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Navigation section */}
        <div>
          <h3 className="text-lg font-medium mb-4 flex items-center">
            <PanelLeft className="mr-2 h-4 w-4" />
            Navigation and Controls
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="simplified-nav" className="font-medium">Simplified Navigation</Label>
                <p className="text-sm text-gray-500">Reduces complex menus</p>
              </div>
              <Switch 
                id="simplified-nav" 
                checked={simplifiedNavigation} 
                onCheckedChange={setSimplifiedNavigation}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="keyboard-nav" className="font-medium">Keyboard Navigation</Label>
                <p className="text-sm text-gray-500">Navigate using keyboard shortcuts</p>
              </div>
              <Switch 
                id="keyboard-nav" 
                checked={keyboardNavigation} 
                onCheckedChange={setKeyboardNavigation}
              />
            </div>
          </div>
        </div>
        
        {/* Quick toggles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <Button 
            variant={highContrastMode ? "default" : "outline"} 
            size="sm" 
            className="w-full justify-start" 
            onClick={() => setHighContrastMode(!highContrastMode)}
          >
            <Eye className="mr-2 h-4 w-4" />
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">
              {highContrastMode ? "Disable" : "Enable"} Contrast
            </span>
          </Button>
          
          <Button 
            variant={textSize[0] > 100 ? "default" : "outline"} 
            size="sm" 
            className="w-full justify-start" 
            onClick={() => setTextSize(textSize[0] > 100 ? [100] : [125])}
          >
            <Type className="mr-2 h-4 w-4" />
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">
              {textSize[0] > 100 ? "Normal" : "Larger"} Text
            </span>
          </Button>
          
          <Button 
            variant={screenReader ? "default" : "outline"} 
            size="sm" 
            className="w-full justify-start" 
            onClick={() => setScreenReader(!screenReader)}
          >
            <Volume2 className="mr-2 h-4 w-4" />
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">
              {screenReader ? "Disable" : "Enable"} Audio
            </span>
          </Button>
          
          <Button 
            variant={motionReduced ? "default" : "outline"} 
            size="sm" 
            className="w-full justify-start" 
            onClick={() => setMotionReduced(!motionReduced)}
          >
            <Move className="mr-2 h-4 w-4" />
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">
              {motionReduced ? "Allow" : "Reduce"} Motion
            </span>
          </Button>
        </div>
        
        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={() => {
            setHighContrastMode(false);
            setTextSize([100]);
            setScreenReader(false);
            setMotionReduced(false);
            setColorBlindMode("none");
            setSimplifiedNavigation(false);
            setKeyboardNavigation(false);
            setVoiceSpeed([100]);
          }}>
            Reset All
          </Button>
          
          <Button>
            Save Settings
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AccessibilityPanel;