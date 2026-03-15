import React from 'react';
import { Button } from '@/components/ui/button';
import { TrendingUp } from 'lucide-react';

interface VoteTrendButtonProps {
  reportId: number;
  reportType: 'boogeyman' | 'good-guys';
  onToggle: (id: number, type: 'boogeyman' | 'good-guys') => void;
  showingTrends: boolean;
}

const VoteTrendButton: React.FC<VoteTrendButtonProps> = ({ 
  reportId, 
  reportType, 
  onToggle,
  showingTrends
}) => {
  const colorClass = reportType === 'good-guys' 
    ? 'text-green-600 hover:bg-green-50' 
    : 'text-purple-600 hover:bg-purple-50';
  
  return (
    <Button
      variant="ghost"
      size="sm"
      className={`h-8 px-2 text-xs ${colorClass} flex items-center`}
      onClick={() => onToggle(reportId, reportType)}
    >
      <TrendingUp className="h-4 w-4 mr-1" />
      <span>{showingTrends ? 'Hide Trends' : 'Vote Trends'}</span>
    </Button>
  );
};

export default VoteTrendButton;