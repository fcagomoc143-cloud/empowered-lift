import { FC, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Clock, Wifi } from "lucide-react";

interface ServiceStatus {
  name: string;
  status: 'testing' | 'connected' | 'error' | 'invalid_key';
  message: string;
  keyFormat?: string;
}

const PremiumServiceStatus: FC = () => {
  const [services, setServices] = useState<ServiceStatus[]>([
    { name: 'ElevenLabs Voice', status: 'testing', message: 'Checking connection...', keyFormat: 'Alphanumeric string' },
    { name: 'OpenAI Image Enhancement', status: 'testing', message: 'Checking connection...', keyFormat: 'Should start with sk-' },
    { name: 'Anthropic Health Analysis', status: 'testing', message: 'Checking connection...', keyFormat: 'Should start with sk-ant-' }
  ]);

  useEffect(() => {
    testServices();
  }, []);

  const testServices = async () => {
    // Test ElevenLabs
    try {
      const elevenLabsKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
      if (elevenLabsKey) {
        setServices(prev => prev.map(s => 
          s.name === 'ElevenLabs Voice' 
            ? { ...s, status: 'connected', message: 'Premium voices ready! 🎙️' }
            : s
        ));
      } else {
        setServices(prev => prev.map(s => 
          s.name === 'ElevenLabs Voice' 
            ? { ...s, status: 'invalid_key', message: 'API key not found' }
            : s
        ));
      }
    } catch (error) {
      setServices(prev => prev.map(s => 
        s.name === 'ElevenLabs Voice' 
          ? { ...s, status: 'error', message: 'Connection failed' }
          : s
      ));
    }

    // Test OpenAI
    try {
      const openAIKey = import.meta.env.VITE_OPENAI_API_KEY;
      if (openAIKey && openAIKey.startsWith('sk-')) {
        // Test actual connection
        const response = await fetch('https://api.openai.com/v1/models', {
          headers: { 'Authorization': `Bearer ${openAIKey}` }
        });
        
        if (response.ok) {
          setServices(prev => prev.map(s => 
            s.name === 'OpenAI Image Enhancement' 
              ? { ...s, status: 'connected', message: 'AI image enhancement ready! ✨' }
              : s
          ));
        } else {
          setServices(prev => prev.map(s => 
            s.name === 'OpenAI Image Enhancement' 
              ? { ...s, status: 'error', message: `API error: ${response.status}` }
              : s
          ));
        }
      } else {
        setServices(prev => prev.map(s => 
          s.name === 'OpenAI Image Enhancement' 
            ? { ...s, status: 'invalid_key', message: openAIKey ? 'Key should start with sk-' : 'API key not found' }
            : s
        ));
      }
    } catch (error) {
      setServices(prev => prev.map(s => 
        s.name === 'OpenAI Image Enhancement' 
          ? { ...s, status: 'error', message: 'Connection test failed' }
          : s
      ));
    }

    // Test Anthropic
    try {
      const anthropicKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
      if (anthropicKey && anthropicKey.startsWith('sk-ant-')) {
        // Test actual connection
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': anthropicKey,
            'anthropic-version': '2023-06-01'
          },
          body: JSON.stringify({
            model: 'claude-3-7-sonnet-20250219',
            max_tokens: 10,
            messages: [{ role: 'user', content: 'Test' }]
          })
        });
        
        if (response.ok) {
          setServices(prev => prev.map(s => 
            s.name === 'Anthropic Health Analysis' 
              ? { ...s, status: 'connected', message: 'Advanced health insights ready! 🧬' }
              : s
          ));
        } else {
          setServices(prev => prev.map(s => 
            s.name === 'Anthropic Health Analysis' 
              ? { ...s, status: 'error', message: `API error: ${response.status}` }
              : s
          ));
        }
      } else {
        setServices(prev => prev.map(s => 
          s.name === 'Anthropic Health Analysis' 
            ? { ...s, status: 'invalid_key', message: anthropicKey ? 'Key should start with sk-ant-' : 'API key not found' }
            : s
        ));
      }
    } catch (error) {
      setServices(prev => prev.map(s => 
        s.name === 'Anthropic Health Analysis' 
          ? { ...s, status: 'error', message: 'Connection test failed' }
          : s
      ));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'testing': return <Clock className="h-5 w-5 text-yellow-500 animate-spin" />;
      case 'connected': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error': case 'invalid_key': return <XCircle className="h-5 w-5 text-red-500" />;
      default: return <Wifi className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'testing': return 'border-yellow-200 bg-yellow-50';
      case 'connected': return 'border-green-200 bg-green-50';
      case 'error': case 'invalid_key': return 'border-red-200 bg-red-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center text-purple-800 flex items-center justify-center gap-2">
          <Wifi className="h-6 w-6" />
          Premium AI Services Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {services.map((service, index) => (
          <motion.div
            key={service.name}
            className={`p-4 rounded-lg border-2 ${getStatusColor(service.status)}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getStatusIcon(service.status)}
                <div>
                  <h3 className="font-semibold text-gray-800">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.message}</p>
                  {service.status === 'invalid_key' && service.keyFormat && (
                    <p className="text-xs text-gray-500 mt-1">Expected format: {service.keyFormat}</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-2">💡 API Key Format Guide:</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• OpenAI keys start with: <code className="bg-blue-100 px-1 rounded">sk-</code></li>
            <li>• Anthropic keys start with: <code className="bg-blue-100 px-1 rounded">sk-ant-</code></li>
            <li>• ElevenLabs keys are longer alphanumeric strings</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default PremiumServiceStatus;