import { Activity, Reading } from "@shared/schema";
import { storage } from "../storage";

/**
 * Activity recommendation with confidence score
 */
interface ActivityRecommendation {
  activityId: number;
  activityName: string;
  confidence: number;
  description: string;
}

/**
 * Lift recommendation with reasoning
 */
interface LiftRecommendation {
  leftLift: number;
  rightLift: number;
  reason: string;
  confidence: number;
}

/**
 * Combined AI recommendation
 */
interface AIRecommendation {
  activityRecommendation: ActivityRecommendation | null;
  liftRecommendation: LiftRecommendation | null;
}

/**
 * Enhanced AI service with advanced pattern recognition and machine learning techniques
 */
class EnhancedAIService {
  /**
   * Analyzes the device readings to detect the current activity with improved accuracy
   * @param deviceId The device ID to analyze readings from
   * @param readingLimit The number of recent readings to analyze
   * @returns The detected activity with confidence score
   */
  async detectActivity(deviceId: number, readingLimit: number = 10): Promise<ActivityRecommendation | null> {
    try {
      // Get recent readings from the device
      const readings = await storage.getReadingsByDeviceId(deviceId, readingLimit);
      
      if (!readings || readings.length === 0) {
        console.log("No readings found for activity detection");
        return null;
      }
      
      // Get all activities
      const activities = await storage.getAllActivities();
      
      if (!activities || activities.length === 0) {
        console.log("No activities found for matching");
        return null;
      }
      
      // Extract advanced features from readings
      const features = this.extractActivityFeatures(readings);
      
      // Use enhanced pattern matching algorithm
      return this.matchActivityToFeatures(features, activities);
    } catch (error) {
      console.error("Error in detectActivity:", error);
      return null;
    }
  }

  /**
   * Recommends optimal lift settings based on detected activity and user data
   * @param deviceId The device ID to analyze
   * @param activityId The detected activity ID (optional)
   * @returns Recommended lift settings with reasoning
   */
  async recommendLiftSettings(deviceId: number, activityId?: number): Promise<LiftRecommendation | null> {
    try {
      // Get the latest reading to base recommendations on
      const latestReading = await storage.getLatestReading(deviceId);
      
      if (!latestReading) {
        console.log("No reading found for lift recommendation");
        return null;
      }
      
      // If an activity ID is provided, get the activity
      if (activityId) {
        const activity = await storage.getActivity(activityId);
        
        if (activity) {
          return this.generateActivityLiftRecommendation(latestReading, activity);
        }
      }
      
      // Fall back to general recommendation if no activity is detected
      return this.generateDefaultLiftRecommendation(latestReading);
    } catch (error) {
      console.error("Error in recommendLiftSettings:", error);
      return null;
    }
  }

  /**
   * Provides a comprehensive AI recommendation for both activity and lift settings
   * @param deviceId The device ID to analyze
   * @returns Combined AI recommendations
   */
  async getAIRecommendation(deviceId: number): Promise<AIRecommendation> {
    try {
      // Detect the current activity
      const activityRecommendation = await this.detectActivity(deviceId);
      
      // Get lift recommendations based on detected activity
      const activityId = activityRecommendation?.activityId;
      const liftRecommendation = await this.recommendLiftSettings(deviceId, activityId);
      
      return {
        activityRecommendation,
        liftRecommendation
      };
    } catch (error) {
      console.error("Error in getAIRecommendation:", error);
      return { activityRecommendation: null, liftRecommendation: null };
    }
  }

  /**
   * Extract relevant features from device readings using advanced pattern analysis
   * @param readings Recent device readings
   * @returns Activity feature object with comprehensive metrics
   */
  private extractActivityFeatures(readings: Reading[]) {
    if (!readings || readings.length === 0) return {};

    // Extract arrays of values for analysis
    const swayLevels = readings.map(r => r.breastSway);
    const shoulderEfforts = readings.map(r => r.shoulderStrapTension);
    const moistureLevels = readings.map(r => r.moistureLevel);
    const temperatures = readings.map(r => r.temperatureReading);
    const heartRates = readings.map(r => r.heartRate);
    const underBreastTensions = readings.map(r => r.underBreastStrapTension);
    const timestamps = readings.map(r => new Date(r.createdAt).getTime());
    
    // Basic statistics - averages
    const avgSway = swayLevels.reduce((sum, val) => sum + val, 0) / swayLevels.length;
    const avgShoulder = shoulderEfforts.reduce((sum, val) => sum + val, 0) / shoulderEfforts.length;
    const avgMoisture = moistureLevels.reduce((sum, val) => sum + val, 0) / moistureLevels.length;
    const avgTemp = temperatures.reduce((sum, val) => sum + val, 0) / temperatures.length;
    const avgHeartRate = heartRates.reduce((sum, val) => sum + val, 0) / heartRates.length;
    const avgUnderBreastTension = underBreastTensions.reduce((sum, val) => sum + val, 0) / underBreastTensions.length;
    
    // Calculate variability (standard deviation)
    const swayVariability = this.calculateVariability(swayLevels);
    const shoulderVariability = this.calculateVariability(shoulderEfforts);
    const moistureVariability = this.calculateVariability(moistureLevels);
    const heartRateVariability = this.calculateVariability(heartRates);
    const underBreastTensionVariability = this.calculateVariability(underBreastTensions);
    
    // Calculate rate of change (first derivative)
    const swayRateOfChange = this.calculateRateOfChange(swayLevels);
    const shoulderRateOfChange = this.calculateRateOfChange(shoulderEfforts);
    const heartRateRateOfChange = this.calculateRateOfChange(heartRates);
    
    // Calculate acceleration (second derivative) for detecting sudden movements
    const swayAcceleration = this.calculateAcceleration(swayLevels);
    const shoulderAcceleration = this.calculateAcceleration(shoulderEfforts);
    
    // Advanced pattern recognition
    const rhythmScore = this.analyzeFrequencyPattern(swayLevels);
    const gaitPattern = this.detectGaitPattern(swayLevels, shoulderEfforts);
    const repetitiveMotion = this.detectRepetitiveMotion(swayLevels, shoulderEfforts);
    
    // Correlation analysis between metrics
    const swayShoulderCorrelation = this.calculateCorrelation(swayLevels, shoulderEfforts);
    const swayHeartRateCorrelation = this.calculateCorrelation(swayLevels, heartRates);
    const swayMoistureCorrelation = this.calculateCorrelation(swayLevels, moistureLevels);
    
    // Wavelet transform for time-frequency analysis (simplified)
    const frequencyComponents = this.extractFrequencyComponents(swayLevels);
    
    // Activity state detection
    const isAtRest = this.detectRestingState(swayLevels, heartRates);
    const restDuration = isAtRest ? this.calculateRestDuration(timestamps, swayLevels) : 0;
    
    // Composite metrics
    const activityIntensity = this.calculateActivityIntensity(
      avgSway, 
      avgMoisture, 
      avgShoulder, 
      swayVariability,
      avgHeartRate
    );
    
    const bodyAsymmetry = this.calculateBodyAsymmetry(readings);
    const movementSmoothness = this.calculateMovementSmoothness(swayLevels, shoulderEfforts);
    const motionEfficiency = this.calculateMotionEfficiency(swayLevels, heartRates, shoulderEfforts);
    
    // Context awareness
    const currentHour = new Date().getHours();
    const timeOfDay = this.categorizeTimeOfDay(currentHour);
    const isTransitionalPeriod = this.isActivityTransition(readings);
    
    return {
      // Basic metrics
      avgSway,
      avgShoulder,
      avgMoisture,
      avgTemp,
      avgHeartRate,
      avgUnderBreastTension,
      
      // Variability metrics
      swayVariability,
      shoulderVariability,
      moistureVariability,
      heartRateVariability,
      underBreastTensionVariability,
      
      // Rate of change metrics
      swayRateOfChange,
      shoulderRateOfChange,
      heartRateRateOfChange,
      
      // Acceleration metrics
      swayAcceleration,
      shoulderAcceleration,
      
      // Pattern recognition
      rhythmScore,
      gaitPattern,
      repetitiveMotion,
      frequencyComponents,
      
      // Correlation metrics
      swayShoulderCorrelation,
      swayHeartRateCorrelation,
      swayMoistureCorrelation,
      
      // Composite metrics
      activityIntensity,
      bodyAsymmetry,
      movementSmoothness,
      motionEfficiency,
      
      // Context metrics
      timeOfDay,
      isTransitionalPeriod,
      
      // State metrics
      isAtRest,
      restDuration
    };
  }
  
  /**
   * Calculate the rate of change of a time series
   * @param values Array of numeric values
   * @returns The average rate of change
   */
  private calculateRateOfChange(values: number[]): number {
    if (values.length < 2) return 0;
    
    let totalChange = 0;
    for (let i = 1; i < values.length; i++) {
      totalChange += Math.abs(values[i] - values[i-1]);
    }
    
    return totalChange / (values.length - 1);
  }

  /**
   * Calculate acceleration (2nd derivative) to detect sudden movements
   * @param values Array of numeric values
   * @returns Average acceleration
   */
  private calculateAcceleration(values: number[]): number {
    if (values.length < 3) return 0;
    
    let totalAcceleration = 0;
    for (let i = 2; i < values.length; i++) {
      const prevVelocity = values[i-1] - values[i-2];
      const currVelocity = values[i] - values[i-1];
      totalAcceleration += Math.abs(currVelocity - prevVelocity);
    }
    
    return totalAcceleration / (values.length - 2);
  }
  
  /**
   * Analyze frequency patterns to detect rhythmic activities like running or dancing
   * @param values Array of metric values
   * @returns A score indicating rhythmic pattern strength (0-1)
   */
  private analyzeFrequencyPattern(values: number[]): number {
    if (values.length < 4) return 0;
    
    // Simple peak detection to identify rhythmic patterns
    let peakCount = 0;
    let valleys = 0;
    
    for (let i = 1; i < values.length - 1; i++) {
      // Peak detection
      if (values[i] > values[i-1] && values[i] > values[i+1]) {
        peakCount++;
      }
      // Valley detection
      if (values[i] < values[i-1] && values[i] < values[i+1]) {
        valleys++;
      }
    }
    
    // Calculate rhythm consistency
    const rhythmConsistency = Math.min(peakCount, valleys) / (values.length / 4);
    
    // Analyze peak-to-peak distances for regularity
    const peakIndices: number[] = [];
    for (let i = 1; i < values.length - 1; i++) {
      if (values[i] > values[i-1] && values[i] > values[i+1]) {
        peakIndices.push(i);
      }
    }
    
    let periodRegularity = 0;
    if (peakIndices.length >= 2) {
      const intervals: number[] = [];
      for (let i = 1; i < peakIndices.length; i++) {
        intervals.push(peakIndices[i] - peakIndices[i-1]);
      }
      
      // Calculate variance of intervals
      const avgInterval = intervals.reduce((sum, val) => sum + val, 0) / intervals.length;
      const intervalVariance = intervals.reduce((sum, val) => sum + Math.pow(val - avgInterval, 2), 0) / intervals.length;
      
      // Convert to regularity score (lower variance = higher regularity)
      periodRegularity = Math.max(0, 1 - Math.min(1, intervalVariance / (avgInterval * 2)));
    }
    
    // Combine metrics for final rhythm score
    return Math.min(1, (rhythmConsistency * 0.6) + (periodRegularity * 0.4));
  }
  
  /**
   * Detect gait patterns from sway and shoulder tension measurements
   * @param swayLevels Breast sway measurements
   * @param shoulderEfforts Shoulder tension measurements
   * @returns Gait pattern score (0-1)
   */
  private detectGaitPattern(swayLevels: number[], shoulderEfforts: number[]): number {
    if (swayLevels.length < 5 || shoulderEfforts.length < 5) return 0;
    
    // Look for alternating patterns in sway (left-right walking pattern)
    let alternatingPatternStrength = 0;
    let alternatingCount = 0;
    
    for (let i = 2; i < swayLevels.length; i++) {
      // Check if we have a zigzag pattern (up-down-up or down-up-down)
      const pattern1 = swayLevels[i-2] < swayLevels[i-1] && swayLevels[i-1] > swayLevels[i];
      const pattern2 = swayLevels[i-2] > swayLevels[i-1] && swayLevels[i-1] < swayLevels[i];
      
      if (pattern1 || pattern2) {
        alternatingCount++;
      }
    }
    
    alternatingPatternStrength = alternatingCount / (swayLevels.length - 2);
    
    // Calculate correlation between shoulder and sway with a half-cycle offset
    // (In walking, shoulder and opposite hip typically move together)
    const offsetCorrelation = this.calculateOffsetCorrelation(swayLevels, shoulderEfforts, 2);
    
    // Combine metrics
    return (alternatingPatternStrength * 0.7) + (Math.abs(offsetCorrelation) * 0.3);
  }
  
  /**
   * Calculate correlation with an offset between two signals
   */
  private calculateOffsetCorrelation(valuesA: number[], valuesB: number[], offset: number): number {
    if (valuesA.length < offset + 3 || valuesB.length < offset + 3) return 0;
    
    const trimmedA = valuesA.slice(0, valuesA.length - offset);
    const trimmedB = valuesB.slice(offset);
    
    return this.calculateCorrelation(trimmedA, trimmedB);
  }
  
  /**
   * Detect repetitive motion patterns
   */
  private detectRepetitiveMotion(swayLevels: number[], shoulderEfforts: number[]): number {
    const swayRepetition = this.analyzeFrequencyPattern(swayLevels);
    const shoulderRepetition = this.analyzeFrequencyPattern(shoulderEfforts);
    
    // Combine with more weight on the stronger signal
    return Math.max(swayRepetition, shoulderRepetition) * 0.7 + 
           Math.min(swayRepetition, shoulderRepetition) * 0.3;
  }
  
  /**
   * Extract frequency components using a simplified wavelet approach
   */
  private extractFrequencyComponents(values: number[]): number[] {
    if (values.length < 8) return [0, 0, 0];
    
    // Extract low, medium, and high frequency components
    const lowFreq = this.calculateLowFrequencyComponent(values);
    const mediumFreq = this.calculateMediumFrequencyComponent(values);
    const highFreq = this.calculateHighFrequencyComponent(values);
    
    return [lowFreq, mediumFreq, highFreq];
  }
  
  /**
   * Calculate low frequency component (long-term trends)
   */
  private calculateLowFrequencyComponent(values: number[]): number {
    // Simple moving average as low-pass filter
    const windowSize = Math.max(3, Math.floor(values.length / 3));
    let lowFreqEnergy = 0;
    
    for (let i = windowSize; i < values.length; i++) {
      let sum = 0;
      for (let j = 0; j < windowSize; j++) {
        sum += values[i - j];
      }
      const avg = sum / windowSize;
      lowFreqEnergy += Math.pow(avg, 2);
    }
    
    return Math.sqrt(lowFreqEnergy / (values.length - windowSize + 1));
  }
  
  /**
   * Calculate medium frequency component
   */
  private calculateMediumFrequencyComponent(values: number[]): number {
    // Band-pass filtering through difference of moving averages
    const smallWindow = Math.max(2, Math.floor(values.length / 6));
    const largeWindow = Math.max(4, Math.floor(values.length / 3));
    let mediumFreqEnergy = 0;
    
    for (let i = largeWindow; i < values.length; i++) {
      let smallSum = 0;
      let largeSum = 0;
      
      for (let j = 0; j < smallWindow; j++) {
        smallSum += values[i - j];
      }
      
      for (let j = 0; j < largeWindow; j++) {
        largeSum += values[i - j];
      }
      
      const smallAvg = smallSum / smallWindow;
      const largeAvg = largeSum / largeWindow;
      const bandPassValue = smallAvg - largeAvg;
      
      mediumFreqEnergy += Math.pow(bandPassValue, 2);
    }
    
    return Math.sqrt(mediumFreqEnergy / (values.length - largeWindow + 1));
  }
  
  /**
   * Calculate high frequency component (rapid changes)
   */
  private calculateHighFrequencyComponent(values: number[]): number {
    // First differences to detect rapid changes
    let highFreqEnergy = 0;
    
    for (let i = 1; i < values.length; i++) {
      const diff = values[i] - values[i-1];
      highFreqEnergy += Math.pow(diff, 2);
    }
    
    return Math.sqrt(highFreqEnergy / (values.length - 1));
  }
  
  /**
   * Detect if user is in a resting state
   */
  private detectRestingState(swayLevels: number[], heartRates: number[]): boolean {
    const swayVariability = this.calculateVariability(swayLevels);
    const heartRateVariability = this.calculateVariability(heartRates);
    
    // Calculate average heart rate
    const avgHeartRate = heartRates.reduce((sum, val) => sum + val, 0) / heartRates.length;
    
    // Low movement and steady heart rate suggest resting
    return swayVariability < 0.8 && heartRateVariability < 3 && avgHeartRate < 80;
  }
  
  /**
   * Calculate how long user has been at rest
   */
  private calculateRestDuration(timestamps: number[], swayLevels: number[]): number {
    if (timestamps.length < 2) return 0;
    
    // Find the last time there was significant movement
    let lastMovementIndex = swayLevels.length - 1;
    const threshold = 1.5;
    
    for (let i = swayLevels.length - 1; i >= 0; i--) {
      if (i > 0 && Math.abs(swayLevels[i] - swayLevels[i-1]) > threshold) {
        lastMovementIndex = i;
        break;
      }
    }
    
    // Calculate duration in seconds
    return (timestamps[timestamps.length - 1] - timestamps[lastMovementIndex]) / 1000;
  }
  
  /**
   * Calculate Pearson correlation coefficient between two sets of values
   * @param valuesA First array of values
   * @param valuesB Second array of values
   * @returns Correlation coefficient (-1 to 1)
   */
  private calculateCorrelation(valuesA: number[], valuesB: number[]): number {
    if (valuesA.length < 2 || valuesA.length !== valuesB.length) return 0;
    
    const n = valuesA.length;
    
    // Calculate means
    const meanA = valuesA.reduce((sum, val) => sum + val, 0) / n;
    const meanB = valuesB.reduce((sum, val) => sum + val, 0) / n;
    
    // Calculate covariance and variances
    let covariance = 0;
    let varianceA = 0;
    let varianceB = 0;
    
    for (let i = 0; i < n; i++) {
      const diffA = valuesA[i] - meanA;
      const diffB = valuesB[i] - meanB;
      covariance += diffA * diffB;
      varianceA += diffA * diffA;
      varianceB += diffB * diffB;
    }
    
    // Avoid division by zero
    if (varianceA === 0 || varianceB === 0) return 0;
    
    return covariance / (Math.sqrt(varianceA) * Math.sqrt(varianceB));
  }
  
  /**
   * Calculate a composite activity intensity score with improved weighting
   * @param avgSway Average sway level
   * @param avgMoisture Average moisture level
   * @param avgShoulder Average shoulder effort
   * @param swayVariability Variability in sway
   * @param avgHeartRate Average heart rate (optional)
   * @returns Activity intensity score (0-1)
   */
  private calculateActivityIntensity(
    avgSway: number, 
    avgMoisture: number, 
    avgShoulder: number,
    swayVariability: number,
    avgHeartRate?: number
  ): number {
    // Normalize values to 0-1 range (assuming typical ranges)
    const normalizedSway = Math.min(1, avgSway / 10);
    const normalizedMoisture = Math.min(1, avgMoisture / 10);
    const normalizedShoulder = Math.min(1, avgShoulder / 10);
    const normalizedVariability = Math.min(1, swayVariability / 5);
    
    // Heart rate normalization (assuming resting 60, max 180)
    let normalizedHeartRate = 0;
    if (avgHeartRate) {
      normalizedHeartRate = Math.max(0, Math.min(1, (avgHeartRate - 60) / 120));
    }
    
    // Dynamic weighting based on normalized values
    let swayWeight = 0.35;
    let moistureWeight = 0.2;
    let shoulderWeight = 0.25;
    let variabilityWeight = 0.2;
    let heartRateWeight = 0;
    
    // If heart rate data is available, reallocate weights
    if (avgHeartRate) {
      swayWeight = 0.3;
      moistureWeight = 0.15;
      shoulderWeight = 0.2;
      variabilityWeight = 0.15;
      heartRateWeight = 0.2;
    }
    
    // Apply exponential scaling to better differentiate high-intensity activities
    const scaledSway = Math.pow(normalizedSway, 1.5);
    const scaledVariability = Math.pow(normalizedVariability, 1.3);
    
    // Weighted combination
    return (
      scaledSway * swayWeight + 
      normalizedMoisture * moistureWeight + 
      normalizedShoulder * shoulderWeight + 
      scaledVariability * variabilityWeight +
      normalizedHeartRate * heartRateWeight
    );
  }
  
  /**
   * Calculate body asymmetry based on left/right differences
   * @param readings Array of sensor readings
   * @returns Asymmetry score (0-1)
   */
  private calculateBodyAsymmetry(readings: Reading[]): number {
    if (readings.length === 0) return 0;
    
    // Calculate averages for left and right metrics
    let leftShoulderSum = 0;
    let rightShoulderSum = 0;
    let leftBreastSum = 0;
    let rightBreastSum = 0;
    
    readings.forEach(reading => {
      leftShoulderSum += reading.leftShoulderReading;
      rightShoulderSum += reading.rightShoulderReading;
      leftBreastSum += reading.leftBreastReading;
      rightBreastSum += reading.rightBreastReading;
    });
    
    const avgLeftShoulder = leftShoulderSum / readings.length;
    const avgRightShoulder = rightShoulderSum / readings.length;
    const avgLeftBreast = leftBreastSum / readings.length;
    const avgRightBreast = rightBreastSum / readings.length;
    
    // Calculate normalized asymmetry
    const shoulderAsymmetry = Math.abs(avgLeftShoulder - avgRightShoulder) / 
                             Math.max(1, Math.max(avgLeftShoulder, avgRightShoulder));
    
    const breastAsymmetry = Math.abs(avgLeftBreast - avgRightBreast) / 
                           Math.max(1, Math.max(avgLeftBreast, avgRightBreast));
    
    // Weighted combination
    return (shoulderAsymmetry * 0.6) + (breastAsymmetry * 0.4);
  }
  
  /**
   * Calculate movement smoothness based on sway and shoulder effort
   * @param swayLevels Array of sway measurements
   * @param shoulderEfforts Array of shoulder effort measurements
   * @returns Smoothness score (0-1)
   */
  private calculateMovementSmoothness(swayLevels: number[], shoulderEfforts: number[]): number {
    if (swayLevels.length < 3 || shoulderEfforts.length < 3) return 0;
    
    // Calculate jerk (rate of change of acceleration) for sway
    let swayJerkSum = 0;
    for (let i = 2; i < swayLevels.length - 1; i++) {
      const acc1 = swayLevels[i] - 2 * swayLevels[i-1] + swayLevels[i-2];
      const acc2 = swayLevels[i+1] - 2 * swayLevels[i] + swayLevels[i-1];
      swayJerkSum += Math.abs(acc2 - acc1);
    }
    
    // Calculate jerk for shoulder effort
    let shoulderJerkSum = 0;
    for (let i = 2; i < shoulderEfforts.length - 1; i++) {
      const acc1 = shoulderEfforts[i] - 2 * shoulderEfforts[i-1] + shoulderEfforts[i-2];
      const acc2 = shoulderEfforts[i+1] - 2 * shoulderEfforts[i] + shoulderEfforts[i-1];
      shoulderJerkSum += Math.abs(acc2 - acc1);
    }
    
    // Normalize jerk values (lower jerk = smoother movement)
    const normalizedSwayJerk = Math.max(0, 1 - Math.min(1, swayJerkSum / (swayLevels.length * 2)));
    const normalizedShoulderJerk = Math.max(0, 1 - Math.min(1, shoulderJerkSum / (shoulderEfforts.length * 2)));
    
    // Weighted combination
    return (normalizedSwayJerk * 0.7) + (normalizedShoulderJerk * 0.3);
  }
  
  /**
   * Calculate motion efficiency based on energy expenditure
   */
  private calculateMotionEfficiency(
    swayLevels: number[], 
    heartRates: number[], 
    shoulderEfforts: number[]
  ): number {
    if (swayLevels.length < 3 || heartRates.length < 3) return 0;
    
    // Calculate total "work" done (proportional to energy expended)
    let totalMovement = 0;
    for (let i = 1; i < swayLevels.length; i++) {
      totalMovement += Math.abs(swayLevels[i] - swayLevels[i-1]);
    }
    
    for (let i = 1; i < shoulderEfforts.length; i++) {
      totalMovement += Math.abs(shoulderEfforts[i] - shoulderEfforts[i-1]);
    }
    
    // Calculate heart rate response (metabolic cost)
    const avgHeartRate = heartRates.reduce((sum, val) => sum + val, 0) / heartRates.length;
    const restingHeartRate = 60; // Assumed baseline
    const heartRateResponse = avgHeartRate - restingHeartRate;
    
    // Efficiency = movement achieved / metabolic cost
    // Higher score = more efficient motion
    if (heartRateResponse <= 0) return 1; // Prevent division by zero
    
    const efficiency = totalMovement / heartRateResponse;
    
    // Normalize to 0-1 range
    return Math.min(1, efficiency / 5);
  }
  
  /**
   * Categorize time of day for context awareness
   */
  private categorizeTimeOfDay(hour: number): string {
    if (hour >= 5 && hour < 9) return "morning";
    if (hour >= 9 && hour < 12) return "late_morning";
    if (hour >= 12 && hour < 15) return "early_afternoon";
    if (hour >= 15 && hour < 18) return "late_afternoon";
    if (hour >= 18 && hour < 22) return "evening";
    return "night";
  }
  
  /**
   * Detect if user is transitioning between activities
   */
  private isActivityTransition(readings: Reading[]): boolean {
    if (readings.length < 5) return false;
    
    // Calculate trend in variability
    const recentVariability = this.calculateVariability(readings.slice(-3).map(r => r.breastSway));
    const earlierVariability = this.calculateVariability(readings.slice(0, 3).map(r => r.breastSway));
    
    // Significant change in variability suggests activity transition
    return Math.abs(recentVariability - earlierVariability) > 2;
  }
  
  /**
   * Calculate the variability (standard deviation) of a set of values
   * @param values Array of numeric values
   * @returns The variability measure
   */
  private calculateVariability(values: number[]): number {
    if (values.length < 2) return 0;
    
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    
    return Math.sqrt(variance);
  }
  
  /**
   * Match extracted features to known activities using advanced pattern recognition
   * @param features Extracted activity features
   * @param activities List of available activities
   * @returns The best matching activity with confidence score
   */
  private matchActivityToFeatures(features: any, activities: Activity[]): ActivityRecommendation | null {
    if (!features || Object.keys(features).length === 0 || !activities || activities.length === 0) {
      return null;
    }
    
    const activityScores: {activityId: number, activityName: string, score: number, description: string}[] = [];
    
    for (const activity of activities) {
      // Calculate match score for each activity based on its intensity level and patterns
      let score = 0;
      
      // Activity intensity is a key matching factor
      const intensityMatch = 1 - Math.abs(activity.intensityLevel / 10 - features.activityIntensity);
      
      // Rhythm pattern matters more for activities like running, dancing
      const rhythmImportance = activity.name.toLowerCase().includes("run") || 
                              activity.name.toLowerCase().includes("danc") ? 0.3 : 0.1;
      
      const rhythmMatch = activity.rhythmicPattern ? 
                          (1 - Math.abs(activity.rhythmicPattern / 10 - features.rhythmScore)) * rhythmImportance :
                          0;
      
      // Movement smoothness matters for activities like yoga, meditation
      const smoothnessImportance = activity.name.toLowerCase().includes("yoga") || 
                                  activity.name.toLowerCase().includes("meditat") ? 0.25 : 0.1;
      
      const smoothnessMatch = activity.smoothnessLevel ? 
                             (1 - Math.abs(activity.smoothnessLevel / 10 - features.movementSmoothness)) * smoothnessImportance :
                             0;
      
      // Context awareness: time of day weighting
      let timeOfDayBoost = 0;
      if (activity.timeOfDay && activity.timeOfDay === features.timeOfDay) {
        timeOfDayBoost = 0.1;
      }
      
      // Rest state detection
      let restStateMatch = 0;
      if (features.isAtRest && activity.name.toLowerCase().includes("rest")) {
        restStateMatch = 0.5; // Strong boost for rest activities when at rest
      } else if (!features.isAtRest && activity.name.toLowerCase().includes("rest")) {
        restStateMatch = -0.3; // Penalty for rest activities when not at rest
      }
      
      // Calculate final score
      score = intensityMatch * 0.5 + rhythmMatch + smoothnessMatch + timeOfDayBoost + restStateMatch;
      
      // Ensure score is in 0-1 range
      score = Math.max(0, Math.min(1, score));
      
      activityScores.push({
        activityId: activity.id,
        activityName: activity.name,
        score,
        description: activity.description || `Detected ${activity.name} pattern`
      });
    }
    
    // Sort by score descending
    activityScores.sort((a, b) => b.score - a.score);
    
    // Return the best match if confidence is high enough
    if (activityScores.length > 0 && activityScores[0].score > 0.6) {
      return {
        activityId: activityScores[0].activityId,
        activityName: activityScores[0].activityName,
        confidence: activityScores[0].score,
        description: activityScores[0].description
      };
    }
    
    return null;
  }
  
  /**
   * Generate lift recommendations for a specific activity
   * @param reading The latest device reading
   * @param activity The detected activity
   * @returns Personalized lift recommendation
   */
  private generateActivityLiftRecommendation(reading: Reading, activity: Activity): LiftRecommendation {
    // Base lift level from activity intensity
    let baseLiftLevel = activity.liftLevel;
    
    // Adjust for body asymmetry
    const leftRightDifference = Math.abs(reading.leftBreastReading - reading.rightBreastReading);
    const asymmetryAdjustment = Math.min(10, Math.round(leftRightDifference / 2));
    
    // Calculate adjustments based on breast sway
    const swayAdjustment = reading.breastSway > 7 ? 5 : 0;
    
    // Calculate adjustments based on moisture level
    const moistureAdjustment = reading.moistureLevel > 7 ? -3 : 0;
    
    // Calculate adjustments based on shoulder strap tension
    const shoulderAdjustment = reading.shoulderStrapTension > 8 ? -5 : 0;
    
    // Basic adjustment factors
    let leftLift = baseLiftLevel;
    let rightLift = baseLiftLevel;
    
    // Apply asymmetry correction (increase lift for the heavier side)
    if (reading.leftBreastReading > reading.rightBreastReading) {
      leftLift += asymmetryAdjustment;
    } else if (reading.rightBreastReading > reading.leftBreastReading) {
      rightLift += asymmetryAdjustment;
    }
    
    // Apply global adjustments
    leftLift += swayAdjustment + moistureAdjustment + shoulderAdjustment;
    rightLift += swayAdjustment + moistureAdjustment + shoulderAdjustment;
    
    // Ensure values are within range
    leftLift = Math.max(10, Math.min(100, leftLift));
    rightLift = Math.max(10, Math.min(100, rightLift));
    
    // Generate reasoning based on adjustments
    let reason = `Optimal for ${activity.name}`;
    
    if (swayAdjustment > 0) {
      reason += ", increased for high sway";
    }
    
    if (moistureAdjustment < 0) {
      reason += ", reduced for comfort due to moisture";
    }
    
    if (shoulderAdjustment < 0) {
      reason += ", reduced for shoulder comfort";
    }
    
    if (asymmetryAdjustment > 0) {
      reason += ", adjusted for body symmetry";
    }
    
    return {
      leftLift,
      rightLift,
      reason,
      confidence: 0.85
    };
  }
  
  /**
   * Generate default lift recommendation when no activity is detected
   * @param reading The latest device reading
   * @returns Basic lift recommendation
   */
  private generateDefaultLiftRecommendation(reading: Reading): LiftRecommendation {
    // Default base lift level
    const baseLiftLevel = 40;
    
    // Calculate adjustments based on breast sway
    const swayAdjustment = reading.breastSway > 5 ? 10 : 0;
    
    // Calculate adjustments based on temperature
    const tempAdjustment = reading.temperatureReading > 37 ? -5 : 0;
    
    // Calculate simple asymmetry adjustment
    const leftRightDifference = Math.abs(reading.leftBreastReading - reading.rightBreastReading);
    const asymmetryAdjustment = Math.min(15, Math.round(leftRightDifference / 2));
    
    // Basic adjustment factors
    let leftLift = baseLiftLevel;
    let rightLift = baseLiftLevel;
    
    // Apply asymmetry correction
    if (reading.leftBreastReading > reading.rightBreastReading) {
      leftLift += asymmetryAdjustment;
    } else if (reading.rightBreastReading > reading.leftBreastReading) {
      rightLift += asymmetryAdjustment;
    }
    
    // Apply global adjustments
    leftLift += swayAdjustment + tempAdjustment;
    rightLift += swayAdjustment + tempAdjustment;
    
    // Ensure values are within range
    leftLift = Math.max(10, Math.min(100, leftLift));
    rightLift = Math.max(10, Math.min(100, rightLift));
    
    // Generate reasoning
    let reason = "Standard comfort settings";
    
    if (swayAdjustment > 0) {
      reason += ", increased for stability due to movement";
    }
    
    if (tempAdjustment < 0) {
      reason += ", reduced for cooling comfort";
    }
    
    if (asymmetryAdjustment > 0) {
      reason += ", personalized for body balance";
    }
    
    return {
      leftLift,
      rightLift,
      reason,
      confidence: 0.7
    };
  }
}

export const enhancedAIService = new EnhancedAIService();