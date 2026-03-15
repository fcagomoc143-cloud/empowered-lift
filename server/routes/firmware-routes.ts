import { Router } from 'express';
import { firmwareService } from '../services/firmware-service';

const router = Router();

// Check for firmware updates
router.get('/:deviceId/check', async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId, 10);
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ error: 'Invalid device ID' });
    }
    
    const updateStatus = await firmwareService.checkFirmwareUpdate(deviceId);
    res.json(updateStatus);
  } catch (error) {
    console.error('Error checking for firmware updates:', error);
    res.status(500).json({ error: 'Failed to check for firmware updates' });
  }
});

// Get firmware update history
router.get('/:deviceId/history', async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId, 10);
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ error: 'Invalid device ID' });
    }
    
    const firmwareHistory = await firmwareService.getFirmwareHistory(deviceId);
    res.json(firmwareHistory);
  } catch (error) {
    console.error('Error fetching firmware history:', error);
    res.status(500).json({ error: 'Failed to fetch firmware history' });
  }
});

// Get all available firmware versions
router.get('/versions', async (req, res) => {
  try {
    const versions = await firmwareService.getAllFirmwareVersions();
    res.json(versions);
  } catch (error) {
    console.error('Error fetching firmware versions:', error);
    res.status(500).json({ error: 'Failed to fetch firmware versions' });
  }
});

// Start firmware update
router.post('/:deviceId/update', async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId, 10);
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ error: 'Invalid device ID' });
    }
    
    const { targetVersion } = req.body;
    const updateProgress = await firmwareService.startFirmwareUpdate(deviceId, targetVersion);
    res.json(updateProgress);
  } catch (error) {
    console.error('Error starting firmware update:', error);
    res.status(500).json({ error: 'Failed to start firmware update' });
  }
});

// Get firmware update progress
router.get('/:deviceId/progress', async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId, 10);
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ error: 'Invalid device ID' });
    }
    
    const progress = await firmwareService.getFirmwareUpdateProgress(deviceId);
    
    if (!progress) {
      return res.status(404).json({ error: 'No update in progress for this device' });
    }
    
    res.json(progress);
  } catch (error) {
    console.error('Error fetching update progress:', error);
    res.status(500).json({ error: 'Failed to fetch update progress' });
  }
});

// Cancel firmware update
router.post('/:deviceId/cancel', async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId, 10);
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ error: 'Invalid device ID' });
    }
    
    const success = await firmwareService.cancelFirmwareUpdate(deviceId);
    
    if (!success) {
      return res.status(400).json({ error: 'Failed to cancel update' });
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error canceling firmware update:', error);
    res.status(500).json({ error: 'Failed to cancel firmware update' });
  }
});

export default router;