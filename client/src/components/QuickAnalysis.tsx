import { FC, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, CheckCircle, FileText, AlertTriangle } from "lucide-react";
import Anthropic from '@anthropic-ai/sdk';

export const QuickAnalysis: FC = () => {
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const runAnalysis = async () => {
      try {
        const anthropic = new Anthropic({
          apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY || '',
        });

        const prompt = `
You are analyzing incomplete features in EmpowerLift, a smart bra companion app with Hollywood-quality experience.

INCOMPLETE FEATURES FOUND:
1. Real-time Safety Scan - Incomplete scanning interface at bottom of home page
2. Search Contacts Field - Partial contact search in safety circles
3. Search Location Field - Location-based safety prediction search
4. AI Security Predictions - Unfinished predictive safety interface
5. Safety Check-in System - Incomplete workflow with contacts

CONTEXT: The home page currently has a professional cinematic experience with ElevenLabs voice, magnetic controls, health monitoring, and safety intelligence.

ANALYZE: Should these be implemented now or documented for future? Consider:
- User experience cohesion
- Safety feature completeness vs overwhelming users
- Immediate value vs technical complexity

FORMAT YOUR RESPONSE AS:
IMPLEMENT NOW: [list specific features with reasoning]
DOCUMENT FOR FUTURE: [list specific features with reasoning]
RECOMMENDATION: [overall strategy]
`;

        const message = await anthropic.messages.create({
          max_tokens: 800,
          messages: [{ role: 'user', content: prompt }],
          model: 'claude-3-7-sonnet-20250219',
        });

        const response = message.content[0];
        if (response.type === 'text') {
          setAnalysis(response.text);
        }
      } catch (error) {
        console.error('Analysis failed:', error);
        setAnalysis('Analysis requires Anthropic API connection. The incomplete features should be evaluated for user experience impact.');
      }
      setIsLoading(false);
    };

    runAnalysis();
  }, []);

  if (isLoading) {
    return (
      <Card className="mb-6">
        <CardContent className="flex items-center justify-center py-8">
          <div className="flex items-center gap-3">
            <Brain className="w-6 h-6 text-purple-600 animate-pulse" />
            <span>Analyzing incomplete features with AI...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 mb-6"
    >
      <Card className="border-2 border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-800">
            <AlertTriangle className="w-5 h-5" />
            AI Analysis: Incomplete Safety Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none text-sm">
            <pre className="whitespace-pre-wrap font-sans text-orange-700">{analysis}</pre>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default QuickAnalysis;