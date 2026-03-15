import { FC } from "react";
import { useBluetooth } from "@/hooks/useBluetooth";

interface ConnectionStatusProps {
  onClick: () => void;
}

const ConnectionStatus: FC<ConnectionStatusProps> = ({ onClick }) => {
  const { isConnected } = useBluetooth();

  return (
    <div 
      onClick={onClick}
      className={`${isConnected ? 'bg-info bg-opacity-10' : 'bg-destructive bg-opacity-10'} py-2 px-4 flex items-center justify-center cursor-pointer`}
    >
      <span className={`inline-block h-3 w-3 rounded-full ${isConnected ? 'bg-info' : 'bg-destructive'} mr-2 connection-dot`}></span>
      <span className={`text-sm ${isConnected ? 'text-info' : 'text-destructive'}`}>
        {isConnected ? 'Connected to MagBra Device' : 'Disconnected - Tap to reconnect'}
      </span>
    </div>
  );
};

export default ConnectionStatus;
