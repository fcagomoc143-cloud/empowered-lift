import { FC, useState } from "react";
import LiftControl from "./LiftControl";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface ManualModeProps {
  onPresetSaved: (preset: { name: string; leftLift: number; rightLift: number }) => void;
}

const ManualMode: FC<ManualModeProps> = ({ onPresetSaved }) => {
  const [leftLift, setLeftLift] = useState(50);
  const [rightLift, setRightLift] = useState(50);
  const [linked, setLinked] = useState(true);
  const [presetName, setPresetName] = useState("");
  const { toast } = useToast();

  const handleLeftChange = (value: number) => {
    setLeftLift(value);
  };

  const handleRightChange = (value: number) => {
    setRightLift(value);
  };

  const handleLinkChange = (value: boolean) => {
    setLinked(value);
  };

  const handleSavePreset = () => {
    if (!presetName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a preset name",
        variant: "destructive",
      });
      return;
    }

    const newPreset = {
      name: presetName,
      leftLift,
      rightLift,
    };

    onPresetSaved(newPreset);
    
    toast({
      title: "Preset Saved",
      description: `"${presetName}" saved with Left: ${leftLift}%, Right: ${rightLift}%`,
    });
    
    setPresetName("");
  };

  return (
    <div className="space-y-6">
      {/* Lift Controls */}
      <LiftControl
        leftValue={leftLift}
        rightValue={rightLift}
        onLeftChange={handleLeftChange}
        onRightChange={handleRightChange}
        linked={linked}
        onLinkChange={handleLinkChange}
      />

      {/* Save Preset Section */}
      <div className="bg-white p-6 rounded-2xl shadow-soft">
        <h2 className="font-heading text-xl mb-4">Save Current Settings</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="presetName" className="block mb-2 font-medium">Preset Name</label>
            <Input
              id="presetName"
              placeholder="e.g., My Comfortable Setting"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              className="w-full p-3 border border-neutral-medium rounded-xl focus:outline-none focus:border-primary"
            />
          </div>
          <Button
            onClick={handleSavePreset}
            className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 rounded-xl transition-colors"
          >
            Save Preset
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ManualMode;
