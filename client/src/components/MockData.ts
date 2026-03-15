// Sample temperature and moisture data for demonstration
export const generateMockReadings = () => {
  const now = new Date();
  const readings = [];

  // Create readings for the past 24 hours (one per hour)
  for (let i = 0; i < 24; i++) {
    const timestamp = new Date(now.getTime() - (i * 60 * 60 * 1000));
    const hourOfDay = timestamp.getHours();
    
    // Simulate temperature variations throughout the day
    // Higher temperatures during the day, lower at night
    const baseTemp = 34; // Base body temperature
    const hourFactor = Math.abs(12 - hourOfDay) / 12; // 0 at noon, 1 at midnight
    const randomVariation = Math.random() * 1.0 - 0.5; // Random variation between -0.5 and 0.5
    
    const leftTemp = baseTemp + 1.5 * (1 - hourFactor) + randomVariation;
    const rightTemp = baseTemp + 1.2 * (1 - hourFactor) + randomVariation;
    
    // Simulate moisture levels based on time of day
    // Higher during exercise times (morning and evening)
    let baseMoisture = 20; // Base moisture level
    
    // Simulate morning exercise (7-9 AM)
    if (hourOfDay >= 7 && hourOfDay <= 9) {
      baseMoisture += 30 + Math.random() * 20;
    } 
    // Simulate evening exercise (5-7 PM)
    else if (hourOfDay >= 17 && hourOfDay <= 19) {
      baseMoisture += 25 + Math.random() * 15;
    }
    // Add slight random variation
    else {
      baseMoisture += Math.random() * 15;
    }
    
    // Create slightly different moisture levels for left and right
    const leftMoisture = Math.round(baseMoisture + (Math.random() * 5 - 2.5));
    const rightMoisture = Math.round(baseMoisture + (Math.random() * 5 - 2.5));
    
    // Create the reading
    readings.push({
      id: i + 1,
      deviceId: 1,
      timestamp: timestamp.toISOString(),
      leftTemperature: parseFloat(leftTemp.toFixed(1)),
      rightTemperature: parseFloat(rightTemp.toFixed(1)),
      leftMoistureLevel: leftMoisture,
      rightMoistureLevel: rightMoisture,
      moistureLevel: Math.round((leftMoisture + rightMoisture) / 2), // Average for backwards compatibility
      isAtRest: hourOfDay >= 22 || hourOfDay <= 6, // At rest during night hours
      restDuration: hourOfDay >= 22 || hourOfDay <= 6 ? 3600 : 0
    });
  }
  
  return readings;
};

export const getMockLatestReading = () => {
  const readings = generateMockReadings();
  return readings[0]; // The most recent reading
};

export const getMockReadingsHistory = (limit = 24) => {
  const readings = generateMockReadings();
  return readings.slice(0, limit);
};