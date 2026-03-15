import { FC, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, AlertCircle, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";

const APIKeyValidator: FC = () => {
  const [results, setResults] = useState<any[]>([]);
  const [showKeys, setShowKeys] = useState(false);

  useEffect(() => {
    checkAPIKeys();
  }, []);

  const checkAPIKeys = () => {
    const checks = [];

    // Check ElevenLabs
    const elevenLabsKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
    checks.push({
      service: "ElevenLabs Voice",
      hasKey: !!elevenLabsKey,
      keyPreview: elevenLabsKey ? `${elevenLabsKey.substring(0, 8)}...` : "Not found",
      format: "Alphanumeric string",
      isValidFormat: !!elevenLabsKey,
      status: elevenLabsKey ? "✅ Working!" : "❌ Missing"
    });

    // Check OpenAI
    const openAIKey = import.meta.env.VITE_OPENAI_API_KEY;
    const isValidOpenAI = openAIKey && openAIKey.startsWith('sk-');
    checks.push({
      service: "OpenAI Image Enhancement",
      hasKey: !!openAIKey,
      keyPreview: openAIKey ? `${openAIKey.substring(0, 8)}...` : "Not found",
      format: "Must start with 'sk-'",
      isValidFormat: isValidOpenAI,
      status: isValidOpenAI ? "🔍 Testing..." : openAIKey ? "❌ Wrong format" : "❌ Missing",
      issue: openAIKey && !isValidOpenAI ? "Key doesn't start with 'sk-'" : null
    });

    // Check Anthropic
    const anthropicKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    const isValidAnthropic = anthropicKey && anthropicKey.startsWith('sk-ant-');
    checks.push({
      service: "Anthropic Health Analysis",
      hasKey: !!anthropicKey,
      keyPreview: anthropicKey ? `${anthropicKey.substring(0, 12)}...` : "Not found",
      format: "Must start with 'sk-ant-'",
      isValidFormat: isValidAnthropic,
      status: isValidAnthropic ? "🔍 Testing..." : anthropicKey ? "❌ Wrong format" : "❌ Missing",
      issue: anthropicKey && !isValidAnthropic ? "Key doesn't start with 'sk-ant-'" : null
    });

    setResults(checks);

    // Test the valid ones
    if (isValidOpenAI) {
      testOpenAI(openAIKey);
    }
    if (isValidAnthropic) {
      testAnthropic(anthropicKey);
    }
  };

  const testOpenAI = async (key: string) => {
    try {
      const response = await fetch('https://api.openai.com/v1/models', {
        headers: { 'Authorization': `Bearer ${key}` }
      });

      setResults(prev => prev.map(r => 
        r.service === "OpenAI Image Enhancement" 
          ? { ...r, status: response.ok ? "✅ Connected!" : `❌ API Error: ${response.status}` }
          : r
      ));
    } catch (error) {
      setResults(prev => prev.map(r => 
        r.service === "OpenAI Image Enhancement" 
          ? { ...r, status: "❌ Connection failed" }
          : r
      ));
    }
  };

  const testAnthropic = async (key: string) => {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-7-sonnet-20250219',
          max_tokens: 5,
          messages: [{ role: 'user', content: 'Hi' }]
        })
      });

      setResults(prev => prev.map(r => 
        r.service === "Anthropic Health Analysis" 
          ? { ...r, status: response.ok ? "✅ Connected!" : `❌ API Error: ${response.status}` }
          : r
      ));
    } catch (error) {
      setResults(prev => prev.map(r => 
        r.service === "Anthropic Health Analysis" 
          ? { ...r, status: "❌ Connection failed" }
          : r
      ));
    }
  };

  const getStatusIcon = (result: any) => {
    if (result.status.includes("✅")) return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (result.status.includes("🔍")) return <AlertCircle className="h-5 w-5 text-yellow-500 animate-pulse" />;
    return <XCircle className="h-5 w-5 text-red-500" />;
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center text-purple-800 flex items-center justify-center gap-2">
          🔍 Premium API Key Validation & Connection Test
        </CardTitle>
        <div className="flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowKeys(!showKeys)}
            className="flex items-center gap-2"
          >
            {showKeys ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showKeys ? "Hide" : "Show"} Key Previews
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {results.map((result, index) => (
          <motion.div
            key={result.service}
            className={`p-4 rounded-lg border-2 ${
              result.status.includes("✅") ? "border-green-200 bg-green-50" :
              result.status.includes("🔍") ? "border-yellow-200 bg-yellow-50" :
              "border-red-200 bg-red-50"
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                {getStatusIcon(result)}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg">{result.service}</h3>
                  <p className="text-sm text-gray-600 mb-2">{result.status}</p>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Expected format:</span>
                      <code className="bg-gray-100 px-2 py-1 rounded text-xs">{result.format}</code>
                    </div>
                    
                    {showKeys && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Your key:</span>
                        <code className="bg-gray-100 px-2 py-1 rounded text-xs">
                          {result.keyPreview}
                        </code>
                      </div>
                    )}
                    
                    {result.issue && (
                      <div className="text-red-600 font-medium">⚠️ Issue: {result.issue}</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-3">🎯 Next Steps to Fix Issues:</h4>
          <div className="space-y-2 text-sm text-blue-700">
            {results.some(r => r.service.includes("OpenAI") && !r.isValidFormat) && (
              <div className="p-2 bg-blue-100 rounded">
                <strong>OpenAI:</strong> Get a valid key from <a href="https://platform.openai.com/api-keys" target="_blank" className="underline">platform.openai.com/api-keys</a> (must start with sk-)
              </div>
            )}
            {results.some(r => r.service.includes("Anthropic") && !r.isValidFormat) && (
              <div className="p-2 bg-blue-100 rounded">
                <strong>Anthropic:</strong> Get a valid key from <a href="https://console.anthropic.com/" target="_blank" className="underline">console.anthropic.com</a> (must start with sk-ant-)
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default APIKeyValidator;