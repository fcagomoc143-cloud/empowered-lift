import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Check, Download, AlertCircle, ArrowUpCircle, X } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { format } from 'date-fns';

interface FirmwareVersion {
  version: string;
  releaseDate: string;
  releaseNotes: string[];
  fileSize: number; // in KB
  downloadUrl: string;
  isCritical: boolean;
}

interface FirmwareUpdateStatus {
  isUpdateAvailable: boolean;
  currentVersion: string;
  latestVersion: string;
  updateInfo?: FirmwareVersion;
  lastChecked: Date;
}

interface FirmwareUpdateProgress {
  deviceId: number;
  status: 'idle' | 'downloading' | 'installing' | 'verifying' | 'complete' | 'failed';
  progress: number; // 0-100
  startTime?: Date;
  endTime?: Date;
  errorMessage?: string;
}

const FirmwareUpdate: React.FC = () => {
  const [deviceId, setDeviceId] = useState<number | null>(null);
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false);
  const [updateInProgress, setUpdateInProgress] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch device info to get device ID
  const deviceQuery = useQuery({
    queryKey: ['/api/device'],
    queryFn: async () => {
      const response = await fetch('/api/device');
      if (!response.ok) {
        throw new Error('Failed to fetch device');
      }
      return response.json();
    },
  });

  // Once we have the device ID, set it in state
  useEffect(() => {
    if (deviceQuery.data && deviceQuery.data.id) {
      setDeviceId(deviceQuery.data.id);
    }
  }, [deviceQuery.data]);

  // Query firmware update status
  const firmwareStatusQuery = useQuery({
    queryKey: ['/api/firmware', deviceId, 'check'],
    queryFn: async () => {
      if (!deviceId) return null;
      const response = await fetch(`/api/firmware/${deviceId}/check`);
      if (!response.ok) {
        throw new Error('Failed to check firmware status');
      }
      return response.json() as Promise<FirmwareUpdateStatus>;
    },
    enabled: !!deviceId,
    refetchInterval: updateInProgress ? 0 : 1000 * 60 * 60, // Refetch every hour if not updating
  });

  // Query update progress when an update is in progress
  const updateProgressQuery = useQuery({
    queryKey: ['/api/firmware', deviceId, 'progress'],
    queryFn: async () => {
      if (!deviceId) return null;
      const response = await fetch(`/api/firmware/${deviceId}/progress`);
      if (!response.ok) {
        if (response.status === 404) {
          // No update in progress is a valid state
          return null;
        }
        throw new Error('Failed to fetch update progress');
      }
      return response.json() as Promise<FirmwareUpdateProgress>;
    },
    enabled: !!deviceId && updateInProgress,
    refetchInterval: updateInProgress ? 1000 : false, // Poll every second during update
  });

  // Query firmware update history
  const firmwareHistoryQuery = useQuery({
    queryKey: ['/api/firmware', deviceId, 'history'],
    queryFn: async () => {
      if (!deviceId) return [];
      const response = await fetch(`/api/firmware/${deviceId}/history`);
      if (!response.ok) {
        throw new Error('Failed to fetch firmware history');
      }
      return response.json() as Promise<FirmwareVersion[]>;
    },
    enabled: !!deviceId && isHistoryDialogOpen,
  });

  // Start firmware update mutation
  const startUpdateMutation = useMutation({
    mutationFn: async () => {
      if (!deviceId) throw new Error('Device ID not available');
      return apiRequest(`/api/firmware/${deviceId}/update`, {
        method: 'POST',
        data: {}, // Changed from body to data to match the API request interface
      });
    },
    onSuccess: () => {
      setUpdateInProgress(true);
      setIsUpdateDialogOpen(false);
      toast({
        title: 'Firmware update started',
        description: 'The update process has begun. Please do not disconnect your device.',
        variant: 'default',
      });
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['/api/firmware', deviceId, 'progress'] });
    },
    onError: (error) => {
      toast({
        title: 'Failed to start update',
        description: error.message,
        variant: 'destructive',
      });
    }
  });

  // Cancel firmware update mutation
  const cancelUpdateMutation = useMutation({
    mutationFn: async () => {
      if (!deviceId) throw new Error('Device ID not available');
      return apiRequest(`/api/firmware/${deviceId}/cancel`, {
        method: 'POST',
      });
    },
    onSuccess: () => {
      setUpdateInProgress(false);
      toast({
        title: 'Firmware update canceled',
        description: 'The update process has been canceled.',
        variant: 'default',
      });
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['/api/firmware', deviceId, 'check'] });
      queryClient.invalidateQueries({ queryKey: ['/api/firmware', deviceId, 'progress'] });
    },
    onError: (error) => {
      toast({
        title: 'Failed to cancel update',
        description: error.message,
        variant: 'destructive',
      });
    }
  });

  // Check if an update is in progress when component mounts
  useEffect(() => {
    if (updateProgressQuery.data) {
      const progress = updateProgressQuery.data;
      setUpdateInProgress(progress.status !== 'idle' && progress.status !== 'complete' && progress.status !== 'failed');
      
      // If update completed or failed while we were watching
      if (progress.status === 'complete') {
        toast({
          title: 'Firmware update complete',
          description: 'Your device is now running the latest firmware.',
          variant: 'default',
        });
        setUpdateInProgress(false);
        // Invalidate firmware status to show new version
        queryClient.invalidateQueries({ queryKey: ['/api/firmware', deviceId, 'check'] });
      } else if (progress.status === 'failed') {
        toast({
          title: 'Firmware update failed',
          description: progress.errorMessage || 'An error occurred during the update process.',
          variant: 'destructive',
        });
        setUpdateInProgress(false);
      }
    }
  }, [updateProgressQuery.data, queryClient, deviceId, toast]);

  // Format device update status
  const getUpdateStatusText = () => {
    if (firmwareStatusQuery.isLoading) return 'Checking...';
    if (firmwareStatusQuery.isError) return 'Unable to check for updates';
    if (!firmwareStatusQuery.data) return 'Unknown';
    
    return firmwareStatusQuery.data.isUpdateAvailable
      ? 'Update Available'
      : 'Up to Date';
  };

  // Get badge variant based on update status
  const getUpdateStatusBadgeVariant = () => {
    if (firmwareStatusQuery.isLoading) return 'secondary';
    if (firmwareStatusQuery.isError) return 'destructive';
    if (!firmwareStatusQuery.data) return 'outline';
    
    return firmwareStatusQuery.data.isUpdateAvailable
      ? 'default'
      : 'success';
  };

  // Format file size
  const formatFileSize = (sizeInKB: number) => {
    if (sizeInKB < 1024) {
      return `${sizeInKB} KB`;
    } else {
      return `${(sizeInKB / 1024).toFixed(2)} MB`;
    }
  };

  // Get progress status icon
  const getProgressStatusIcon = (status: FirmwareUpdateProgress['status']) => {
    switch (status) {
      case 'downloading':
        return <Download className="animate-bounce h-4 w-4" />;
      case 'installing':
        return <ArrowUpCircle className="animate-spin h-4 w-4" />;
      case 'verifying':
        return <AlertCircle className="animate-pulse h-4 w-4" />;
      case 'complete':
        return <Check className="h-4 w-4 text-success" />;
      case 'failed':
        return <X className="h-4 w-4 text-destructive" />;
      default:
        return null;
    }
  };

  // Get progress status text
  const getProgressStatusText = (status: FirmwareUpdateProgress['status']) => {
    switch (status) {
      case 'downloading':
        return 'Downloading firmware...';
      case 'installing':
        return 'Installing firmware...';
      case 'verifying':
        return 'Verifying installation...';
      case 'complete':
        return 'Update completed successfully';
      case 'failed':
        return 'Update failed';
      default:
        return 'Preparing...';
    }
  };

  const handleStartUpdate = () => {
    startUpdateMutation.mutate();
  };

  const handleCancelUpdate = () => {
    cancelUpdateMutation.mutate();
  };

  return (
    <Card className="w-full bg-card">
      <CardHeader>
        <div className="flex flex-row items-center justify-between">
          <CardTitle>Firmware Management</CardTitle>
          <Badge variant={getUpdateStatusBadgeVariant() as any}>{getUpdateStatusText()}</Badge>
        </div>
        <CardDescription>
          Keep your EmpowerLift device up to date with the latest features and improvements
        </CardDescription>
      </CardHeader>
      <CardContent>
        {deviceQuery.isLoading ? (
          <div className="flex justify-center p-4">
            <p>Loading device information...</p>
          </div>
        ) : deviceQuery.isError ? (
          <div className="text-destructive p-4">
            <p>Error loading device information. Please try again later.</p>
          </div>
        ) : !deviceQuery.data ? (
          <div className="text-muted-foreground p-4">
            <p>No device connected. Please connect your device to manage firmware.</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {/* Current Firmware Info */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-sm text-muted-foreground">Current Version</p>
                  <p className="font-medium">
                    {firmwareStatusQuery.data?.currentVersion || 'Unknown'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Checked</p>
                  <p className="font-medium">
                    {firmwareStatusQuery.data?.lastChecked
                      ? format(new Date(firmwareStatusQuery.data.lastChecked), 'MMM d, yyyy h:mm a')
                      : 'Never'}
                  </p>
                </div>
              </div>

              {/* Update Progress (when updating) */}
              {updateInProgress && updateProgressQuery.data && (
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      {getProgressStatusIcon(updateProgressQuery.data.status)}
                      <span className="text-sm font-medium">{getProgressStatusText(updateProgressQuery.data.status)}</span>
                    </div>
                    <span className="text-sm">{updateProgressQuery.data.progress}%</span>
                  </div>
                  <Progress value={updateProgressQuery.data.progress} className="h-2" />
                  {updateProgressQuery.data.status !== 'complete' && updateProgressQuery.data.status !== 'failed' && (
                    <div className="flex justify-end mt-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleCancelUpdate()}
                        disabled={cancelUpdateMutation.isPending}
                      >
                        Cancel Update
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Available Update Info (when not updating) */}
              {!updateInProgress && firmwareStatusQuery.data?.isUpdateAvailable && firmwareStatusQuery.data.updateInfo && (
                <div className="mt-4 p-4 border rounded-md bg-accent bg-opacity-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold">New Version Available</h4>
                      <p className="text-sm">Version {firmwareStatusQuery.data.updateInfo.version}</p>
                      <p className="text-xs text-muted-foreground">
                        Released {new Date(firmwareStatusQuery.data.updateInfo.releaseDate).toLocaleDateString()}
                        {' · '}{formatFileSize(firmwareStatusQuery.data.updateInfo.fileSize)}
                      </p>
                    </div>
                    {firmwareStatusQuery.data.updateInfo.isCritical && (
                      <Badge variant="destructive">Critical Update</Badge>
                    )}
                  </div>
                  
                  <Separator className="my-3" />
                  
                  <div>
                    <h5 className="text-sm font-medium mb-2">What's New</h5>
                    <ul className="text-sm space-y-1 list-disc pl-5">
                      {firmwareStatusQuery.data.updateInfo.releaseNotes.map((note, index) => (
                        <li key={index}>{note}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Dialog open={isHistoryDialogOpen} onOpenChange={setIsHistoryDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">Update History</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Firmware Update History</DialogTitle>
              <DialogDescription>
                A history of firmware versions installed on your device
              </DialogDescription>
            </DialogHeader>
            
            {firmwareHistoryQuery.isLoading ? (
              <div className="flex justify-center p-4">
                <p>Loading update history...</p>
              </div>
            ) : firmwareHistoryQuery.isError ? (
              <div className="text-destructive p-4">
                <p>Error loading update history. Please try again later.</p>
              </div>
            ) : firmwareHistoryQuery.data && firmwareHistoryQuery.data.length > 0 ? (
              <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                {firmwareHistoryQuery.data.map((version, index) => (
                  <div key={index} className="border rounded-md p-3">
                    <div className="flex justify-between">
                      <h4 className="font-medium">Version {version.version}</h4>
                      <span className="text-xs text-muted-foreground">
                        {new Date(version.releaseDate).toLocaleDateString()}
                      </span>
                    </div>
                    <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
                      {version.releaseNotes.map((note, i) => (
                        <li key={i}>{note}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-muted-foreground p-4 text-center">
                <p>No update history available</p>
              </div>
            )}
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsHistoryDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        
        {!updateInProgress && firmwareStatusQuery.data?.isUpdateAvailable && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button>Update Now</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Begin Firmware Update?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will update your device to version {firmwareStatusQuery.data?.updateInfo?.version}. 
                  Make sure your device is connected and has sufficient battery (at least 50% recommended).
                  Your device will be inaccessible during the update process.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleStartUpdate} disabled={startUpdateMutation.isPending}>
                  {startUpdateMutation.isPending ? 'Starting...' : 'Begin Update'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
        
        {!updateInProgress && (!firmwareStatusQuery.data?.isUpdateAvailable || !firmwareStatusQuery.data?.updateInfo) && (
          <Button 
            onClick={() => queryClient.invalidateQueries({ queryKey: ['/api/firmware', deviceId, 'check'] })}
            disabled={firmwareStatusQuery.isFetching}
          >
            {firmwareStatusQuery.isFetching ? 'Checking...' : 'Check for Updates'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default FirmwareUpdate;