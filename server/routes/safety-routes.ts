import express, { Request, Response } from 'express';
import { db } from '../db';
import { safetyReports } from '@shared/schema';
import { desc, eq } from 'drizzle-orm';

const router = express.Router();

// Get all safety reports
router.get('/safety-reports', async (req: Request, res: Response) => {
  try {
    const reports = await db.select().from(safetyReports).orderBy(desc(safetyReports.datePosted));
    return res.json(reports);
  } catch (error) {
    console.error('Error fetching safety reports:', error);
    return res.status(500).json({ message: 'Failed to fetch safety reports' });
  }
});

// Get safety reports by category
router.get('/safety-reports/category/:category', async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    const reports = await db
      .select()
      .from(safetyReports)
      .where(eq(safetyReports.category, category))
      .orderBy(desc(safetyReports.datePosted));
    
    return res.json(reports);
  } catch (error) {
    console.error('Error fetching safety reports by category:', error);
    return res.status(500).json({ message: 'Failed to fetch safety reports by category' });
  }
});

// Get safety report by ID
router.get('/safety-reports/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const [report] = await db
      .select()
      .from(safetyReports)
      .where(eq(safetyReports.id, parseInt(id)));
    
    if (!report) {
      return res.status(404).json({ message: 'Safety report not found' });
    }
    
    return res.json(report);
  } catch (error) {
    console.error('Error fetching safety report:', error);
    return res.status(500).json({ message: 'Failed to fetch safety report' });
  }
});

// Create a new safety report
router.post('/safety-reports', async (req: Request, res: Response) => {
  try {
    const reportData = req.body;
    
    // Set default userId if missing (for demonstration)
    if (!reportData.userId) {
      reportData.userId = 1; // Default user ID
    }
    
    const [newReport] = await db
      .insert(safetyReports)
      .values(reportData)
      .returning();
    
    return res.status(201).json(newReport);
  } catch (error) {
    console.error('Error creating safety report:', error);
    return res.status(500).json({ message: 'Failed to create safety report' });
  }
});

// Upvote a safety report
router.post('/safety-reports/:id/upvote', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // First get the current report
    const [report] = await db
      .select()
      .from(safetyReports)
      .where(eq(safetyReports.id, parseInt(id)));
    
    if (!report) {
      return res.status(404).json({ message: 'Safety report not found' });
    }
    
    // Update the upvotes count
    const [updatedReport] = await db
      .update(safetyReports)
      .set({ upvotes: report.upvotes + 1 })
      .where(eq(safetyReports.id, parseInt(id)))
      .returning();
    
    return res.json(updatedReport);
  } catch (error) {
    console.error('Error upvoting safety report:', error);
    return res.status(500).json({ message: 'Failed to upvote safety report' });
  }
});

// Downvote a safety report
router.post('/safety-reports/:id/downvote', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // First get the current report
    const [report] = await db
      .select()
      .from(safetyReports)
      .where(eq(safetyReports.id, parseInt(id)));
    
    if (!report) {
      return res.status(404).json({ message: 'Safety report not found' });
    }
    
    // Update the downvotes count
    const [updatedReport] = await db
      .update(safetyReports)
      .set({ downvotes: report.downvotes + 1 })
      .where(eq(safetyReports.id, parseInt(id)))
      .returning();
    
    return res.json(updatedReport);
  } catch (error) {
    console.error('Error downvoting safety report:', error);
    return res.status(500).json({ message: 'Failed to downvote safety report' });
  }
});

// Seed safety reports for testing
router.get('/seed', async (req: Request, res: Response) => {
  try {
    // Delete existing reports
    await db.delete(safetyReports);
    
    const seedData = [
      {
        userId: 1,
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        userName: "David Johnson",
        // Don't include datePosted as it will use the default NOW() value
        location: "Central Park, Near Fountain",
        description: "A man in a dark hoodie was following people for about 15 minutes. When someone stopped, he would stop too. He left when approached by a group. Tall, slim build, approximately 30-40 years old.",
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
        userName: "Michael Rodriguez",
        // Don't include datePosted as it will use the default NOW() value
        location: "Club Apex, Downtown",
        description: "I noticed a man dropping something into someone's drink when they weren't looking. I alerted the bartender and security immediately. The man was removed from the club. Be careful at Club Apex!",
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
        // Don't include datePosted as it will use the default NOW() value
        location: "Subway Station 42nd Street",
        description: "A man was aggressively approaching people waiting for the train, getting too close and making inappropriate comments. He was wearing a gray business suit with a blue tie. Police were called but he left before they arrived.",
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
        userName: "James Chen",
        // Don't include datePosted as it will use the default NOW() value
        location: "Riverside Park, North Section",
        description: "A man in a dark van was slowly driving alongside the running path taking photos of joggers. White van, partial plate ABC-12**. Police have been notified and said they would increase patrols in the area.",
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
        userName: "Ryan Thompson",
        // Don't include datePosted as it will use the default NOW() value
        location: "Grand Central Terminal",
        description: "A man was targeting people traveling alone, offering to help with luggage then trying to get them to leave the station with him. Security was alerted. Medium height, 40-50 years, well-dressed in a dark suit.",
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
    
    for (const report of seedData) {
      await db.insert(safetyReports).values({
        userId: report.userId,
        image: report.image,
        userName: report.userName,
        // Omit datePosted field to use the default NOW() value provided by the database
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
    
    return res.json({ message: `Successfully seeded ${seedData.length} safety reports` });
  } catch (error) {
    console.error('Error seeding safety reports:', error);
    return res.status(500).json({ message: 'Failed to seed safety reports' });
  }
});

export default router;