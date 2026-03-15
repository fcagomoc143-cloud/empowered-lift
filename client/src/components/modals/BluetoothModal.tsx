import { FC } from "react";
import { motion } from "framer-motion";
import { Bluetooth } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useBluetooth } from "@/hooks/useBluetooth";

interface BluetoothModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BluetoothModal: FC<BluetoothModalProps> = ({ isOpen, onClose }) => {
  const { deviceName, lastConnected, connect, isConnecting } = useBluetooth();

  const handleConnect = async () => {
    const success = await connect();
    if (success) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white rounded-2xl p-6 w-11/12 max-w-md shadow-lg">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-info bg-opacity-10 text-info mb-4">
            <Bluetooth className="h-8 w-8" />
          </div>
          <DialogTitle className="font-heading text-xl font-medium">Connect Your MagBra</DialogTitle>
          <p className="text-neutral-dark mt-2">Please ensure your MagBra is powered on and within range.</p>
        </div>
        
        <div className="border border-neutral-light rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{deviceName}</div>
              <div className="text-sm text-neutral-dark">Last connected {lastConnected}</div>
            </div>
            <Button
              onClick={handleConnect}
              disabled={isConnecting}
              className="bg-primary hover:bg-primary-dark text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              {isConnecting ? "Connecting..." : "Connect"}
            </Button>
          </div>
        </div>
        
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full"
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BluetoothModal;
