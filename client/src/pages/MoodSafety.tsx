import { useState } from 'react';
import MoodBasedSafetyEngine from '@/components/MoodBasedSafetyEngine';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, BarChart2, Brain, BookOpen } from 'lucide-react';

export default function MoodSafety() {
  const [activeTab, setActiveTab] = useState('engine');
  
  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2 mb-2">
          <Heart className="h-7 w-7 text-pink-500" />
          Mood-Based Safety
        </h1>
        <p className="text-muted-foreground">
          Receive personalized safety recommendations based on your emotional well-being
        </p>
      </div>
      
      <Tabs defaultValue="engine" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 mb-6">
          <TabsTrigger value="engine" className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            <span>Recommendation Engine</span>
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4" />
            <span>Mood Insights</span>
          </TabsTrigger>
          <TabsTrigger value="about" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            <span>About</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="engine" className="space-y-6">
          <MoodBasedSafetyEngine />
        </TabsContent>
        
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mood Trends Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BarChart2 className="h-5 w-5 text-blue-500" />
                Mood Trends
              </h2>
              <p className="mb-4 text-gray-600">
                Track how your emotional state has changed over time, helping you identify patterns and triggers.
              </p>
              <div className="h-64 flex items-center justify-center bg-gray-100 rounded-md">
                <p className="text-gray-500">Mood tracking chart will appear here after you've generated recommendations.</p>
              </div>
            </div>
            
            {/* Emotional Intelligence Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-500" />
                Emotional Intelligence
              </h2>
              <p className="mb-4 text-gray-600">
                Develop stronger emotional awareness and learn techniques to manage your emotional responses.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Self-Awareness</span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Self-Regulation</span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Social Awareness</span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Relationship Management</span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: '68%' }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Safety Score History */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BarChart2 className="h-5 w-5 text-green-500" />
                Safety Score History
              </h2>
              <p className="mb-4 text-gray-600">
                View how your safety score has changed over time based on your mood metrics.
              </p>
              <div className="h-64 flex items-center justify-center bg-gray-100 rounded-md">
                <p className="text-gray-500">Safety score history will appear here after multiple assessments.</p>
              </div>
            </div>
            
            {/* Emotional Resilience Tips */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-pink-500" />
                Emotional Resilience Tips
              </h2>
              <p className="mb-4 text-gray-600">
                Building emotional resilience helps you better respond to stressful situations.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-pink-100 p-1 rounded-full mr-2 mt-0.5">
                    <Heart className="h-3 w-3 text-pink-500" />
                  </div>
                  <span className="text-sm">Practice mindfulness to stay present and avoid spiraling thoughts</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-pink-100 p-1 rounded-full mr-2 mt-0.5">
                    <Heart className="h-3 w-3 text-pink-500" />
                  </div>
                  <span className="text-sm">Develop a support network of friends and family you can rely on</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-pink-100 p-1 rounded-full mr-2 mt-0.5">
                    <Heart className="h-3 w-3 text-pink-500" />
                  </div>
                  <span className="text-sm">Reframe negative thoughts into more positive or realistic perspectives</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-pink-100 p-1 rounded-full mr-2 mt-0.5">
                    <Heart className="h-3 w-3 text-pink-500" />
                  </div>
                  <span className="text-sm">Establish healthy boundaries to protect your emotional well-being</span>
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="about" className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">About Mood-Based Safety</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">How It Works</h3>
                <p className="text-gray-700">
                  The Mood-Based Safety Recommendation Engine analyzes your current emotional state using three key metrics to generate personalized safety recommendations:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-700">
                  <li><span className="font-medium">Anxiety Level</span> - Your current level of worry or unease, which can affect situational awareness and decision-making</li>
                  <li><span className="font-medium">Mood Stability</span> - How consistent your emotional state is, which impacts your ability to respond appropriately to situations</li>
                  <li><span className="font-medium">Stress Resilience</span> - Your capacity to handle stressful situations effectively and maintain composure</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">Safety Score</h3>
                <p className="text-gray-700">
                  Your safety score is calculated based on the combined impact of your mood metrics. A higher safety score indicates a more emotionally resilient state that may require fewer safety interventions, while a lower score suggests implementing more comprehensive safety measures.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">Why Emotional State Matters for Safety</h3>
                <p className="text-gray-700">
                  Research has shown that our emotional state significantly impacts our perception of risk, decision-making abilities, and overall safety. By understanding your current emotional state, the EmpowerLift app can provide more relevant and effective safety recommendations.
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-700">
                  <li>High anxiety can lead to hypervigilance or panic responses</li>
                  <li>Low mood stability may result in unpredictable reactions to threats</li>
                  <li>Reduced stress resilience can impair judgment in potentially dangerous situations</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">Privacy & Data Usage</h3>
                <p className="text-gray-700">
                  Your mood data is stored securely on your device and is never shared without your explicit permission. This information is used solely to generate personalized safety recommendations and improve your experience with the EmpowerLift app.
                </p>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}