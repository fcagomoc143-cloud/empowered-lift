import { FC, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Loader2, Zap } from "lucide-react";
import { apiTestingService } from "@/services/APITestingService";

interface APITestPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TestResult {
  success: boolean;
  message: string;
  details?: any;
}

export const APITestPanel: FC<APITestPanelProps> = ({ isOpen, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [testResults, setTestResults] = useState<{
    elevenlabs?: TestResult;
    openai?: TestResult;
    anthropic?: TestResult;
    summary?: string;
  }>({});

  const runTests = async () => {
    setIsLoading(true);
    setTestResults({});

    try {
      const results = await apiTestingService.testAllAPIs();
      setTestResults(results);
    } catch (error) {
      console.error('Test failed:', error);
      setTestResults({
        summary: '❌ Test execution failed'
      });
    }

    setIsLoading(false);
  };

  if (!isOpen) return null;

  const StatusIcon = ({ success }: { success?: boolean }) => {
    if (success === undefined) return <div className="w-5 h-5" />;
    return success ? 
      <CheckCircle className="w-5 h-5 text-green-500" /> : 
      <XCircle className="w-5 h-5 text-red-500" />;
  };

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
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl font-bold">Premium AI Services Test</h2>
            </div>
            <Button variant="ghost" onClick={onClose}>✕</Button>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-lg">
                  <span className="flex items-center gap-2">
                    🎙️ ElevenLabs Voice
                    <StatusIcon success={testResults.elevenlabs?.success} />
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {testResults.elevenlabs?.message || 'Premium voice synthesis API'}
                </p>
                {testResults.elevenlabs?.details && (
                  <div className="mt-2 text-xs text-gray-500">
                    Voices: {testResults.elevenlabs.details.voicesCount}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-lg">
                  <span className="flex items-center gap-2">
                    🤖 OpenAI GPT
                    <StatusIcon success={testResults.openai?.success} />
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {testResults.openai?.message || 'Image enhancement and AI analysis'}
                </p>
                {testResults.openai?.details && (
                  <div className="mt-2 text-xs text-gray-500">
                    Models: {testResults.openai.details.modelsCount}, GPT-4: {testResults.openai.details.hasGPT4 ? 'Yes' : 'No'}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-lg">
                  <span className="flex items-center gap-2">
                    🧠 Anthropic Claude
                    <StatusIcon success={testResults.anthropic?.success} />
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {testResults.anthropic?.message || 'Health analysis and AI insights'}
                </p>
                {testResults.anthropic?.details && (
                  <div className="mt-2 text-xs text-gray-500">
                    Model: {testResults.anthropic.details.model}
                  </div>
                )}
              </CardContent>
            </Card>

            {testResults.summary && (
              <Card className="border-2 border-purple-200 bg-purple-50">
                <CardContent className="pt-6">
                  <p className="text-lg font-semibold text-center">
                    {testResults.summary}
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="flex gap-3 pt-4">
              <Button 
                onClick={runTests} 
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Testing...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Test All APIs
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

export default APITestPanel;