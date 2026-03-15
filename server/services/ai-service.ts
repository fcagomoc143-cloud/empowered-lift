import { Activity, Reading } from "@shared/schema";
import { storage } from "../storage";

interface ActivityRecommendation {
  activityId: number;
  activityName: string;
  confidence: number;
  description: string;
}

interface LiftRecommendation {
  leftLift: number;
  rightLift: number;
  reason: string;
  confidence: number;
}

interface AIRecommendation {
  activityRecommendation: ActivityRecommendation | null;
  liftRecommendation: LiftRecommendation | null;
}

class AIService {
  /**
   * Analyzes the device readings to detect the current activity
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
      
      // Extract features from readings
      const features = this.extractActivityFeatures(readings);
      
      // Match features to activities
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
      // Get the latest reading
      const latestReading = await storage.getLatestReading(deviceId);
      
      if (!latestReading) {
        console.log("No reading found for lift recommendation");
        return null;
      }
      
      // If activity ID is provided, get the activity
      if (activityId) {
        const activity = await storage.getActivity(activityId);
        
        if (activity) {
          return this.generateActivityLiftRecommendation(latestReading, activity);
        }
      }
      
      // If no activity ID or activity not found, generate default recommendation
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
   * Extract relevant features from device readings for activity detection with advanced pattern analysis
   * @param readings Recent device readings
   * @returns Activity feature object with comprehensive metrics
   */
  private extractActivityFeatures(readings: Reading[]) {
    // Basic metric extraction
    const temperatures = readings.map(r => (r.leftTemperature + r.rightTemperature) / 2);
    const moistureLevels = readings.map(r => r.moistureLevel);
    const isAtRest = readings.some(r => r.isAtRest);
    const restDuration = Math.max(...readings.map(r => r.isAtRest ? r.restDuration : 0));
    
    // Advanced sensor data processing
    const swayLevels = readings.map(r => r.swayLevel || 0);
    const shoulderEfforts = readings.map(r => r.shoulderEffortLevel || 0);
    const strapTensions = readings.map(r => r.strapTension || 0);
    const shoulderValues = readings.map(r => r.shoulderEffortValue || 0);
    
    // Time series analysis - calculate rate of change
    const tempRateOfChange = this.calculateRateOfChange(temperatures);
    const swayRateOfChange = this.calculateRateOfChange(swayLevels);
    const moistureRateOfChange = this.calculateRateOfChange(moistureLevels);
    
    // Calculate advanced statistical metrics
    const tempVariability = this.calculateVariability(temperatures);
    const swayVariability = this.calculateVariability(swayLevels);
    const shoulderVariability = this.calculateVariability(shoulderEfforts);
    const tensionVariability = this.calculateVariability(strapTensions);
    
    // Frequency domain analysis for rhythmic activities
    const swayFrequencyScore = this.analyzeFrequencyPattern(swayLevels);
    const shoulderFrequencyScore = this.analyzeFrequencyPattern(shoulderEfforts);
    
    // Physiological response patterns
    const tempMoistureCorrelation = this.calculateCorrelation(temperatures, moistureLevels);
    const swayTensionCorrelation = this.calculateCorrelation(swayLevels, strapTensions);
    
    // Calculate metric averages
    const avgTemp = temperatures.reduce((sum, val) => sum + val, 0) / temperatures.length;
    const avgMoisture = moistureLevels.reduce((sum, val) => sum + val, 0) / moistureLevels.length;
    const avgSway = swayLevels.reduce((sum, val) => sum + val, 0) / swayLevels.length;
    const avgShoulder = shoulderEfforts.reduce((sum, val) => sum + val, 0) / shoulderEfforts.length;
    const avgStrapTension = strapTensions.reduce((sum, val) => sum + val, 0) / strapTensions.length;
    const avgShoulderValue = shoulderValues.reduce((sum, val) => sum + val, 0) / shoulderValues.length;
    
    // Calculate intensity metrics
    const activityIntensity = this.calculateActivityIntensity(
      avgSway, avgMoisture, avgShoulder, swayVariability
    );
    
    // Movement pattern analysis
    const bodyAsymmetry = this.calculateBodyAsymmetry(readings);
    const movementSmoothness = this.calculateMovementSmoothness(swayLevels, shoulderEfforts);
    
    return {
      // Basic metrics
      avgTemperature: avgTemp,
      avgMoisture,
      avgSway,
      avgShoulderEffort: avgShoulder,
      avgShoulderValue: avgShoulderValue,
      avgStrapTension,
      
      // Statistical variance metrics
      tempVariability,
      swayVariability,
      shoulderVariability,
      tensionVariability,
      
      // Rate of change metrics
      tempRateOfChange,
      swayRateOfChange,
      moistureRateOfChange,
      
      // Pattern analysis metrics
      swayFrequencyScore,
      shoulderFrequencyScore,
      movementSmoothness,
      
      // Correlation metrics
      tempMoistureCorrelation,
      swayTensionCorrelation,
      
      // Composite metrics
      activityIntensity,
      bodyAsymmetry,
      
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
    
    // Normalize to 0-1 range
    return Math.min(1, Math.max(0, rhythmConsistency));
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
   * Calculate a composite activity intensity score
   * @param avgSway Average sway level
   * @param avgMoisture Average moisture level
   * @param avgShoulder Average shoulder effort
   * @param swayVariability Variability in sway
   * @returns Activity intensity score (0-1)
   */
  private calculateActivityIntensity(
    avgSway: number, 
    avgMoisture: number, 
    avgShoulder: number,
    swayVariability: number
  ): number {
    // Weighted combination of metrics indicating intensity
    const intensity = (
      avgSway * 0.3 + 
      avgMoisture * 0.25 + 
      avgShoulder * 0.25 + 
      swayVariability * 0.2
    );
    
    // Normalize to 0-1 range
    return Math.min(1, Math.max(0, intensity));
  }
  
  /**
   * Calculate body asymmetry based on left/right differences
   * @param readings Array of sensor readings
   * @returns Asymmetry score (0-1)
   */
  private calculateBodyAsymmetry(readings: Reading[]): number {
    if (!readings.length) return 0;
    
    // Calculate average temperature asymmetry
    const tempAsymmetry = readings.reduce((sum, r) => 
      sum + Math.abs(r.leftTemperature - r.rightTemperature), 0) / readings.length;
    
    // Can be expanded with more asymmetry measures as sensors are added
    
    // Normalize to 0-1 range, assuming max difference of 2 degrees
    return Math.min(1, tempAsymmetry / 2);
  }
  
  /**
   * Calculate movement smoothness based on sway and shoulder effort
   * @param swayLevels Array of sway measurements
   * @param shoulderEfforts Array of shoulder effort measurements
   * @returns Smoothness score (0-1)
   */
  private calculateMovementSmoothness(swayLevels: number[], shoulderEfforts: number[]): number {
    if (swayLevels.length < 2) return 0.5; // Default medium smoothness
    
    // Calculate jerk (rate of change of acceleration)
    let swayJerk = 0;
    for (let i = 2; i < swayLevels.length; i++) {
      const accel1 = swayLevels[i] - swayLevels[i-1];
      const accel2 = swayLevels[i-1] - swayLevels[i-2];
      swayJerk += Math.abs(accel1 - accel2);
    }
    
    // Normalize and invert (lower jerk = smoother movement)
    const normalizedJerk = swayJerk / (swayLevels.length - 2);
    const smoothness = 1 - Math.min(1, normalizedJerk * 5); // Scale factor of 5 for sensitivity
    
    return Math.max(0, smoothness);
  }

  /**
   * Calculate the variability (standard deviation) of a set of values
   * @param values Array of numeric values
   * @returns The variability measure
   */
  private calculateVariability(values: number[]): number {
    if (!values.length) return 0;
    
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
    const variance = squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
    
    return Math.sqrt(variance);
  }

  /**
   * Match extracted features to known activities using advanced pattern recognition
   * @param features Extracted activity features
   * @param activities List of available activities
   * @returns The best matching activity with confidence score
   */
  private matchActivityToFeatures(features: any, activities: Activity[]): ActivityRecommendation | null {
    // Advanced activity signatures with weighted feature importance using a machine learning-inspired approach
    const activitySignatures: { [key: number]: any } = {
      // Walking - moderate movement, low temperature, low sweat
      1: {
        // Core metrics (higher weight = more important for classification)
        avgSway: { range: [0.3, 0.7], weight: 0.8, fuzzyMatch: true },
        swayVariability: { range: [0.1, 0.4], weight: 0.7, fuzzyMatch: true },
        swayFrequencyScore: { range: [0.3, 0.6], weight: 0.8, fuzzyMatch: true },
        movementSmoothness: { range: [0.4, 0.7], weight: 0.6, fuzzyMatch: true },
        
        // Physiological response
        avgTemperature: { range: [36.5, 37.2], weight: 0.5, fuzzyMatch: true },
        avgMoisture: { range: [0.1, 0.4], weight: 0.4, fuzzyMatch: true },
        
        // Effort metrics
        avgShoulderEffort: { range: [0.2, 0.5], weight: 0.5, fuzzyMatch: true },
        avgStrapTension: { range: [0.3, 0.6], weight: 0.4, fuzzyMatch: true },
        
        // State
        isAtRest: { value: false, weight: 0.9 },
        
        // Additional pattern metrics
        activityIntensity: { range: [0.2, 0.5], weight: 0.7, fuzzyMatch: true },
        bodyAsymmetry: { range: [0, 0.3], weight: 0.3, fuzzyMatch: true },
        tempMoistureCorrelation: { range: [0.1, 0.6], weight: 0.3, fuzzyMatch: true }
      },
      
      // Running - high movement, higher temperature, higher sweat
      2: {
        // Core metrics
        avgSway: { range: [0.6, 0.9], weight: 0.8 },
        swayVariability: { range: [0.3, 0.7], weight: 0.7 },
        swayFrequencyScore: { range: [0.6, 0.9], weight: 0.9 }, // Strong rhythmic pattern
        movementSmoothness: { range: [0.3, 0.6], weight: 0.6 }, // Less smooth than walking
        
        // Physiological response
        avgTemperature: { range: [37.0, 38.0], weight: 0.6 },
        avgMoisture: { range: [0.5, 0.9], weight: 0.7 },
        
        // Effort metrics
        avgShoulderEffort: { range: [0.5, 0.8], weight: 0.6 },
        avgStrapTension: { range: [0.5, 0.8], weight: 0.5 },
        
        // Rate of change metrics
        swayRateOfChange: { range: [0.2, 0.5], weight: 0.7 },
        moistureRateOfChange: { range: [0.01, 0.05], weight: 0.4 },
        
        // State
        isAtRest: { value: false, weight: 0.9 },
        
        // Additional pattern metrics
        activityIntensity: { range: [0.6, 0.9], weight: 0.8 },
        bodyAsymmetry: { range: [0, 0.4], weight: 0.3 },
        tempMoistureCorrelation: { range: [0.5, 0.9], weight: 0.5 }
      },
      
      // Yoga - low movement, moderate temperature
      3: {
        // Core metrics
        avgSway: { range: [0.1, 0.4], weight: 0.8 },
        swayVariability: { range: [0.0, 0.2], weight: 0.7 },
        swayFrequencyScore: { range: [0.1, 0.3], weight: 0.6 },
        movementSmoothness: { range: [0.7, 0.9], weight: 0.8 }, // Very smooth movements
        
        // Physiological response
        avgTemperature: { range: [36.7, 37.5], weight: 0.5 },
        avgMoisture: { range: [0.2, 0.6], weight: 0.4 },
        
        // Effort metrics
        avgShoulderEffort: { range: [0.1, 0.4], weight: 0.6 },
        avgStrapTension: { range: [0.1, 0.3], weight: 0.5 },
        
        // Rate of change metrics
        swayRateOfChange: { range: [0.05, 0.2], weight: 0.6 },
        
        // State
        isAtRest: { value: false, weight: 0.7 },
        
        // Additional pattern metrics
        activityIntensity: { range: [0.2, 0.4], weight: 0.5 },
        bodyAsymmetry: { range: [0, 0.2], weight: 0.7 }, // Low asymmetry expected in yoga
        tempMoistureCorrelation: { range: [0.3, 0.7], weight: 0.4 }
      },
      
      // Sleeping/Resting - minimal movement, lower temperature
      4: {
        // Core metrics
        avgSway: { range: [0.0, 0.1], weight: 0.9 },
        swayVariability: { range: [0.0, 0.1], weight: 0.8 },
        swayFrequencyScore: { range: [0.0, 0.1], weight: 0.7 },
        movementSmoothness: { range: [0.8, 1.0], weight: 0.6 }, // Very smooth (little movement)
        
        // Physiological response
        avgTemperature: { range: [36.0, 36.8], weight: 0.5 },
        avgMoisture: { range: [0.0, 0.2], weight: 0.4 },
        
        // Effort metrics
        avgShoulderEffort: { range: [0.0, 0.1], weight: 0.7 },
        avgStrapTension: { range: [0.0, 0.2], weight: 0.6 },
        
        // Rate of change metrics
        swayRateOfChange: { range: [0.0, 0.05], weight: 0.8 },
        moistureRateOfChange: { range: [0.0, 0.01], weight: 0.5 },
        tempRateOfChange: { range: [0.0, 0.01], weight: 0.5 },
        
        // State
        isAtRest: { value: true, weight: 0.9 },
        
        // Additional pattern metrics
        activityIntensity: { range: [0.0, 0.1], weight: 0.8 },
        bodyAsymmetry: { range: [0, 0.1], weight: 0.3 },
        tempMoistureCorrelation: { range: [0.0, 0.3], weight: 0.3 }
      },
      
      // Weight lifting - moderate movement, high shoulder effort
      5: {
        // Core metrics
        avgSway: { range: [0.2, 0.5], weight: 0.7 },
        swayVariability: { range: [0.1, 0.3], weight: 0.6 },
        swayFrequencyScore: { range: [0.3, 0.7], weight: 0.8 }, // Rhythmic lifting patterns
        movementSmoothness: { range: [0.2, 0.5], weight: 0.7 }, // Less smooth due to effort
        
        // Physiological response
        avgTemperature: { range: [37.0, 38.0], weight: 0.6 },
        avgMoisture: { range: [0.4, 0.8], weight: 0.5 },
        
        // Effort metrics - critical for weight lifting detection
        avgShoulderEffort: { range: [0.7, 1.0], weight: 0.9 },
        avgShoulderValue: { range: [0.7, 1.0], weight: 0.9 },
        avgStrapTension: { range: [0.6, 0.9], weight: 0.8 },
        
        // Rate of change metrics
        shoulderVariability: { range: [0.2, 0.5], weight: 0.8 },
        
        // State
        isAtRest: { value: false, weight: 0.7 },
        
        // Additional pattern metrics
        activityIntensity: { range: [0.5, 0.8], weight: 0.7 },
        bodyAsymmetry: { range: [0.1, 0.4], weight: 0.4 }, // Some asymmetry possible
        tempMoistureCorrelation: { range: [0.4, 0.8], weight: 0.5 },
        swayTensionCorrelation: { range: [0.6, 0.9], weight: 0.7 } // Strong correlation expected
      },
      
      // Dancing - high movement, variable sway
      6: {
        // Core metrics
        avgSway: { range: [0.7, 1.0], weight: 0.9 },
        swayVariability: { range: [0.4, 0.8], weight: 0.9 }, // High variability is key
        swayFrequencyScore: { range: [0.7, 1.0], weight: 0.9 }, // Strong rhythmic patterns
        movementSmoothness: { range: [0.5, 0.8], weight: 0.7 }, // Fairly smooth but dynamic
        
        // Physiological response
        avgTemperature: { range: [37.0, 38.2], weight: 0.6 },
        avgMoisture: { range: [0.5, 0.9], weight: 0.6 },
        
        // Effort metrics
        avgShoulderEffort: { range: [0.4, 0.7], weight: 0.6 },
        avgStrapTension: { range: [0.5, 0.8], weight: 0.5 },
        
        // Rate of change metrics
        swayRateOfChange: { range: [0.2, 0.6], weight: 0.8 }, // High rate of change
        
        // State
        isAtRest: { value: false, weight: 0.9 },
        
        // Additional pattern metrics
        activityIntensity: { range: [0.6, 0.9], weight: 0.8 },
        bodyAsymmetry: { range: [0.1, 0.5], weight: 0.4 }, // Some asymmetry allowed
        shoulderFrequencyScore: { range: [0.5, 0.9], weight: 0.7 } // Rhythmic upper body movement
      }
    };
    
    // Early detection for prolonged rest periods
    if (features.isAtRest && features.restDuration > 30) {
      const restActivity = activities.find(a => a.id === 4); // Resting/Sleeping
      if (restActivity) {
        return {
          activityId: restActivity.id,
          activityName: restActivity.name,
          confidence: 0.95,
          description: "Extended period of rest detected with high confidence."
        };
      }
    }
    
    // Multi-factor activity scoring with weighted features
    const activityScores = activities.map(activity => {
      // Skip if no signature for this activity
      if (!activitySignatures[activity.id]) return { activity, score: 0, factorScores: {} };
      
      const signature = activitySignatures[activity.id];
      let totalScore = 0;
      let totalWeight = 0;
      const factorScores: {[key: string]: number} = {};
      
      // Process each feature in the signature
      Object.entries(signature).forEach(([key, spec]: [string, any]) => {
        const weight = spec.weight || 1.0;
        totalWeight += weight;
        
        if (key === 'isAtRest' && 'value' in spec) {
          // Boolean match
          const match = features[key] === spec.value ? 1.0 : 0.0;
          totalScore += match * weight;
          factorScores[key] = match;
        } 
        else if ('range' in spec) {
          // Range-based feature matching with fuzzy boundaries
          const [min, max] = spec.range;
          const featureValue = features[key] || 0;
          let featureScore = 0;
          
          if (featureValue >= min && featureValue <= max) {
            // Perfect match
            featureScore = 1.0;
          } else {
            // Calculate distance from range with fuzzy boundaries
            const rangeMidpoint = (min + max) / 2;
            const rangeWidth = max - min;
            
            if (rangeWidth === 0) {
              // Handle exact value match
              featureScore = featureValue === min ? 1.0 : 0.0;
            } else {
              // Gaussian-like fuzzy matching
              const distance = Math.abs(featureValue - rangeMidpoint);
              const normalizedDistance = distance / (rangeWidth / 2);
              featureScore = Math.exp(-normalizedDistance * normalizedDistance);
            }
          }
          
          totalScore += featureScore * weight;
          factorScores[key] = featureScore;
        }
      });
      
      const weightedScore = totalWeight > 0 ? totalScore / totalWeight : 0;
      
      return {
        activity,
        score: weightedScore,
        factorScores // Tracking individual feature scores for explainability
      };
    });
    
    // Find the best match and second best for confidence calculation
    const sortedScores = [...activityScores].sort((a, b) => b.score - a.score);
    const bestMatch = sortedScores[0] || { activity: null, score: 0, factorScores: {} };
    const secondBestMatch = sortedScores[1] || { activity: null, score: 0, factorScores: {} };
    
    // Calculate confidence based on both absolute score and margin between top matches
    let confidence = bestMatch.score;
    
    // Adjust confidence based on margin between top scores (if we have multiple activities)
    if (secondBestMatch.activity && secondBestMatch.score > 0) {
      const margin = bestMatch.score - secondBestMatch.score;
      // Boost confidence if there's a clear winner, reduce if close match
      confidence = (bestMatch.score * 0.7) + (margin * 2.0 * 0.3);
    }
    
    // Ensure confidence is in valid range
    confidence = Math.min(1.0, Math.max(0.0, confidence));
    
    // Identify key determining factors
    const strongFactors = Object.entries(bestMatch.factorScores || {})
      .filter(([_, score]) => score > 0.8)
      .map(([key, _]) => key);
    
    // Only return if we have a reasonable confidence
    if (bestMatch.score >= 0.62 && bestMatch.activity) {
      // Generate natural language description based on top contributing factors
      let description = "Detected based on ";
      
      if (strongFactors.length > 0) {
        // Translate technical factors to user-friendly terms
        const factorDescriptions: {[key: string]: string} = {
          avgSway: "breast sway patterns",
          swayVariability: "movement variability",
          swayFrequencyScore: "rhythmic movement",
          movementSmoothness: "movement smoothness",
          activityIntensity: "activity intensity",
          avgShoulderEffort: "shoulder strain",
          avgStrapTension: "strap tension",
          bodyAsymmetry: "body symmetry",
          isAtRest: "rest state"
        };
        
        // Select up to 3 top factors for explanation
        const descriptionFactors = strongFactors.slice(0, 3)
          .map(f => factorDescriptions[f] || f)
          .filter(Boolean);
        
        if (descriptionFactors.length > 0) {
          description += descriptionFactors.join(", ");
        } else {
          description += "overall movement and biometric patterns";
        }
      } else {
        description += "overall body metrics and movement signature";
      }
      
      return {
        activityId: bestMatch.activity.id,
        activityName: bestMatch.activity.name,
        confidence: confidence,
        description: `${description}. Confidence: ${Math.round(confidence * 100)}%.`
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
    // Default recommendations by activity type
    const activityRecommendations: { [key: number]: { left: number, right: number, reason: string } } = {
      // Walking
      1: {
        left: 40,
        right: 40,
        reason: "Moderate support for walking provides comfort while maintaining natural movement."
      },
      // Running
      2: {
        left: 70,
        right: 70,
        reason: "Higher support reduces strain during high-impact activities like running."
      },
      // Yoga
      3: {
        left: 30,
        right: 30,
        reason: "Lower support for flexibility during yoga and stretching exercises."
      },
      // Resting/Sleeping
      4: {
        left: 20,
        right: 20,
        reason: "Minimal support for comfort during rest periods."
      },
      // Weight lifting
      5: {
        left: 80,
        right: 80,
        reason: "Maximum support to reduce strain during weight lifting and strength training."
      },
      // Dancing
      6: {
        left: 60,
        right: 60,
        reason: "Enhanced support with flexibility for dance movements and performance."
      }
    };
    
    let recommendation = activityRecommendations[activity.id] || { 
      left: 50, 
      right: 50, 
      reason: "Balanced support for general activities." 
    };
    
    // Apply personalization based on readings
    // 1. Adjust for temperature - higher temp = more lift
    const avgTemp = (reading.leftTemperature + reading.rightTemperature) / 2;
    if (avgTemp > 37.5) {
      recommendation.left += 5;
      recommendation.right += 5;
      recommendation.reason += " Increased support due to elevated body temperature.";
    }
    
    // 2. Adjust for moisture - higher moisture = more lift
    if (reading.moistureLevel > 0.7) {
      recommendation.left += 5;
      recommendation.right += 5;
      recommendation.reason += " Added support to compensate for increased perspiration.";
    }
    
    // 3. Check for asymmetry
    const tempDiff = Math.abs(reading.leftTemperature - reading.rightTemperature);
    if (tempDiff > 0.5) {
      const higherSide = reading.leftTemperature > reading.rightTemperature ? 'left' : 'right';
      recommendation[higherSide] += 10;
      recommendation.reason += ` Adjusted for temperature asymmetry with more support on ${higherSide} side.`;
    }
    
    // Ensure values are within valid range
    recommendation.left = Math.min(100, Math.max(0, recommendation.left));
    recommendation.right = Math.min(100, Math.max(0, recommendation.right));
    
    return {
      leftLift: recommendation.left,
      rightLift: recommendation.right,
      reason: recommendation.reason,
      confidence: 0.85 // High confidence since based on activity + personalization
    };
  }

  /**
   * Generate default lift recommendation when no activity is detected
   * @param reading The latest device reading
   * @returns Basic lift recommendation
   */
  private generateDefaultLiftRecommendation(reading: Reading): LiftRecommendation {
    // Start with a baseline recommendation
    let recommendation = {
      leftLift: 40,
      rightLift: 40,
      reason: "Balanced support for everyday comfort.",
      confidence: 0.7
    };
    
    // Adjust based on available metrics
    
    // Temperature adjustment
    const avgTemp = (reading.leftTemperature + reading.rightTemperature) / 2;
    if (avgTemp > 37.2) {
      recommendation.leftLift += 10;
      recommendation.rightLift += 10;
      recommendation.reason += " Increased support due to elevated body temperature.";
    } else if (avgTemp < 36.2) {
      recommendation.leftLift -= 5;
      recommendation.rightLift -= 5;
      recommendation.reason += " Decreased support due to lower body temperature.";
    }
    
    // Moisture adjustment
    if (reading.moistureLevel > 0.6) {
      recommendation.leftLift += 10;
      recommendation.rightLift += 10;
      recommendation.reason += " Added support to compensate for increased moisture.";
    }
    
    // Rest state adjustment
    if (reading.isAtRest) {
      recommendation.leftLift -= 10;
      recommendation.rightLift -= 10;
      recommendation.reason += " Reduced support for comfort during rest.";
    }
    
    // Shoulder effort adjustment (if available)
    if (reading.shoulderEffortLevel && reading.shoulderEffortLevel > 0.7) {
      recommendation.leftLift += 15;
      recommendation.rightLift += 15;
      recommendation.reason += " Increased support to reduce shoulder strain.";
    }
    
    // Ensure values are within valid range
    recommendation.leftLift = Math.min(100, Math.max(10, recommendation.leftLift));
    recommendation.rightLift = Math.min(100, Math.max(10, recommendation.rightLift));
    
    return recommendation;
  }
}

export const aiService = new AIService();