import { storage } from "../storage";
import { InsertReading, Reading, User } from "../../shared/schema";

// Define the Safety Risk Level
export type SafetyRiskLevel = 'low' | 'medium' | 'high';

// Define the Safety Context
export interface SafetyContext {
  location: string;
  timeOfDay: string;
  activityType: string;
  crowdDensity: string;
  lightingCondition: string;
  weatherCondition: string;
}

// Define the Safety Recommendation
export interface SafetyRecommendation {
  id: number;
  title: string;
  description: string;
  actionSteps: string[];
  riskLevel: SafetyRiskLevel;
  priority: number;
  contextTags: string[];
  sentimentScore?: number;
  confidenceScore: number;
}

// Define the Personalized Safety Profile
interface SafetyProfile {
  userId: number;
  riskTolerance: number; // 0-100 scale, lower means more cautious
  safetyPreferences: {
    notificationFrequency: 'low' | 'medium' | 'high';
    shareTravelStatus: boolean;
    emergencyContactsEnabled: boolean;
  };
  historicalRiskExposure: number; // 0-100 scale
  mostFrequentContexts: string[];
  responsePatterns: {
    followsAdvice: number; // 0-100 scale
    takesPreventiveActions: number; // 0-100 scale
  };
}

class SafetyService {
  // Sample safety recommendation data (in a real app, this would be in a database)
  private safetyRecommendations: SafetyRecommendation[] = [
    {
      id: 1,
      title: "Avoid Dimly Lit Areas",
      description: "You're in an area with poor lighting conditions, which can increase safety risks.",
      actionSteps: [
        "Move to a well-lit area",
        "Share your location with a trusted contact",
        "Consider using the SOS feature if you feel threatened"
      ],
      riskLevel: "medium",
      priority: 8,
      contextTags: ["night", "poor-lighting", "isolated", "urban"],
      confidenceScore: 0.85
    },
    {
      id: 2,
      title: "High Crowd Density Alert",
      description: "You're in a densely crowded area which may increase risk of unwanted contact or pickpocketing.",
      actionSteps: [
        "Keep your belongings secure",
        "Maintain awareness of your surroundings",
        "Consider moving to a less crowded area"
      ],
      riskLevel: "medium",
      priority: 7,
      contextTags: ["crowded", "urban", "event", "daytime"],
      confidenceScore: 0.78
    },
    {
      id: 3,
      title: "Late Night Travel Advisory",
      description: "You're traveling late at night, which may present increased safety concerns.",
      actionSteps: [
        "Use trusted transportation services",
        "Share your trip with trusted contacts",
        "Avoid isolated areas",
        "Keep emergency contacts readily accessible"
      ],
      riskLevel: "high",
      priority: 9,
      contextTags: ["night", "travel", "isolated", "urban"],
      confidenceScore: 0.92
    },
    {
      id: 4,
      title: "Unusual Movement Pattern Alert",
      description: "Your movement patterns suggest potential distress or unusual conditions.",
      actionSteps: [
        "Confirm your status in the app",
        "Use voice commands to report situation if needed",
        "Emergency contacts will be notified if no response"
      ],
      riskLevel: "high",
      priority: 10,
      contextTags: ["unusual-pattern", "potential-distress", "monitoring"],
      confidenceScore: 0.88
    },
    {
      id: 5,
      title: "Weather Safety Advisory",
      description: "Current weather conditions may affect your safety and movement.",
      actionSteps: [
        "Seek appropriate shelter",
        "Adjust travel plans if necessary",
        "Monitor weather updates"
      ],
      riskLevel: "medium",
      priority: 6,
      contextTags: ["weather", "outdoor", "travel"],
      confidenceScore: 0.75
    },
    {
      id: 6,
      title: "Isolated Area Alert",
      description: "You appear to be in an isolated area with few people nearby.",
      actionSteps: [
        "Share your location with trusted contacts",
        "Stay on well-traveled paths",
        "Consider moving to more populated areas"
      ],
      riskLevel: "high",
      priority: 8,
      contextTags: ["isolated", "low-population", "outdoor"],
      confidenceScore: 0.82
    },
    {
      id: 7,
      title: "Unfamiliar Location Notice",
      description: "You're in an area you don't frequently visit, which may require additional awareness.",
      actionSteps: [
        "Familiarize yourself with your surroundings",
        "Note nearby safe locations like stores or public buildings",
        "Keep navigation tools ready"
      ],
      riskLevel: "low",
      priority: 5,
      contextTags: ["unfamiliar", "travel", "new-location"],
      confidenceScore: 0.70
    },
    {
      id: 8,
      title: "Public Transportation Advisory",
      description: "Safety tips while using public transportation in current conditions.",
      actionSteps: [
        "Stay alert and aware of your surroundings",
        "Keep valuables secure and out of sight",
        "Sit near the driver or in populated train cars"
      ],
      riskLevel: "low",
      priority: 4,
      contextTags: ["public-transport", "travel", "urban"],
      confidenceScore: 0.65
    },
    {
      id: 9,
      title: "Nightlife Safety Reminder",
      description: "Enhanced safety precautions for evening social activities.",
      actionSteps: [
        "Keep beverages in sight at all times",
        "Use buddy system when going out",
        "Plan your return transportation in advance",
        "Check in with contacts periodically"
      ],
      riskLevel: "medium",
      priority: 7,
      contextTags: ["nightlife", "social", "evening", "urban"],
      confidenceScore: 0.80
    },
    {
      id: 10,
      title: "Exercise Route Safety",
      description: "Safety considerations for your current exercise route and conditions.",
      actionSteps: [
        "Stick to well-traveled paths",
        "Vary your routine occasionally for unpredictability",
        "Consider workout buddy for isolated areas",
        "Share your exercise plan with someone"
      ],
      riskLevel: "low",
      priority: 3,
      contextTags: ["exercise", "outdoor", "routine"],
      confidenceScore: 0.68
    }
  ];

  // Sample user safety profiles (in a real app, this would be in a database)
  private userSafetyProfiles: Map<number, SafetyProfile> = new Map();

  constructor() {
    // Initialize some sample user safety profiles
    this.userSafetyProfiles.set(1, {
      userId: 1,
      riskTolerance: 65,
      safetyPreferences: {
        notificationFrequency: 'medium',
        shareTravelStatus: true,
        emergencyContactsEnabled: true
      },
      historicalRiskExposure: 35,
      mostFrequentContexts: ['urban', 'daytime', 'work-commute'],
      responsePatterns: {
        followsAdvice: 80,
        takesPreventiveActions: 75
      }
    });
  }

  /**
   * Get a user's safety profile or create a default one if it doesn't exist
   */
  async getUserSafetyProfile(userId: number): Promise<SafetyProfile> {
    if (!this.userSafetyProfiles.has(userId)) {
      // Create a default safety profile for new users
      const defaultProfile: SafetyProfile = {
        userId,
        riskTolerance: 50, // Medium risk tolerance by default
        safetyPreferences: {
          notificationFrequency: 'medium',
          shareTravelStatus: true,
          emergencyContactsEnabled: true
        },
        historicalRiskExposure: 30, // Low-medium historical exposure by default
        mostFrequentContexts: ['unknown'],
        responsePatterns: {
          followsAdvice: 50,
          takesPreventiveActions: 50
        }
      };
      this.userSafetyProfiles.set(userId, defaultProfile);
    }
    
    return this.userSafetyProfiles.get(userId)!;
  }

  /**
   * Update a user's safety profile
   */
  async updateUserSafetyProfile(userId: number, profile: Partial<SafetyProfile>): Promise<SafetyProfile> {
    const existingProfile = await this.getUserSafetyProfile(userId);
    const updatedProfile = { ...existingProfile, ...profile };
    this.userSafetyProfiles.set(userId, updatedProfile);
    return updatedProfile;
  }

  /**
   * Get safety context based on user readings and device data
   */
  async getSafetyContext(userId: number): Promise<SafetyContext> {
    // Get the user's device
    const device = await storage.getDeviceByUserId(userId);
    if (!device) {
      throw new Error('No device found for user');
    }
    
    // Get latest device readings
    const latestReading = await storage.getLatestReading(device.id);
    
    // In a real implementation, we would use device readings to determine
    // context factors like location, time, movement patterns, etc.
    // Here we're using simplified mock data for demonstration
    
    // Determine time of day
    const currentHour = new Date().getHours();
    let timeOfDay = 'daytime';
    if (currentHour < 6 || currentHour >= 22) {
      timeOfDay = 'night';
    } else if (currentHour < 9 || currentHour >= 18) {
      timeOfDay = 'evening/morning';
    }
    
    // Determine activity type based on readings
    let activityType = 'stationary';
    if (latestReading) {
      // Use sway level as a simple proxy for activity
      if (latestReading.swayLevel > 70) {
        activityType = 'high-activity';
      } else if (latestReading.swayLevel > 30) {
        activityType = 'moderate-activity';
      }
    }
    
    return {
      location: 'urban', // In a real app, we would use geolocation
      timeOfDay,
      activityType,
      crowdDensity: 'medium', // In a real app, this could come from location APIs
      lightingCondition: timeOfDay === 'night' ? 'low' : 'good',
      weatherCondition: 'clear' // In a real app, this would come from weather APIs
    };
  }

  /**
   * Generate personalized safety recommendations based on user profile and context
   */
  async getPersonalizedRecommendations(userId: number): Promise<SafetyRecommendation[]> {
    // Get user profile
    const profile = await this.getUserSafetyProfile(userId);
    
    // Get safety context
    const context = await this.getSafetyContext(userId);
    
    // Filter and score recommendations based on context and user profile
    const scoredRecommendations = this.safetyRecommendations.map(recommendation => {
      // Compute relevance score based on context matching
      let contextRelevance = 0;
      recommendation.contextTags.forEach(tag => {
        // Check if tag matches any of the context values
        if (
          context.activityType.includes(tag) ||
          context.crowdDensity.includes(tag) ||
          context.lightingCondition.includes(tag) ||
          context.location.includes(tag) ||
          context.timeOfDay.includes(tag) ||
          context.weatherCondition.includes(tag)
        ) {
          contextRelevance += 0.2; // 20% boost for each matching context factor
        }
      });
      
      // Adjust for user risk tolerance (lower tolerance = higher score for recommendations)
      const riskToleranceAdjustment = (100 - profile.riskTolerance) / 100;
      
      // Adjust for risk level of the recommendation
      const riskLevelScore = 
        recommendation.riskLevel === 'high' ? 0.9 : 
        recommendation.riskLevel === 'medium' ? 0.6 : 0.3;
      
      // Compute personalized relevance score
      const personalizedScore = 
        (recommendation.confidenceScore * 0.4) + // Base confidence
        (contextRelevance * 0.3) + // Context relevance
        (riskLevelScore * 0.2 * riskToleranceAdjustment) + // Risk adjusted for user tolerance
        (recommendation.priority / 10 * 0.1); // Priority factor
      
      return {
        ...recommendation,
        confidenceScore: Math.min(0.99, personalizedScore) // Cap at 0.99
      };
    });
    
    // Sort by personalized score and take top recommendations
    return scoredRecommendations
      .sort((a, b) => b.confidenceScore - a.confidenceScore)
      .slice(0, 3); // Return top 3 recommendations
  }

  /**
   * Process user feedback on safety recommendations to improve future suggestions
   */
  async processFeedback(
    userId: number, 
    recommendationId: number, 
    helpful: boolean, 
    actionTaken: boolean
  ): Promise<void> {
    const profile = await this.getUserSafetyProfile(userId);
    
    // Update response patterns based on feedback
    const responsePatterns = { ...profile.responsePatterns };
    
    if (helpful) {
      // Incrementally increase "follows advice" score if recommendation was helpful
      responsePatterns.followsAdvice = Math.min(100, responsePatterns.followsAdvice + 2);
    } else {
      // Decrement if not helpful
      responsePatterns.followsAdvice = Math.max(0, responsePatterns.followsAdvice - 1);
    }
    
    if (actionTaken) {
      // Incrementally increase "takes preventive actions" score if action was taken
      responsePatterns.takesPreventiveActions = Math.min(100, responsePatterns.takesPreventiveActions + 2);
    }
    
    // Update profile with new response patterns
    await this.updateUserSafetyProfile(userId, { responsePatterns });
  }

  /**
   * Generate a safety score based on current context and user profile
   * Returns a score from 0-100, where higher means safer
   */
  async calculateSafetyScore(userId: number): Promise<number> {
    const context = await this.getSafetyContext(userId);
    const profile = await this.getUserSafetyProfile(userId);
    
    // Base score starts at 70 (moderately safe by default)
    let safetyScore = 70;
    
    // Adjust for time of day
    if (context.timeOfDay === 'night') {
      safetyScore -= 15;
    } else if (context.timeOfDay === 'evening/morning') {
      safetyScore -= 5;
    }
    
    // Adjust for location
    if (context.location === 'urban') {
      // Urban areas can be safer due to more people but have higher crime rates
      safetyScore -= 5;
    } else if (context.location === 'isolated') {
      safetyScore -= 15;
    }
    
    // Adjust for lighting
    if (context.lightingCondition === 'low') {
      safetyScore -= 10;
    }
    
    // Adjust for crowd density
    if (context.crowdDensity === 'high') {
      safetyScore -= 5; // Crowds can be both good (witnesses) and bad (pickpockets)
    } else if (context.crowdDensity === 'low') {
      safetyScore -= 10; // Few people around can be less safe
    }
    
    // Adjust for user's historical exposure to risk
    // Users with higher risk exposure may be in riskier situations frequently
    safetyScore -= profile.historicalRiskExposure / 10;
    
    // Ensure score stays within 0-100 range
    return Math.max(0, Math.min(100, safetyScore));
  }

  /**
   * Process device readings to update safety recommendations
   */
  async processDeviceReadings(deviceId: number, readings: Reading[]): Promise<void> {
    // In a real application, this would analyze patterns in the readings
    // to detect potential safety concerns or unusual patterns
    
    // For example:
    // - Sudden increases in heart rate
    // - Unusual movement patterns
    // - Dramatic changes in pace
    
    // This would also update the user's safety profile based on detected patterns
    
    // Simplified implementation for demonstration
    if (readings.length === 0) return;
    
    // Get the device and associated user
    const device = await storage.getDevice(deviceId);
    if (!device || !device.userId) return;
    
    // Get user profile
    const profile = await this.getUserSafetyProfile(device.userId);
    
    // Update historical risk exposure based on readings
    // In a real app, this would use more sophisticated analysis
    const latestReading = readings[readings.length - 1];
    if (latestReading.swayLevel > 70) { // High sway level might indicate unusual movement or stress
      profile.historicalRiskExposure = Math.min(100, profile.historicalRiskExposure + 1);
    }
    
    // Update user profile
    await this.updateUserSafetyProfile(device.userId, profile);
  }
}

// Create and export singleton instance
export const safetyService = new SafetyService();