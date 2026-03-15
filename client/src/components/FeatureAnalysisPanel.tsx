import { FC, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Loader2, CheckCircle, FileText } from "lucide-react";
import { featureAnalysisService } from "@/services/FeatureAnalysisService";

interface FeatureAnalysisPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FeatureAnalysisPanel: FC<FeatureAnalysisPanelProps> = ({ isOpen, onClose }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<{
    analysis: string;
    recommendations: {
      implement: string[];
      document: string[];
      reasoning: string;
    }
  } | null>(null);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysis(null);

    try {
      const incompleteFeatures = [
        "Real-time Safety Scan - Incomplete scanning interface with progress indicators",
        "Search Contacts Field - Partial contact search functionality in safety circles",
        "Search Location Field - Location-based safety prediction search",
        "AI Security Predictions - Unfinished predictive safety interface",
        "Safety Check-in System - Incomplete check-in workflow with contacts"
      ];

      const context = `
EmpowerLift is a revolutionary smart bra companion app with AI-powered solutions. 
The Hollywood-quality home page currently features:
- Professional video introduction with ElevenLabs voice
- EmpowerLift magnetic controls dashboard
- Health monitoring with real-time metrics
- Safety intelligence with threat detection
- Quick access hub for all features

The incomplete safety panels appear at the bottom of the home page and may create an unfinished user experience.
`;

      const result = await featureAnalysisService.analyzeFeaturePriority(incompleteFeatures, context);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      setAnalysis({
        analysis: 'Analysis failed - please check Anthropic API connection',
        recommendations: {
          implement: [],
          document: [],
          reasoning: 'API connection issue'
        }
      });
    }

    setIsAnalyzing(false);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Brain className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl font-bold">AI Feature Analysis</h2>
            </div>
            <Button variant="ghost" onClick={onClose}>✕</Button>
          </div>

          <div className="space-y-6">
            <Card className="border-2 border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle className="text-lg text-yellow-800">
                  Incomplete Features Detected
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-yellow-700">
                  <li>• Real-time Safety Scan - Incomplete scanning interface</li>
                  <li>• Search Contacts Field - Partial contact search functionality</li>
                  <li>• Search Location Field - Location-based safety search</li>
                  <li>• AI Security Predictions - Unfinished predictive interface</li>
                  <li>• Safety Check-in System - Incomplete workflow</li>
                </ul>
              </CardContent>
            </Card>

            {analysis && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      AI Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none text-sm">
                      <pre className="whitespace-pre-wrap font-sans">{analysis.analysis}</pre>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-2 border-green-200 bg-green-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-green-800">
                        <CheckCircle className="w-5 h-5" />
                        Implement Now
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {analysis.recommendations.implement.length > 0 ? (
                        <ul className="space-y-2 text-sm text-green-700">
                          {analysis.recommendations.implement.map((item, index) => (
                            <li key={index}>• {item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-green-600">No immediate implementation needed</p>
                      )}
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-blue-200 bg-blue-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-blue-800">
                        <FileText className="w-5 h-5" />
                        Document for Future
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {analysis.recommendations.document.length > 0 ? (
                        <ul className="space-y-2 text-sm text-blue-700">
                          {analysis.recommendations.document.map((item, index) => (
                            <li key={index}>• {item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-blue-600">No documentation recommendations</p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </>
            )}

            <div className="flex gap-3 pt-4">
              <Button 
                onClick={runAnalysis} 
                disabled={isAnalyzing}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Analyze Features with AI
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FeatureAnalysisPanel;