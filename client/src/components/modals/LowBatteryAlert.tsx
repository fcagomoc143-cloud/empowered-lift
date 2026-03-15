import { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BatteryLow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogFooter } from "@/components/ui/dialog";

interface LowBatteryAlertProps {
  isOpen: boolean;
  onDismiss: () => void;
  onRemindLater: () => void;
  batteryLevel: number;
}

const LowBatteryAlert: FC<LowBatteryAlertProps> = ({
  isOpen,
  onDismiss,
  onRemindLater,
  batteryLevel
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onDismiss}>
      <DialogContent className="bg-white rounded-2xl p-6 w-11/12 max-w-md shadow-lg">
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive bg-opacity-10 text-destructive mb-4">
            <BatteryLow className="h-8 w-8" />
          </div>
          <DialogTitle className="font-heading text-xl font-medium">Low Battery</DialogTitle>
          <p className="text-neutral-dark mt-2">
            Your MagBra battery is at {batteryLevel}%. Please charge soon to maintain functionality.
          </p>
        </div>
        <DialogFooter className="flex gap-3 mt-6">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onDismiss}
          >
            Dismiss
          </Button>
          <Button
            variant="destructive"
            className="flex-1"
            onClick={onRemindLater}
          >
            Remind Later
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default LowBatteryAlert;
