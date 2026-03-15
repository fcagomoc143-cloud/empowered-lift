import { db } from "../db";
import { safetyReports } from "@shared/schema";

const seedData = [
  {
    userId: 1,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    userName: "Michael Johnson",
    datePosted: new Date(),
    location: "Central Park, Near Fountain",
    description: "A man in a dark hoodie was following a woman for about 15 minutes. When she stopped, he would stop too. He left when she approached a group of people. Tall, slim build, approximately 30-40 years old.",
    upvotes: 24,
    downvotes: 2,
    commentCount: 12,
    tags: ["night", "stalking", "park"],
    verified: true,
    verifiedByAuthorities: false,
    category: "Following",
    region: "Midtown",
    isAnonymous: false,
    latitude: 40.785091,
    longitude: -73.968285
  },
  {
    userId: 2,
    image: "https://randomuser.me/api/portraits/men/44.jpg",
    userName: "David Rodriguez",
    datePosted: new Date(),
    location: "Club Apex, Downtown",
    description: "I noticed a man dropping something into a woman's drink when she wasn't looking. I alerted the bartender and security immediately. The man was removed from the club. Be careful at Club Apex!",
    upvotes: 56,
    downvotes: 1,
    commentCount: 23,
    tags: ["club", "drinks", "nightlife"],
    verified: true,
    verifiedByAuthorities: true,
    category: "Drink Spiking",
    region: "Downtown",
    isAnonymous: false,
    latitude: 40.712776,
    longitude: -74.005974
  },
  {
    userId: 3,
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    userName: "Thomas Wilson",
    datePosted: new Date(),
    location: "Subway Station 42nd Street",
    description: "A man was aggressively approaching women waiting for the train, getting too close and making inappropriate comments. He was wearing a gray business suit with a blue tie. Police were called but he left before they arrived.",
    upvotes: 37,
    downvotes: 4,
    commentCount: 15,
    tags: ["subway", "harassment", "transit"],
    verified: true,
    verifiedByAuthorities: false,
    category: "Aggressive Behavior",
    region: "Times Square",
    isAnonymous: false,
    latitude: 40.755580,
    longitude: -73.987565
  },
  {
    userId: 4,
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    userName: "Jason Chen",
    datePosted: new Date(),
    location: "Riverside Park, North Section",
    description: "A man in a dark van was slowly driving alongside the running path taking photos of women joggers. White van, partial plate ABC-12**. Police have been notified and said they would increase patrols in the area.",
    upvotes: 42,
    downvotes: 1,
    commentCount: 18,
    tags: ["park", "running", "photography", "vehicle"],
    verified: true,
    verifiedByAuthorities: false,
    category: "Inappropriate Photography",
    region: "Upper West Side",
    isAnonymous: false,
    latitude: 40.807985,
    longitude: -73.971732
  },
  {
    userId: 5,
    image: "https://randomuser.me/api/portraits/men/89.jpg",
    userName: "Alex Thompson",
    datePosted: new Date(),
    location: "Grand Central Terminal",
    description: "A man was targeting women traveling alone, offering to help with luggage then trying to get them to leave the station with him. Security was alerted. Medium height, 40-50 years, well-dressed in a dark suit.",
    upvotes: 63,
    downvotes: 2,
    commentCount: 27,
    tags: ["travel", "station", "scam", "predator"],
    verified: true,
    verifiedByAuthorities: true,
    category: "Sexual Predator Behavior",
    region: "Midtown East",
    isAnonymous: false,
    latitude: 40.752774,
    longitude: -73.977325
  }
];

async function seedSafetyReports() {
  try {
    console.log("Starting to seed safety reports...");
    
    // Clear existing data
    await db.delete(safetyReports);
    console.log("Existing safety reports cleared");
    
    // Insert new data
    for (const report of seedData) {
      await db.insert(safetyReports).values({
        userId: report.userId,
        image: report.image,
        userName: report.userName,
        datePosted: report.datePosted,
        location: report.location,
        description: report.description,
        upvotes: report.upvotes,
        downvotes: report.downvotes,
        commentCount: report.commentCount,
        tags: report.tags,
        verified: report.verified,
        verifiedByAuthorities: report.verifiedByAuthorities,
        category: report.category,
        region: report.region,
        isAnonymous: report.isAnonymous,
        latitude: report.latitude,
        longitude: report.longitude
      });
    }
    
    console.log(`Successfully seeded ${seedData.length} safety reports`);
  } catch (error) {
    console.error("Error seeding safety reports:", error);
  }
}

// Export the function to be called from elsewhere
export { seedSafetyReports };

// Execute seeding function
seedSafetyReports()
  .then(() => {
    console.log("Seeding complete!");
  })
  .catch((error) => {
    console.error("Seeding failed:", error);
  });