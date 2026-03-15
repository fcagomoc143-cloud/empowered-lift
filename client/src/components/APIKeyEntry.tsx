import { FC, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, XCircle, Clock, Eye, EyeOff } from "lucide-react";

interface APIKeyEntryProps {
  onKeysUpdated: (openaiKey: string, anthropicKey: string) => void;
}

const APIKeyEntry: FC<APIKeyEntryProps> = ({ onKeysUpdated }) => {
  const [openaiKey, setOpenaiKey] = useState("");
  const [anthropicKey, setAnthropicKey] = useState("");
  const [showKeys, setShowKeys] = useState(false);
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState<{openai?: string, anthropic?: string}>({});

  const testKeys = async () => {
    setTesting(true);
    setResults({});
    console.log('🧪 Testing your API keys through server...');

    try {
      // Send keys to server for testing (more secure and avoids CORS issues)
      const response = await fetch('/api/test-api-keys', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          openaiKey,
          anthropicKey
        })
      });

      const result = await response.json();
      
      if (result.openai) {
        console.log(`OpenAI: ${result.openai.success ? '✅' : '❌'} ${result.openai.message}`);
        setResults(prev => ({ 
          ...prev, 
          openai: result.openai.success ? '✅ Connected!' : `❌ ${result.openai.message}` 
        }));
      }

      if (result.anthropic) {
        console.log(`Anthropic: ${result.anthropic.success ? '✅' : '❌'} ${result.anthropic.message}`);
        setResults(prev => ({ 
          ...prev, 
          anthropic: result.anthropic.success ? '✅ Connected!' : `❌ ${result.anthropic.message}` 
        }));
      }

      // If both are successful, update the parent
      if (result.openai?.success && result.anthropic?.success) {
        console.log('🎉 Both API keys working! Updating environment...');
        onKeysUpdated(openaiKey, anthropicKey);
      }

    } catch (error: any) {
      console.log(`❌ Testing failed: ${error.message}`);
      setResults({
        openai: '❌ Test failed',
        anthropic: '❌ Test failed'
      });
    }

    setTesting(false);
  };

  const getStatusIcon = (result?: string) => {
    if (!result) return null;
    if (result.includes('✅')) return <CheckCircle className="h-4 w-4 text-green-500" />;
    if (result.includes('❌')) return <XCircle className="h-4 w-4 text-red-500" />;
    return <Clock className="h-4 w-4 text-yellow-500" />;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 pt-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="w-full max-w-md mx-4">
          <CardHeader>
            <CardTitle className="text-center text-purple-800">
              🔑 Enter Your API Keys
            </CardTitle>
            <p className="text-sm text-gray-600 text-center">
              Let's test your existing keys with the correct format
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="openai">OpenAI API Key</Label>
              <div className="relative">
                <Input
                  id="openai"
                  type={showKeys ? "text" : "password"}
                  placeholder="sk-..."
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  className="pr-20"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  {results.openai && getStatusIcon(results.openai)}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() => setShowKeys(!showKeys)}
                  >
                    {showKeys ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  </Button>
                </div>
              </div>
              {results.openai && (
                <p className="text-xs text-gray-600">{results.openai}</p>
              )}
              <p className="text-xs text-gray-500">Must start with "sk-"</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="anthropic">Anthropic API Key</Label>
              <div className="relative">
                <Input
                  id="anthropic"
                  type={showKeys ? "text" : "password"}
                  placeholder="sk-ant-..."
                  value={anthropicKey}
                  onChange={(e) => setAnthropicKey(e.target.value)}
                  className="pr-20"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  {results.anthropic && getStatusIcon(results.anthropic)}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() => setShowKeys(!showKeys)}
                  >
                    {showKeys ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  </Button>
                </div>
              </div>
              {results.anthropic && (
                <p className="text-xs text-gray-600">{results.anthropic}</p>
              )}
              <p className="text-xs text-gray-500">Must start with "sk-ant-"</p>
            </div>

            <Button
              onClick={testKeys}
              disabled={!openaiKey || !anthropicKey || testing}
              className="w-full"
            >
              {testing ? (
                <>
                  <Clock className="h-4 w-4 mr-2 animate-spin" />
                  Testing Connections...
                </>
              ) : (
                "Test API Keys"
              )}
            </Button>

            <div className="text-xs text-gray-600 space-y-1">
              <p><strong>✨ Ready to test your keys!</strong></p>
              <p>• Enter keys WITHOUT "VITE_" prefix</p>
              <p>• OpenAI: starts with "sk-"</p>
              <p>• Anthropic: starts with "sk-ant-"</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default APIKeyEntry;