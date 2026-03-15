import { FC } from "react";
import { motion } from "framer-motion";

interface PresetCardProps {
  name: string;
  description: string;
  colorClass?: string;
  onClick: () => void;
}

const PresetCard: FC<PresetCardProps> = ({ 
  name, 
  description, 
  colorClass = "bg-secondary-light", 
  onClick 
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`preset-card ${colorClass} bg-opacity-30 rounded-xl p-4 cursor-pointer transition-all hover:bg-opacity-50`}
      onClick={onClick}
    >
      <div className="font-medium">{name}</div>
      <div className="text-sm text-neutral-dark">{description}</div>
    </motion.div>
  );
};

export default PresetCard;
