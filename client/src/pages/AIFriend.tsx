import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

// Add TypeScript declarations for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const AIFriend = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'assistant'; content: string; timestamp: Date}[]>([
    {
      role: 'assistant',
      content: "Hi there! I'm your AI-powered friend. How can I help you today? I can offer safety advice, emotional support, or just chat about your day.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedTab, setSelectedTab] = useState("chat");
  const [useVoice, setUseVoice] = useState(false);
  const [voiceType, setVoiceType] = useState("friendly");
  const [voiceGender, setVoiceGender] = useState("female");
  const [voiceSpeed, setVoiceSpeed] = useState("1.0");
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();

  // Auto-scroll to the bottom of the chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initialize speech synthesis voices
  useEffect(() => {
    // This ensures we get the voices when they're loaded
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const loadVoices = () => {
        // Just trigger a load of the voices
        window.speechSynthesis.getVoices();
      };
      
      // Load voices on mount
      loadVoices();
      
      // Also set up an event listener for when voices change/load
      window.speechSynthesis.onvoiceschanged = loadVoices;
      
      return () => {
        window.speechSynthesis.onvoiceschanged = null;
      };
    }
  }, []);
  
  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Check if the browser supports speech recognition
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        // Create a speech recognition instance
        const recognition = new SpeechRecognition();
        
        // Configure the recognition
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        
        // Set up the event handlers
        recognition.onstart = () => {
          setIsListening(true);
          setTranscript("");
        };
        
        recognition.onresult = (event: any) => {
          // Get the transcript
          const current = event.resultIndex;
          const transcript = event.results[current][0].transcript;
          setTranscript(transcript);
          
          // If the result is final, update the input value
          if (event.results[current].isFinal) {
            setInputValue(transcript);
          }
        };
        
        recognition.onend = () => {
          setIsListening(false);
        };
        
        recognition.onerror = (event: any) => {
          console.error('Speech recognition error', event.error);
          setIsListening(false);
          toast({
            title: "Speech Recognition Error",
            description: `Error: ${event.error}. Please try again.`,
            variant: "destructive",
          });
        };
        
        // Store the recognition instance in the ref
        recognitionRef.current = recognition;
      } else {
        toast({
          title: "Speech Recognition Not Supported",
          description: "Your browser does not support speech recognition. Please use a modern browser like Chrome.",
          variant: "destructive",
        });
      }
    }
    
    // Clean up on unmount
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [toast]);

  // Enhanced text-to-speech function with highly natural, human-like speech
  const speakResponse = (text: string, voiceType: string) => {
    if (!useVoice || !window.speechSynthesis) return;
    
    // Process the text to make it sound more natural with advanced text normalization
    const processedText = enhanceTextForSpeech(text, voiceType);
    
    // Split text into sentences to add pauses between them
    const sentences = processedText.match(/[^.!?]+[.!?]+/g) || [processedText];
    
    // Cancel any current speech before starting new one
    window.speechSynthesis.cancel();
    
    // Queue each sentence separately to create natural pauses
    sentences.forEach((sentence, index) => {
      const utterance = new SpeechSynthesisUtterance(sentence.trim());
      
      // Get available voices
      const voices = window.speechSynthesis.getVoices();
      
      // Find voice based on gender preference with expanded options
      let selectedVoice;
      if (voiceGender === 'female') {
        selectedVoice = voices.find(voice => 
          voice.name.toLowerCase().includes('female') || 
          voice.name.includes('Samantha') || 
          voice.name.includes('Victoria') ||
          voice.name.includes('Karen') ||
          voice.name.includes('Moira') ||
          voice.name.includes('Tessa') ||
          voice.name.includes('Allison') ||
          voice.name.includes('Ava') ||
          voice.name.includes('Susan') ||
          (voice.name.includes('Google') && voice.name.includes('US English female'))
        );
      } else {
        selectedVoice = voices.find(voice => 
          voice.name.toLowerCase().includes('male') || 
          voice.name.includes('Daniel') || 
          voice.name.includes('David') ||
          voice.name.includes('Alex') ||
          voice.name.includes('Tom') ||
          voice.name.includes('Matthew') ||
          voice.name.includes('James') ||
          voice.name.includes('John') ||
          (voice.name.includes('Google') && voice.name.includes('US English male'))
        );
      }
      
      // If no matching voice is found, use the first available voice
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      
      // Set speech rate based on user selection with slight variations
      // Add a tiny random variation to make it sound less robotic
      const baseRate = parseFloat(voiceSpeed);
      utterance.rate = baseRate * (1 + (Math.random() * 0.1 - 0.05)); // ±5% variation
      
      // Set different voice characteristics based on selected voice type
      switch (voiceType) {
        case 'friendly':
          utterance.pitch = 1.1 + (Math.random() * 0.1 - 0.05); // Slight pitch variation
          utterance.volume = 1.0;
          break;
        case 'professional':
          utterance.pitch = 1.0 + (Math.random() * 0.06 - 0.03); // Smaller variation for professional
          utterance.volume = 0.95;
          break;
        case 'calming':
          utterance.pitch = 0.9 + (Math.random() * 0.08 - 0.04);
          utterance.volume = 0.85;
          break;
        case 'energetic':
          utterance.pitch = 1.2 + (Math.random() * 0.12 - 0.06); // More variation for energetic
          utterance.volume = 1.0;
          break;
        default:
          utterance.pitch = 1.0;
          utterance.volume = 1.0;
      }
      
      // Add slight delay between sentences (not for the first sentence)
      if (index > 0) {
        setTimeout(() => {
          window.speechSynthesis.speak(utterance);
        }, 350); // 350ms pause between sentences
      } else {
        window.speechSynthesis.speak(utterance);
      }
    });
  };
  
  // Helper function to enhance text for more natural speech
  const enhanceTextForSpeech = (text: string, voiceType: string): string => {
    let enhancedText = text;
    
    // Convert common abbreviations to full words
    enhancedText = enhancedText
      .replace(/Mr\./g, "Mister ")
      .replace(/Dr\./g, "Doctor ")
      .replace(/St\./g, "Street ")
      .replace(/(\d+):(\d+)/g, "$1 hours and $2 minutes") // Convert time format
      .replace(/\bUSA\b/g, "U S A")
      .replace(/\bFBI\b/g, "F B I")
      .replace(/\bCIA\b/g, "C I A")
      .replace(/\bNASA\b/g, "NASA")
      .replace(/\bAI\b/g, "A I")
      .replace(/(\d),(\d)/g, "$1$2"); // Remove commas from numbers
      
    // Add natural pauses based on punctuation
    enhancedText = enhancedText
      .replace(/\./g, ".<break time='750ms'>")
      .replace(/,/g, ",<break time='350ms'>")
      .replace(/\?/g, "?<break time='800ms'>")
      .replace(/!/g, "!<break time='800ms'>");
    
    // Add variation based on voice type
    switch (voiceType) {
      case 'friendly':
        // Friendly voices use more contractions and informal speech
        enhancedText = enhancedText
          .replace(/it is/g, "it's")
          .replace(/that is/g, "that's")
          .replace(/there is/g, "there's")
          .replace(/I am/g, "I'm")
          .replace(/you are/g, "you're")
          .replace(/they are/g, "they're");
        break;
      case 'professional':
        // Professional voices use fewer contractions and more formal patterns
        enhancedText = enhancedText
          .replace(/don't/g, "do not")
          .replace(/can't/g, "cannot")
          .replace(/won't/g, "will not")
          .replace(/I'm/g, "I am")
          .replace(/you're/g, "you are");
        break;
      case 'calming':
        // Calming voices use softer phrasing and longer pauses
        enhancedText = enhancedText
          .replace(/\./g, ".<break time='900ms'>") // Longer pauses for calming voice
          .replace(/,/g, ",<break time='500ms'>")
          .replace(/definitely/g, "certainly")
          .replace(/very/g, "quite");
        break;
      case 'energetic':
        // Energetic voices use more exclamations and shorter pauses
        enhancedText = enhancedText
          .replace(/\./g, ".<break time='600ms'>") // Shorter pauses for energetic voice
          .replace(/great/g, "fantastic")
          .replace(/good/g, "excellent");
        break;
    }
    
    return enhancedText;
  };

  // Mock response generation
  const generateResponse = (userMessage: string) => {
    setIsTyping(true);
    
    // This is where we would integrate with an actual AI service
    // For now, we'll simulate AI responses with some predefined patterns
    
    setTimeout(() => {
      let response = "";
      
      if (userMessage.toLowerCase().includes("hello") || userMessage.toLowerCase().includes("hi")) {
        response = "Hello! It's nice to chat with you. How are you feeling today?";
      } else if (userMessage.toLowerCase().includes("safety") || userMessage.toLowerCase().includes("scared")) {
        response = "Your safety is important. If you're feeling unsafe, consider using the EYES ON feature or the SOS button. Would you like me to guide you through some safety protocols?";
      } else if (userMessage.toLowerCase().includes("stressed") || userMessage.toLowerCase().includes("anxious")) {
        response = "I'm sorry to hear you're feeling that way. Would you like to try a quick breathing exercise? It might help reduce your stress levels.";
      } else if (userMessage.toLowerCase().includes("happy") || userMessage.toLowerCase().includes("good")) {
        response = "I'm glad to hear you're doing well! Positive moments are worth celebrating. What's been making you happy lately?";
      } else {
        response = "Thank you for sharing that with me. I'm here to listen and help however I can. Is there anything specific you'd like to talk about?";
      }
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: response,
        timestamp: new Date()
      }]);
      
      // If voice mode is enabled, speak the response
      if (useVoice) {
        speakResponse(response, voiceType);
      }
      
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    // Add user message to the chat
    const newMessage = {
      role: 'user' as const,
      content: inputValue,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInputValue("");
    
    // Generate AI response
    generateResponse(inputValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  // Start voice recognition
  const startListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error("Error starting speech recognition:", error);
        toast({
          title: "Speech Recognition Error",
          description: "There was an error starting speech recognition. Please try again.",
          variant: "destructive",
        });
      }
    } else {
      toast({
        title: "Speech Recognition Not Available",
        description: "Your browser doesn't support speech recognition or it's not initialized.",
        variant: "destructive",
      });
    }
  };
  
  // Stop voice recognition and optionally send the message
  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
        // If there's a transcript, send it as a message after a short delay
        if (transcript && transcript.trim().length > 0) {
          setInputValue(transcript);
          setTimeout(() => {
            handleSendMessage();
          }, 300);
        }
      } catch (error) {
        console.error("Error stopping speech recognition:", error);
      }
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const suggestedPrompts = [
    "I'm feeling anxious about walking home tonight",
    "Can you recommend safe routes in my area?",
    "How can I use the EYES ON feature?",
    "What should I do if I feel like I'm being followed?",
    "Tell me about the Good Guys in my community"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">AI-Powered Friend</h1>
      <p className="text-gray-600 mb-6">
        Your personal companion for safety, support, and guidance
      </p>

      <Tabs defaultValue="chat" className="w-full" onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="resources">Safety Resources</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        
        <TabsContent value="chat" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <Card className="h-[600px] flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center">
                    <Avatar className="h-8 w-8 mr-2">
                      <AvatarImage src="https://i.pravatar.cc/150?img=20" />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    AI Friend
                    <Badge variant="outline" className="ml-2 bg-blue-50 text-blue-700 border-blue-200">
                      Grok 3
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Your personal safety companion
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex-grow overflow-auto p-4">
                  <div className="space-y-4">
                    {messages.map((message, index) => (
                      <div 
                        key={index} 
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div 
                          className={`max-w-[80%] rounded-lg p-3 
                            ${message.role === 'user' 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-muted'
                            }`}
                        >
                          <div className="flex items-end gap-2">
                            <p>{message.content}</p>
                            <span className="text-[10px] opacity-70 whitespace-nowrap">
                              {formatTime(message.timestamp)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="max-w-[80%] rounded-lg p-3 bg-muted">
                          <div className="flex gap-1">
                            <span className="animate-bounce">●</span>
                            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>●</span>
                            <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>●</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div ref={messagesEndRef} />
                  </div>
                </CardContent>
                
                <CardFooter className="border-t p-4">
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex gap-2 w-full">
                      <div className="relative flex-grow">
                        <Textarea 
                          placeholder={isListening ? "Listening..." : "Type your message or click the microphone to speak..."} 
                          value={isListening ? transcript : inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          onKeyDown={handleKeyDown}
                          className="min-h-[60px] pr-10"
                          disabled={isListening}
                        />
                        <button
                          type="button"
                          onClick={isListening ? () => recognitionRef.current?.stop() : startListening}
                          className={`absolute right-2 bottom-2 p-2 rounded-full transition-colors ${
                            isListening 
                              ? 'bg-red-100 text-red-600 animate-pulse' 
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                          title={isListening ? "Stop listening" : "Start voice input"}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            {isListening ? (
                              <path d="M18 12A6 6 0 0 0 6 12v-2m12 0v2M12 18a6 6 0 0 0 6-6v-6a6 6 0 1 0-12 0v6a6 6 0 0 0 6 6z" />
                            ) : (
                              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v3 M8 23h8" />
                            )}
                          </svg>
                        </button>
                      </div>
                      <Button onClick={handleSendMessage} disabled={isListening}>Send</Button>
                    </div>
                    
                    <div className="flex flex-col space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <label className="text-sm font-medium">
                          <input 
                            type="checkbox" 
                            checked={useVoice} 
                            onChange={() => setUseVoice(!useVoice)}
                            className="mr-2"
                          />
                          Enable Voice Response
                        </label>
                      </div>
                      
                      {useVoice && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 bg-slate-50 p-2 rounded">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">Voice Type:</span>
                            <select 
                              value={voiceType}
                              onChange={(e) => setVoiceType(e.target.value)}
                              className="border rounded px-2 py-1 text-sm flex-1"
                            >
                              <option value="friendly">Friendly</option>
                              <option value="professional">Professional</option>
                              <option value="calming">Calming</option>
                              <option value="energetic">Energetic</option>
                            </select>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">Gender:</span>
                            <select 
                              value={voiceGender}
                              onChange={(e) => setVoiceGender(e.target.value)}
                              className="border rounded px-2 py-1 text-sm flex-1"
                            >
                              <option value="female">Female</option>
                              <option value="male">Male</option>
                            </select>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">Speed:</span>
                            <select 
                              value={voiceSpeed}
                              onChange={(e) => setVoiceSpeed(e.target.value)}
                              className="border rounded px-2 py-1 text-sm flex-1"
                            >
                              <option value="0.5">0.5x</option>
                              <option value="1.0">1.0x</option>
                              <option value="2.0">2.0x</option>
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardFooter>
              </Card>
            </div>
            
            <div className="md:col-span-1">
              <Card className="h-[600px]">
                <CardHeader>
                  <CardTitle>Suggested Prompts</CardTitle>
                  <CardDescription>
                    Not sure what to ask? Try one of these:
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-2">
                    {suggestedPrompts.map((prompt, index) => (
                      <Button 
                        key={index} 
                        variant="outline" 
                        className="w-full justify-start text-left h-auto py-2"
                        onClick={() => {
                          setInputValue(prompt);
                          if (selectedTab !== "chat") {
                            setSelectedTab("chat");
                          }
                        }}
                      >
                        {prompt}
                      </Button>
                    ))}
                  </div>
                  
                  <div className="mt-8">
                    <h3 className="text-lg font-medium mb-2">AI Friend Features</h3>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li>Personalized safety advice</li>
                      <li>Emotional support and guidance</li>
                      <li>Community safety information</li>
                      <li>Emergency protocol assistance</li>
                      <li>Location-based safety recommendations</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="resources" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Safety Resources</CardTitle>
                <CardDescription>
                  Important information to keep you safe
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium text-lg">Emergency Contacts</h3>
                    <ul className="mt-2 space-y-2">
                      <li className="flex justify-between">
                        <span>Emergency Services</span>
                        <span className="font-medium">911</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Safety Helpline</span>
                        <span className="font-medium">1-800-SAFE-NOW</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Crisis Text Line</span>
                        <span className="font-medium">Text HOME to 741741</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium text-lg">Safety Tips</h3>
                    <ul className="mt-2 space-y-2 list-disc pl-5">
                      <li>Always let someone know where you're going</li>
                      <li>Keep your phone charged and accessible</li>
                      <li>Use the EYES ON feature in high-risk situations</li>
                      <li>Familiarize yourself with emergency exits</li>
                      <li>Trust your instincts - if something feels wrong, it probably is</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>AI-Powered Assistance</CardTitle>
                <CardDescription>
                  How your AI Friend can help
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium text-lg">Real-time Safety Analysis</h3>
                    <p className="mt-2 text-sm">
                      Your AI Friend can analyze your current situation using multiple data points to provide personalized safety recommendations.
                    </p>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium text-lg">Emotional Support</h3>
                    <p className="mt-2 text-sm">
                      Feeling anxious, scared, or uncertain? Your AI Friend is available 24/7 to provide emotional support and practical guidance.
                    </p>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium text-lg">Community Integration</h3>
                    <p className="mt-2 text-sm">
                      Your AI Friend can connect you with verified Good Guys in your area and alert you to recent Boogeyman reports to help you make informed decisions.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="settings" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Friend Settings</CardTitle>
              <CardDescription>
                Customize your AI Friend experience
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Privacy Settings</h3>
                  <div className="flex items-center justify-between border p-3 rounded-md">
                    <div>
                      <p className="font-medium">Share location with AI Friend</p>
                      <p className="text-sm text-muted-foreground">
                        Allow AI Friend to access your location for safety recommendations
                      </p>
                    </div>
                    <Button variant="outline" onClick={() => toast({
                      title: "Location sharing enabled",
                      description: "Your AI Friend can now provide location-based safety advice"
                    })}>
                      Enable
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between border p-3 rounded-md">
                    <div>
                      <p className="font-medium">Chat History</p>
                      <p className="text-sm text-muted-foreground">
                        Manage or delete your conversation history
                      </p>
                    </div>
                    <Button variant="outline" onClick={() => {
                      setMessages([{
                        role: 'assistant',
                        content: "Hi there! I'm your AI-powered friend. How can I help you today? I can offer safety advice, emotional support, or just chat about your day.",
                        timestamp: new Date()
                      }]);
                      toast({
                        title: "Chat history cleared",
                        description: "All previous conversations have been deleted"
                      });
                    }}>
                      Clear History
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Notification Settings</h3>
                  <div className="flex items-center justify-between border p-3 rounded-md">
                    <div>
                      <p className="font-medium">Safety Alerts</p>
                      <p className="text-sm text-muted-foreground">
                        Receive proactive alerts about safety concerns in your area
                      </p>
                    </div>
                    <Button variant="outline" onClick={() => toast({
                      title: "Safety alerts enabled",
                      description: "You'll now receive notifications about safety concerns"
                    })}>
                      Enable
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between border p-3 rounded-md">
                    <div>
                      <p className="font-medium">Check-in Reminders</p>
                      <p className="text-sm text-muted-foreground">
                        Get periodic reminders to check in when in unfamiliar areas
                      </p>
                    </div>
                    <Button variant="outline" onClick={() => toast({
                      title: "Check-in reminders enabled",
                      description: "You'll receive periodic safety check-ins when needed"
                    })}>
                      Enable
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">AI Personality</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <Button 
                      variant="outline" 
                      className="h-auto py-3"
                      onClick={() => toast({
                        title: "Supportive personality selected",
                        description: "Your AI Friend will focus on emotional support"
                      })}
                    >
                      Supportive
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-auto py-3"
                      onClick={() => toast({
                        title: "Practical personality selected",
                        description: "Your AI Friend will focus on practical advice"
                      })}
                    >
                      Practical
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-auto py-3"
                      onClick={() => toast({
                        title: "Protective personality selected",
                        description: "Your AI Friend will focus on safety and protection"
                      })}
                    >
                      Protective
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AIFriend;