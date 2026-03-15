import { FC, useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, CameraOff, Target, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PostureAnalysisProps {
  onPostureChange: (analysis: PostureAnalysis) => void;
  className?: string;
}

interface PostureAnalysis {
  shoulderAlignment: number; // 0-100
  spinalCurvature: number; // 0-100
  headPosition: number; // 0-100
  overallScore: number; // 0-100
  recommendations: string[];
}

const PostureAnalysisCamera: FC<PostureAnalysisProps> = ({
  onPostureChange,
  className = ""
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [postureData, setPostureData] = useState<PostureAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        }
      });
      
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play();
      }
      setIsActive(true);
    } catch (err) {
      setError("Camera access denied. Please enable camera permissions for posture analysis.");
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsActive(false);
    setPostureData(null);
  };

  const analyzePosture = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    setIsAnalyzing(true);
    
    // Simulate advanced posture analysis
    setTimeout(() => {
      const analysis: PostureAnalysis = {
        shoulderAlignment: 75 + Math.random() * 20,
        spinalCurvature: 80 + Math.random() * 15,
        headPosition: 70 + Math.random() * 25,
        overallScore: 0,
        recommendations: []
      };
      
      analysis.overallScore = Math.round(
        (analysis.shoulderAlignment + analysis.spinalCurvature + analysis.headPosition) / 3
      );
      
      // Generate recommendations based on analysis
      if (analysis.shoulderAlignment < 70) {
        analysis.recommendations.push("Consider increasing upper lift for better shoulder support");
      }
      if (analysis.spinalCurvature < 75) {
        analysis.recommendations.push("Adjust bra band tightness for improved spinal alignment");
      }
      if (analysis.headPosition < 75) {
        analysis.recommendations.push("Focus on chin tucks and neck exercises");
      }
      if (analysis.overallScore >= 85) {
        analysis.recommendations.push("Excellent posture! Current bra settings are optimal");
      }
      
      setPostureData(analysis);
      onPostureChange(analysis);
      setIsAnalyzing(false);
    }, 2000);
  };

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const getScoreColor = (score: number) => {
    if (score >= 85) return "#10B981"; // Green
    if (score >= 70) return "#F59E0B"; // Yellow
    return "#EF4444"; // Red
  };

  const getScoreIcon = (score: number) => {
    if (score >= 85) return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (score >= 70) return <Target className="h-5 w-5 text-yellow-500" />;
    return <AlertCircle className="h-5 w-5 text-red-500" />;
  };

  return (
    <Card className={`border-gray-300 bg-white shadow-lg ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          AI Posture Analysis
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <span className="text-sm text-red-700">{error}</span>
            </div>
          </div>
        )}
        
        {/* Camera View */}
        <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-video">
          {isActive ? (
            <>
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                muted
                playsInline
              />
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ display: 'none' }}
              />
              
              {/* Posture Guide Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <svg className="w-full h-full">
                  {/* Head guide */}
                  <circle
                    cx="50%"
                    cy="25%"
                    r="40"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    opacity="0.7"
                  />
                  {/* Shoulder guide */}
                  <line
                    x1="25%"
                    y1="45%"
                    x2="75%"
                    y2="45%"
                    stroke="#60A5FA"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    opacity="0.7"
                  />
                  {/* Spine guide */}
                  <line
                    x1="50%"
                    y1="35%"
                    x2="50%"
                    y2="85%"
                    stroke="#60A5FA"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    opacity="0.7"
                  />
                </svg>
                
                {/* Instructions */}
                <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-2 rounded-lg text-sm">
                  Align your head and shoulders with the guides
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <CameraOff className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">Camera not active</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Controls */}
        <div className="flex gap-2">
          {!isActive ? (
            <Button onClick={startCamera} className="flex-1">
              <Camera className="h-4 w-4 mr-2" />
              Start Posture Analysis
            </Button>
          ) : (
            <>
              <Button 
                onClick={analyzePosture} 
                disabled={isAnalyzing}
                className="flex-1"
              >
                {isAnalyzing ? "Analyzing..." : "Analyze Posture"}
              </Button>
              <Button variant="outline" onClick={stopCamera}>
                <CameraOff className="h-4 w-4 mr-2" />
                Stop
              </Button>
            </>
          )}
        </div>
        
        {/* Posture Analysis Results */}
        <AnimatePresence>
          {postureData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Overall Score */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Overall Posture Score</span>
                  {getScoreIcon(postureData.overallScore)}
                </div>
                <div className="flex items-center gap-3">
                  <div 
                    className="text-2xl font-bold"
                    style={{ color: getScoreColor(postureData.overallScore) }}
                  >
                    {postureData.overallScore}%
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <motion.div
                      className="h-3 rounded-full"
                      style={{ backgroundColor: getScoreColor(postureData.overallScore) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${postureData.overallScore}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Detailed Metrics */}
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-lg font-semibold" style={{ color: getScoreColor(postureData.shoulderAlignment) }}>
                    {Math.round(postureData.shoulderAlignment)}%
                  </div>
                  <div className="text-xs text-gray-600">Shoulders</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold" style={{ color: getScoreColor(postureData.spinalCurvature) }}>
                    {Math.round(postureData.spinalCurvature)}%
                  </div>
                  <div className="text-xs text-gray-600">Spine</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold" style={{ color: getScoreColor(postureData.headPosition) }}>
                    {Math.round(postureData.headPosition)}%
                  </div>
                  <div className="text-xs text-gray-600">Head</div>
                </div>
              </div>
              
              {/* Recommendations */}
              {postureData.recommendations.length > 0 && (
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-medium text-blue-800 mb-2">AI Recommendations</h4>
                  <ul className="space-y-1">
                    {postureData.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-blue-700 flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
};

export default PostureAnalysisCamera;