import { FC, useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Link, Unlink, ArrowUpDown } from "lucide-react";

interface LiftControlProps {
  leftValue: number;
  rightValue: number;
  onLeftChange: (value: number) => void;
  onRightChange: (value: number) => void;
  linked: boolean;
  onLinkChange: (linked: boolean) => void;
}

const LiftControl: FC<LiftControlProps> = ({
  leftValue,
  rightValue,
  onLeftChange,
  onRightChange,
  linked,
  onLinkChange,
}) => {
  // State for animations and micro-interactions
  const [leftFeedback, setLeftFeedback] = useState(false);
  const [rightFeedback, setRightFeedback] = useState(false);
  const [linkChangeFeedback, setLinkChangeFeedback] = useState(false);
  const [linkValue, setLinkValue] = useState(linked);
  
  // Animation variants for reuse
  const valueChangeAnimation = {
    initial: { scale: 1 },
    animate: { scale: [1, 1.15, 1] },
    transition: { duration: 0.4, ease: "easeInOut" }
  };
  
  const pulseAnimation = {
    initial: { opacity: 0.7 },
    animate: { opacity: [0.7, 1, 0.7] }, 
    transition: { duration: 0.5, repeat: 2, ease: "easeInOut" }
  };
  
  const handleLeftChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(event.target.value);
    onLeftChange(newValue);
    
    // Trigger left feedback animation
    setLeftFeedback(true);
    setTimeout(() => setLeftFeedback(false), 800);
    
    if (linked) {
      onRightChange(newValue);
      // Trigger right feedback animation with a slight delay
      setTimeout(() => {
        setRightFeedback(true);
        setTimeout(() => setRightFeedback(false), 800);
      }, 100);
    }
  };

  const handleRightChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(event.target.value);
    onRightChange(newValue);
    
    // Trigger right feedback animation
    setRightFeedback(true);
    setTimeout(() => setRightFeedback(false), 800);
    
    if (linked) {
      onLeftChange(newValue);
      // Trigger left feedback animation with a slight delay
      setTimeout(() => {
        setLeftFeedback(true);
        setTimeout(() => setLeftFeedback(false), 800);
      }, 100);
    }
  };

  const handleLinkToggle = (checked: boolean) => {
    // Show link change feedback
    setLinkChangeFeedback(true);
    setLinkValue(checked);
    setTimeout(() => setLinkChangeFeedback(false), 2000);
    
    onLinkChange(checked);
    if (checked) {
      // When linking, set right value to match left
      onRightChange(leftValue);
      
      // Show synchronized value feedback
      setTimeout(() => {
        setRightFeedback(true);
        setTimeout(() => setRightFeedback(false), 800);
      }, 300);
    }
  };

  // Calculate clip path for the fill path in SVG
  const calculateFillPath = (percentage: number) => {
    const fillPct = percentage / 100;
    const startAngle = Math.PI * (1 - fillPct);
    const endAngle = Math.PI * 2;
    
    // Calculate arc path
    const cx = 50;
    const cy = 50;
    const r = 45;
    
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    
    const largeArcFlag = endAngle - startAngle <= Math.PI ? 0 : 1;
    
    return `M ${cx},${cy} L ${x1},${y1} A ${r},${r} 0 ${largeArcFlag} 1 ${x2},${y2} Z`;
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-soft">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-heading text-xl">Lift Controls</h2>
        
        {/* Link/Unlink controls with animated feedback */}
        <div className="relative">
          <div className="flex items-center space-x-2">
            <Label htmlFor="link-controls" className="text-sm font-medium">
              {linked ? "Controls Linked" : "Link Controls"}
            </Label>
            <Switch
              id="link-controls"
              checked={linked}
              onCheckedChange={handleLinkToggle}
              className="data-[state=checked]:bg-pink-400"
            />
          </div>
          
          {/* Animated tooltip for link status change */}
          <AnimatePresence>
            {linkChangeFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute -bottom-8 right-0 bg-pink-100 px-2 py-1 rounded-md text-xs text-pink-700 whitespace-nowrap z-10"
              >
                {linkValue ? (
                  <div className="flex items-center space-x-1">
                    <Link size={12} />
                    <span>Settings synchronized</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1">
                    <Unlink size={12} />
                    <span>Independent control</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Animated connection line when linked */}
      {linked && (
        <motion.div 
          className="flex justify-center mb-4" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="px-3 py-1 bg-pink-50 rounded-full text-xs text-pink-700 flex items-center">
            <Link size={12} className="mr-1" />
            <span>Values will adjust together</span>
          </div>
        </motion.div>
      )}
      
      {/* Current Settings Visualization */}
      <div className="bg-pink-50 rounded-xl p-6 relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full bg-cover bg-center" style={{ 
            backgroundImage: `url('https://pixabay.com/get/gdb96b527a86ae6378f38cedee4e6a672764493fe95f818ed3e13ff0c6e1ea1726556c67f06fba737eb3a759fdf85013fd12698f5e349f1b1ad8467f7229b75d0_1280.jpg')` 
          }}></div>
        </div>
        
        <div className="relative z-10 flex flex-col sm:flex-row justify-center items-center gap-8">
          {/* Left breast visualization with animations */}
          <div className="text-center">
            <motion.div 
              className="relative inline-block"
              animate={leftFeedback ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.4 }}
            >
              <svg viewBox="0 0 100 100" width="100" height="100">
                <circle cx="50" cy="50" r="45" fill="#FDF2F7" stroke="#FBCDD8" strokeWidth="2" />
                <motion.path
                  d={calculateFillPath(leftValue)}
                  fill="#F8BBD0"
                  animate={{ fill: leftFeedback ? "#F06292" : "#F8BBD0" }}
                  transition={{ duration: 0.4 }}
                />
              </svg>
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                animate={leftFeedback ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                <span className="text-xl font-bold">{leftValue}%</span>
              </motion.div>
            </motion.div>
            <p className="mt-2 font-medium">Left</p>
          </div>
          
          {/* Right breast visualization with animations */}
          <div className="text-center">
            <motion.div 
              className="relative inline-block"
              animate={rightFeedback ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.4 }}
            >
              <svg viewBox="0 0 100 100" width="100" height="100">
                <circle cx="50" cy="50" r="45" fill="#FDF2F7" stroke="#FBCDD8" strokeWidth="2" />
                <motion.path
                  d={calculateFillPath(rightValue)}
                  fill="#F8BBD0"
                  animate={{ fill: rightFeedback ? "#F06292" : "#F8BBD0" }}
                  transition={{ duration: 0.4 }}
                />
              </svg>
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                animate={rightFeedback ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                <span className="text-xl font-bold">{rightValue}%</span>
              </motion.div>
            </motion.div>
            <p className="mt-2 font-medium">Right</p>
          </div>
        </div>
      </div>
      
      {/* Left breast control with animations */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <label htmlFor="leftSlider" className="font-medium">Left Lift (0-100%)</label>
          <motion.span 
            className="font-medium"
            animate={leftFeedback ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.4 }}
          >
            {leftValue}%
          </motion.span>
        </div>
        <div className="relative">
          <input
            type="range"
            id="leftSlider"
            className="slider w-full h-2 bg-pink-100 rounded-lg appearance-none cursor-pointer"
            min="0"
            max="100"
            step="10"
            value={leftValue}
            onChange={handleLeftChange}
            style={{
              background: `linear-gradient(to right, #EC407A ${leftValue}%, #F8BBD0 ${leftValue}%)`,
            }}
          />
          
          {/* Animated value marker */}
          <AnimatePresence>
            {leftFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute -bottom-8 text-xs bg-pink-100 rounded px-2 py-1 text-pink-700"
                style={{ left: `${leftValue}%`, transform: 'translateX(-50%)' }}
              >
                <div className="flex items-center space-x-1">
                  <ArrowUpDown size={10} />
                  <span>{leftValue}%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex justify-between mt-3 text-xs text-neutral-dark">
          <span>Low Support</span>
          <span>High Support</span>
        </div>
      </div>
      
      {/* Right breast control with animations */}
      <div>
        <div className="flex justify-between mb-2">
          <label htmlFor="rightSlider" className="font-medium">Right Lift (0-100%)</label>
          <motion.span 
            className="font-medium"
            animate={rightFeedback ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.4 }}
          >
            {rightValue}%
          </motion.span>
        </div>
        <div className="relative">
          <input
            type="range"
            id="rightSlider"
            className="slider w-full h-2 bg-pink-100 rounded-lg appearance-none cursor-pointer"
            min="0"
            max="100"
            step="10"
            value={rightValue}
            onChange={handleRightChange}
            style={{
              background: `linear-gradient(to right, #EC407A ${rightValue}%, #F8BBD0 ${rightValue}%)`,
            }}
          />
          
          {/* Animated value marker */}
          <AnimatePresence>
            {rightFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute -bottom-8 text-xs bg-pink-100 rounded px-2 py-1 text-pink-700"
                style={{ left: `${rightValue}%`, transform: 'translateX(-50%)' }}
              >
                <div className="flex items-center space-x-1">
                  <ArrowUpDown size={10} />
                  <span>{rightValue}%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex justify-between mt-3 text-xs text-neutral-dark">
          <span>Low Support</span>
          <span>High Support</span>
        </div>
      </div>
    </div>
  );
};

export default LiftControl;
