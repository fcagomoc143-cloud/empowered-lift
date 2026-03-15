import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Info, Check, ArrowRight, X, Upload, Camera, Ruler, HelpCircle, Ruler as Tape } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProfessionalFittingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfessionalFittingModal: React.FC<ProfessionalFittingModalProps> = ({
  isOpen,
  onClose
}) => {
  const [step, setStep] = useState(1);
  const [measurements, setMeasurements] = useState({
    underbust: '',
    bust: '',
    nippleHeight: '',
    nippleSeparation: '',
    breastWidth: '',
    shoulderWidth: '',
    bodyType: '',
    cupSize: '',
    additionalNotes: ''
  });
  const [images, setImages] = useState<{
    frontView: string | null;
    sideView: string | null;
  }>({
    frontView: null,
    sideView: null
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const { toast } = useToast();

  const totalSteps = 5;

  const handleNextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Final step - process measurements
      processAndAnalyze();
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setMeasurements(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setMeasurements(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (type: 'frontView' | 'sideView', e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImages(prev => ({
          ...prev,
          [type]: event.target?.result as string
        }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const processAndAnalyze = () => {
    setIsProcessing(true);
    
    // Simulate analysis process
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setProcessingProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          // Mock analysis results
          setAnalysisResults({
            recommendedSettings: {
              leftLift: 3.5,
              rightLift: 4.0,
              strapTension: 2.8,
              materialTension: 'medium',
              nippleReveal: 'minimal'
            },
            bodyAnalysis: {
              bodyType: 'hourglass',
              asymmetry: 'slight right',
              supportNeeds: 'moderate to high',
              activitySuitability: ['everyday', 'light exercise', 'casual']
            },
            customAdvice: "Based on your measurements, we recommend a slightly higher lift setting for the right breast to balance asymmetry. The under breast body strap should be set to moderate tension for optimal support during daily activities. Your measurements indicate you would benefit from medium nipple reveal settings."
          });
          setIsProcessing(false);
        }, 500);
      }
    }, 100);
  };

  const handleApplySettings = () => {
    // Send settings to device
    toast({
      title: "Professional Fitting Complete",
      description: "Your personalized settings have been applied to your EmpowerLift device.",
      duration: 5000,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-xl text-primary">
            Professional Fitting Assistant
          </DialogTitle>
          <DialogDescription className="text-center">
            Personalized settings for optimal comfort and support
          </DialogDescription>
        </DialogHeader>

        {/* Progress indicator */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
          </div>
          <Progress value={(step / totalSteps) * 100} className="h-2" />
        </div>

        {/* Step 1: Introduction */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="bg-primary-50 rounded-lg p-4 border border-primary-100">
              <h3 className="font-medium text-primary flex items-center gap-2">
                <Info className="h-5 w-5" />
                Welcome to Professional Fitting
              </h3>
              <p className="mt-2 text-sm">
                This assistant will guide you through taking precise measurements to properly fit your EmpowerLift bra based on your unique body dimensions.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-medium">What you'll need:</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <Tape className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>A soft measuring tape</span>
                </li>
                <li className="flex items-start gap-2">
                  <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Option to take or upload front and side photos for more accurate AI analysis (optional but recommended)</span>
                </li>
                <li className="flex items-start gap-2">
                  <HelpCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>5-10 minutes of uninterrupted time</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
              <h3 className="font-medium text-blue-700 flex items-center gap-2">
                <Info className="h-5 w-5" />
                Privacy Note
              </h3>
              <p className="mt-2 text-sm">
                Your measurements and images are securely processed directly on your device for analysis. Nothing is stored on external servers or shared with third parties.
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Basic Measurements */}
        {step === 2 && (
          <div className="space-y-6">
            <h3 className="font-medium text-center">Basic Measurements</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="underbust">Underbust Measurement (cm)</Label>
                <div className="flex gap-2">
                  <Input
                    id="underbust"
                    name="underbust"
                    type="number"
                    placeholder="e.g., 76"
                    value={measurements.underbust}
                    onChange={handleInputChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      toast({
                        title: "Measurement Guide",
                        description: "Measure firmly around your torso directly under your breasts, keeping the tape level.",
                        duration: 5000,
                      });
                    }}
                  >
                    <HelpCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bust">Bust Measurement (cm)</Label>
                <div className="flex gap-2">
                  <Input
                    id="bust"
                    name="bust"
                    type="number"
                    placeholder="e.g., 90"
                    value={measurements.bust}
                    onChange={handleInputChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      toast({
                        title: "Measurement Guide",
                        description: "Measure around the fullest part of your breasts while wearing a non-padded bra.",
                        duration: 5000,
                      });
                    }}
                  >
                    <HelpCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="shoulderWidth">Shoulder Width (cm)</Label>
                <div className="flex gap-2">
                  <Input
                    id="shoulderWidth"
                    name="shoulderWidth"
                    type="number"
                    placeholder="e.g., 38"
                    value={measurements.shoulderWidth}
                    onChange={handleInputChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      toast({
                        title: "Measurement Guide",
                        description: "Measure from the edge of one shoulder across to the other at the widest point.",
                        duration: 5000,
                      });
                    }}
                  >
                    <HelpCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cupSize">Current Cup Size</Label>
                <Select 
                  onValueChange={(value) => handleSelectChange('cupSize', value)}
                  value={measurements.cupSize}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select cup size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AA">AA</SelectItem>
                    <SelectItem value="A">A</SelectItem>
                    <SelectItem value="B">B</SelectItem>
                    <SelectItem value="C">C</SelectItem>
                    <SelectItem value="D">D</SelectItem>
                    <SelectItem value="DD">DD</SelectItem>
                    <SelectItem value="E">E</SelectItem>
                    <SelectItem value="F">F</SelectItem>
                    <SelectItem value="G">G</SelectItem>
                    <SelectItem value="H">H</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Specific Measurements */}
        {step === 3 && (
          <div className="space-y-6">
            <h3 className="font-medium text-center">Detailed Measurements</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nippleHeight">Nipple Height (cm)</Label>
                <div className="flex gap-2">
                  <Input
                    id="nippleHeight"
                    name="nippleHeight"
                    type="number"
                    step="0.1"
                    placeholder="e.g., 12.5"
                    value={measurements.nippleHeight}
                    onChange={handleInputChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      toast({
                        title: "Measurement Guide",
                        description: "Measure from the inframammary fold (where breast meets chest) to the nipple.",
                        duration: 5000,
                      });
                    }}
                  >
                    <HelpCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="nippleSeparation">Nipple Separation (cm)</Label>
                <div className="flex gap-2">
                  <Input
                    id="nippleSeparation"
                    name="nippleSeparation"
                    type="number"
                    step="0.1"
                    placeholder="e.g., 20"
                    value={measurements.nippleSeparation}
                    onChange={handleInputChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      toast({
                        title: "Measurement Guide",
                        description: "Measure the distance between nipples horizontally.",
                        duration: 5000,
                      });
                    }}
                  >
                    <HelpCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="breastWidth">Breast Width (cm)</Label>
                <div className="flex gap-2">
                  <Input
                    id="breastWidth"
                    name="breastWidth"
                    type="number"
                    step="0.1"
                    placeholder="e.g., 14"
                    value={measurements.breastWidth}
                    onChange={handleInputChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      toast({
                        title: "Measurement Guide",
                        description: "Measure the width of each breast from side to side at the widest point.",
                        duration: 5000,
                      });
                    }}
                  >
                    <HelpCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bodyType">Body Type</Label>
                <Select 
                  onValueChange={(value) => handleSelectChange('bodyType', value)}
                  value={measurements.bodyType}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select body type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="athletic">Athletic</SelectItem>
                    <SelectItem value="hourglass">Hourglass</SelectItem>
                    <SelectItem value="pear">Pear</SelectItem>
                    <SelectItem value="apple">Apple</SelectItem>
                    <SelectItem value="rectangle">Rectangle</SelectItem>
                    <SelectItem value="inverted-triangle">Inverted Triangle</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Visual Analysis (optional) */}
        {step === 4 && (
          <div className="space-y-6">
            <h3 className="font-medium text-center">Visual Analysis (Optional)</h3>
            <p className="text-sm text-center text-muted-foreground mb-4">
              Upload photos for more accurate AI analysis. Front and side views help determine proper fit.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="text-center">
                    <h4 className="font-medium">Front View</h4>
                    <p className="text-xs text-muted-foreground">Wearing a simple fitted top</p>
                  </div>
                  
                  {images.frontView ? (
                    <div className="relative aspect-[3/4] bg-muted rounded-md overflow-hidden">
                      <img 
                        src={images.frontView} 
                        alt="Front view" 
                        className="object-cover w-full h-full"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-6 w-6"
                        onClick={() => setImages(prev => ({ ...prev, frontView: null }))}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <label 
                        htmlFor="front-upload" 
                        className="flex flex-col items-center justify-center w-full aspect-[3/4] border-2 border-dashed border-muted-foreground/25 rounded-md cursor-pointer hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex flex-col items-center justify-center p-4">
                          <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                          <p className="text-xs text-center text-muted-foreground">
                            Click to upload or drag and drop
                          </p>
                        </div>
                        <input 
                          id="front-upload" 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleImageUpload('frontView', e)}
                        />
                      </label>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="text-center">
                    <h4 className="font-medium">Side View</h4>
                    <p className="text-xs text-muted-foreground">Profile shot in a fitted top</p>
                  </div>
                  
                  {images.sideView ? (
                    <div className="relative aspect-[3/4] bg-muted rounded-md overflow-hidden">
                      <img 
                        src={images.sideView} 
                        alt="Side view" 
                        className="object-cover w-full h-full"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-6 w-6"
                        onClick={() => setImages(prev => ({ ...prev, sideView: null }))}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <label 
                        htmlFor="side-upload" 
                        className="flex flex-col items-center justify-center w-full aspect-[3/4] border-2 border-dashed border-muted-foreground/25 rounded-md cursor-pointer hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex flex-col items-center justify-center p-4">
                          <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                          <p className="text-xs text-center text-muted-foreground">
                            Click to upload or drag and drop
                          </p>
                        </div>
                        <input 
                          id="side-upload" 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleImageUpload('sideView', e)}
                        />
                      </label>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            
            <div className="text-center text-sm text-muted-foreground mt-4">
              <p>This is optional. You can skip this step if you prefer not to upload photos.</p>
            </div>
          </div>
        )}

        {/* Step 5: Additional Information */}
        {step === 5 && (
          <div className="space-y-6">
            <h3 className="font-medium text-center">Additional Information</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="additionalNotes">Any specific comfort issues or preferences?</Label>
                <Textarea
                  id="additionalNotes"
                  name="additionalNotes"
                  placeholder="E.g., discomfort during specific activities, uneven breast size, sensitivity, preferences for lift or support level..."
                  value={measurements.additionalNotes}
                  onChange={handleInputChange}
                  rows={4}
                />
              </div>
              
              <div className="bg-primary-50 rounded-lg p-4 border border-primary-100">
                <h4 className="font-medium text-primary flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  What happens next?
                </h4>
                <p className="mt-2 text-sm">
                  After submitting, our AI will analyze your measurements to generate personalized EmpowerLift settings including:
                </p>
                <ul className="mt-2 space-y-1 text-sm ml-5 list-disc">
                  <li>Optimal lift levels for each side</li>
                  <li>Under Breast Body Strap tension</li>
                  <li>Over Shoulder Strap settings</li>
                  <li>Nipple reveal recommendations</li>
                  <li>Activity-specific adjustments</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Analysis in Progress */}
        {isProcessing && (
          <div className="space-y-8 py-4">
            <h3 className="font-medium text-center">Analyzing Your Measurements</h3>
            
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="animate-spin w-full h-full text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              
              <div className="w-full max-w-md mt-6">
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Processing...</span>
                  <span>{processingProgress}%</span>
                </div>
                <Progress value={processingProgress} className="h-2" />
              </div>
              
              <p className="mt-6 text-sm text-center text-muted-foreground max-w-sm">
                Our AI is analyzing your measurements to generate personalized settings for optimal fit and comfort.
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        {!isProcessing && analysisResults && (
          <div className="space-y-6">
            <h3 className="font-medium text-center">Your Personalized Fitting Results</h3>
            
            <Tabs defaultValue="recommendations" className="w-full">
              <TabsList className="grid grid-cols-3 mb-4">
                <TabsTrigger value="recommendations">Settings</TabsTrigger>
                <TabsTrigger value="analysis">Analysis</TabsTrigger>
                <TabsTrigger value="advice">Advice</TabsTrigger>
              </TabsList>
              
              <TabsContent value="recommendations" className="space-y-4">
                <div className="space-y-4 bg-primary-50 rounded-lg p-4 border border-primary-100">
                  <div className="space-y-2">
                    <Label>Left Lift Level</Label>
                    <div className="flex items-center gap-2">
                      <Slider 
                        value={[analysisResults.recommendedSettings.leftLift]} 
                        max={10} 
                        step={0.1}
                        disabled
                      />
                      <span className="w-8 text-center font-medium">{analysisResults.recommendedSettings.leftLift}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Right Lift Level</Label>
                    <div className="flex items-center gap-2">
                      <Slider 
                        value={[analysisResults.recommendedSettings.rightLift]} 
                        max={10} 
                        step={0.1}
                        disabled
                      />
                      <span className="w-8 text-center font-medium">{analysisResults.recommendedSettings.rightLift}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Under Breast Body Strap Tension</Label>
                    <div className="flex items-center gap-2">
                      <Slider 
                        value={[analysisResults.recommendedSettings.strapTension]} 
                        max={5} 
                        step={0.1}
                        disabled
                      />
                      <span className="w-8 text-center font-medium">{analysisResults.recommendedSettings.strapTension}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Material Tension</Label>
                      <div className="mt-1 py-2 px-3 bg-white rounded border">
                        <span className="capitalize">{analysisResults.recommendedSettings.materialTension}</span>
                      </div>
                    </div>
                    
                    <div>
                      <Label>Nipple Reveal</Label>
                      <div className="mt-1 py-2 px-3 bg-white rounded border">
                        <span className="capitalize">{analysisResults.recommendedSettings.nippleReveal}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="analysis" className="space-y-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Body Type</Label>
                      <div className="mt-1 py-2 px-3 bg-muted rounded">
                        <span className="capitalize">{analysisResults.bodyAnalysis.bodyType}</span>
                      </div>
                    </div>
                    
                    <div>
                      <Label>Asymmetry</Label>
                      <div className="mt-1 py-2 px-3 bg-muted rounded">
                        <span className="capitalize">{analysisResults.bodyAnalysis.asymmetry}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <Label>Support Needs</Label>
                    <div className="mt-1 py-2 px-3 bg-muted rounded">
                      <span className="capitalize">{analysisResults.bodyAnalysis.supportNeeds}</span>
                    </div>
                  </div>
                  
                  <div>
                    <Label>Activity Suitability</Label>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {analysisResults.bodyAnalysis.activitySuitability.map((activity: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs capitalize">
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="advice" className="space-y-4">
                <div className="bg-muted p-4 rounded-lg text-sm">
                  {analysisResults.customAdvice}
                </div>
                
                <div className="flex items-center gap-2 mt-4 p-3 bg-green-50 border border-green-100 rounded-lg">
                  <Check className="h-5 w-5 text-green-500" />
                  <p className="text-sm text-green-700">
                    Your settings are ready to be applied to your EmpowerLift device.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-center">
              <Button
                onClick={handleApplySettings}
                className="w-full bg-primary hover:bg-primary/90"
              >
                Apply These Settings to My Device
              </Button>
            </div>
          </div>
        )}

        <DialogFooter className="flex flex-col-reverse sm:flex-row sm:justify-between sm:space-x-2">
          {!analysisResults && (
            <>
              {step > 1 && !isProcessing && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevStep}
                >
                  Previous
                </Button>
              )}
              
              {step < totalSteps && !isProcessing && (
                <Button type="button" onClick={handleNextStep}>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              
              {step === totalSteps && !isProcessing && (
                <Button type="button" onClick={handleNextStep}>
                  Generate Personalized Settings
                </Button>
              )}
            </>
          )}
          
          {isProcessing && (
            <Button type="button" variant="outline" disabled>
              Processing...
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProfessionalFittingModal;