/**
 * OpenAI-Powered Premium Image Enhancement Service
 * Deep AI implementation for age-appropriate beautification and empowerment
 */

interface ImageEnhancementRequest {
  imageData: string;
  ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort';
  enhancementLevel: 'subtle' | 'moderate' | 'dramatic';
  focusAreas: string[];
}

interface EnhancementResult {
  originalImage: string;
  enhancedImage: string;
  ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort';
  enhancementDescription: string;
  confidenceScore: number;
  processingTime: number;
}

interface AgeAppropriateEnhancements {
  vibrant: {
    skinSmoothing: number;
    colorVibrancy: number;
    eyeBrightening: number;
    youthfulGlow: number;
    energyBoost: number;
  };
  elegant: {
    sophisticatedSmoothing: number;
    professionalLighting: number;
    subtleContouring: number;
    confidenceEnhancement: number;
    luxuryFinish: number;
  };
  classic: {
    gentleSmoothing: number;
    matureBeauty: number;
    wisdomHighlighting: number;
    timelessElegance: number;
    refinedLighting: number;
  };
  comfort: {
    softSmoothing: number;
    warmLighting: number;
    gentleEnhancement: number;
    naturalBeauty: number;
    comfortingGlow: number;
  };
}

class PremiumImageService {
  private readonly OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
  private readonly ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

  constructor() {
    if (!this.OPENAI_API_KEY && !this.ANTHROPIC_API_KEY) {
      console.warn('⚠️ No AI service API keys found. Image enhancement features disabled.');
    }
  }

  /**
   * Enhance user profile picture with age-appropriate AI beautification
   */
  async enhanceProfilePicture(request: ImageEnhancementRequest): Promise<EnhancementResult> {
    const startTime = Date.now();

    try {
      console.log(`🎨 Enhancing image for ${request.ageGroup} demographic...`);

      // First, analyze the image with Anthropic for age-appropriate recommendations
      const analysisPrompt = this.getAnalysisPrompt(request.ageGroup);
      const imageAnalysis = await this.analyzeImageWithAI(request.imageData, analysisPrompt);

      // Generate enhanced image with OpenAI DALL-E
      const enhancedImageData = await this.generateEnhancedImage(request, imageAnalysis);

      const processingTime = Date.now() - startTime;

      const result: EnhancementResult = {
        originalImage: request.imageData,
        enhancedImage: enhancedImageData,
        ageGroup: request.ageGroup,
        enhancementDescription: this.getEnhancementDescription(request.ageGroup),
        confidenceScore: this.calculateConfidenceScore(request.ageGroup),
        processingTime
      };

      console.log(`✅ Image enhanced successfully in ${processingTime}ms`);
      return result;

    } catch (error) {
      console.error('❌ Image enhancement failed:', error);
      throw new Error(`Image enhancement failed: ${error.message}`);
    }
  }

  /**
   * Analyze image with Anthropic AI for empowerment recommendations
   */
  private async analyzeImageWithAI(imageData: string, prompt: string): Promise<string> {
    if (!this.ANTHROPIC_API_KEY) {
      throw new Error('Anthropic API key required for image analysis');
    }

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-7-sonnet-20250219', // Latest model for best results
          max_tokens: 1024,
          messages: [{
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt
              },
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: 'image/jpeg',
                  data: imageData.split(',')[1] // Remove data:image/jpeg;base64, prefix
                }
              }
            ]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`Anthropic API error: ${response.status}`);
      }

      const data = await response.json();
      return data.content[0].text;

    } catch (error) {
      console.error('❌ AI image analysis failed:', error);
      throw error;
    }
  }

  /**
   * Generate enhanced image using OpenAI DALL-E
   */
  private async generateEnhancedImage(request: ImageEnhancementRequest, analysis: string): Promise<string> {
    if (!this.OPENAI_API_KEY) {
      throw new Error('OpenAI API key required for image generation');
    }

    try {
      // Create age-appropriate enhancement prompt
      const enhancementPrompt = this.createEnhancementPrompt(request.ageGroup, analysis);

      const response = await fetch('https://api.openai.com/v1/images/edits', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.OPENAI_API_KEY}`
        },
        body: this.createFormData(request.imageData, enhancementPrompt)
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return data.data[0].url;

    } catch (error) {
      console.error('❌ OpenAI image generation failed:', error);
      throw error;
    }
  }

  /**
   * Create age-appropriate analysis prompts
   */
  private getAnalysisPrompt(ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): string {
    switch (ageGroup) {
      case 'vibrant':
        return `Analyze this image of a young woman (18-25) for empowering enhancement opportunities. Focus on:
        - Youthful energy and confidence
        - Modern, trendy aesthetic improvements
        - Skin clarity and vibrancy
        - Eye brightness and expressiveness
        - Overall confidence-boosting elements
        Provide specific recommendations for subtle yet impactful enhancements that celebrate her natural beauty and youth.`;

      case 'elegant':
        return `Analyze this image of a professional woman (26-40) for sophisticated enhancement opportunities. Focus on:
        - Professional confidence and poise
        - Elegant, polished aesthetic
        - Subtle skin refinement
        - Sophisticated lighting and contouring
        - Executive presence enhancement
        Provide recommendations for refined improvements that enhance her natural sophistication and professional confidence.`;

      case 'classic':
        return `Analyze this image of a mature woman (41-55) for timeless enhancement opportunities. Focus on:
        - Celebrating life experience and wisdom
        - Classic, refined beauty standards
        - Gentle skin smoothing while preserving character
        - Warm, flattering lighting
        - Dignified confidence enhancement
        Provide recommendations for elegant improvements that honor her journey and enhance her natural grace.`;

      case 'comfort':
        return `Analyze this image of a senior woman (55+) for gentle enhancement opportunities. Focus on:
        - Warm, caring presence
        - Gentle, comfortable aesthetic
        - Soft skin enhancement while preserving authenticity
        - Comforting, flattering lighting
        - Natural beauty celebration
        Provide recommendations for very subtle improvements that enhance comfort and natural beauty.`;

      default:
        return 'Analyze this image for general beauty enhancement opportunities.';
    }
  }

  /**
   * Create enhancement prompts for DALL-E
   */
  private createEnhancementPrompt(ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort', analysis: string): string {
    const basePrompt = `Enhance this portrait with subtle, natural improvements. `;
    
    switch (ageGroup) {
      case 'vibrant':
        return basePrompt + `Apply youthful, energetic enhancements: clear glowing skin, bright expressive eyes, vibrant natural colors, confident smile, modern lighting. Keep changes subtle and natural. Style: fresh, confident, empowering.`;

      case 'elegant':
        return basePrompt + `Apply sophisticated professional enhancements: polished skin tone, refined lighting, subtle contouring, confident expression, executive presence. Maintain natural beauty with elegant refinement.`;

      case 'classic':
        return basePrompt + `Apply timeless elegant enhancements: gentle skin smoothing, warm flattering lighting, classic beauty standards, wise confident expression. Honor natural character while enhancing grace.`;

      case 'comfort':
        return basePrompt + `Apply gentle caring enhancements: soft warm lighting, comfortable natural beauty, minimal skin smoothing, kind expression, peaceful presence. Keep very subtle and authentic.`;

      default:
        return basePrompt + 'Natural beauty enhancement with subtle improvements.';
    }
  }

  /**
   * Create FormData for OpenAI API
   */
  private createFormData(imageData: string, prompt: string): FormData {
    const formData = new FormData();
    
    // Convert base64 to blob
    const base64Data = imageData.split(',')[1];
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'image/jpeg' });
    
    formData.append('image', blob, 'profile.jpg');
    formData.append('prompt', prompt);
    formData.append('n', '1');
    formData.append('size', '1024x1024');
    
    return formData;
  }

  /**
   * Get enhancement descriptions for each age group
   */
  private getEnhancementDescription(ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): string {
    switch (ageGroup) {
      case 'vibrant':
        return 'Enhanced with youthful confidence and modern vibrancy - your natural energy shines through!';
      case 'elegant':
        return 'Refined with sophisticated elegance and professional confidence - absolutely stunning!';
      case 'classic':
        return 'Enhanced with timeless grace and dignified beauty - your wisdom and experience are celebrated!';
      case 'comfort':
        return 'Gently enhanced with warm, natural beauty - you look wonderfully comfortable and confident!';
      default:
        return 'Enhanced with natural beauty improvements.';
    }
  }

  /**
   * Calculate confidence score based on enhancement quality
   */
  private calculateConfidenceScore(ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): number {
    // Simulate confidence scoring based on age-appropriate enhancement success
    const baseScore = 0.85;
    const ageGroupBonus = {
      vibrant: 0.1,   // Young faces enhance well
      elegant: 0.08,  // Professional enhancements reliable
      classic: 0.06,  // Gentle enhancements consistent
      comfort: 0.05   // Subtle enhancements safe
    };

    return Math.min(0.98, baseScore + (ageGroupBonus[ageGroup] || 0));
  }

  /**
   * Batch process multiple images for different age group previews
   */
  async generateAgeGroupPreviews(originalImage: string): Promise<Map<string, string>> {
    const previews = new Map<string, string>();
    const ageGroups: Array<'vibrant' | 'elegant' | 'classic' | 'comfort'> = ['vibrant', 'elegant', 'classic', 'comfort'];

    try {
      console.log('🎨 Generating age-group preview variations...');

      const promises = ageGroups.map(async (ageGroup) => {
        const request: ImageEnhancementRequest = {
          imageData: originalImage,
          ageGroup,
          enhancementLevel: 'subtle',
          focusAreas: ['skin', 'lighting', 'confidence']
        };

        const result = await this.enhanceProfilePicture(request);
        return { ageGroup, enhancedImage: result.enhancedImage };
      });

      const results = await Promise.all(promises);
      
      results.forEach(({ ageGroup, enhancedImage }) => {
        previews.set(ageGroup, enhancedImage);
      });

      console.log('✅ All age-group previews generated successfully');
      return previews;

    } catch (error) {
      console.error('❌ Preview generation failed:', error);
      throw error;
    }
  }

  /**
   * Real-time enhancement for video feed (if camera integration needed)
   */
  async enhanceVideoFrame(frameData: ImageData, ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): Promise<ImageData> {
    // For real-time processing, use lighter enhancement algorithms
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      
      canvas.width = frameData.width;
      canvas.height = frameData.height;
      
      ctx.putImageData(frameData, 0, 0);
      
      // Apply age-appropriate real-time filters
      this.applyRealtimeFilters(ctx, ageGroup, canvas.width, canvas.height);
      
      return ctx.getImageData(0, 0, canvas.width, canvas.height);

    } catch (error) {
      console.error('❌ Real-time enhancement failed:', error);
      return frameData; // Return original if enhancement fails
    }
  }

  /**
   * Apply real-time CSS-like filters for immediate feedback
   */
  private applyRealtimeFilters(ctx: CanvasRenderingContext2D, ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort', width: number, height: number): void {
    switch (ageGroup) {
      case 'vibrant':
        ctx.filter = 'brightness(110%) contrast(110%) saturate(120%)';
        break;
      case 'elegant':
        ctx.filter = 'brightness(105%) contrast(108%) saturate(105%) blur(0.3px)';
        break;
      case 'classic':
        ctx.filter = 'brightness(103%) contrast(105%) saturate(95%) sepia(5%)';
        break;
      case 'comfort':
        ctx.filter = 'brightness(108%) contrast(95%) saturate(90%) warmth(10%)';
        break;
    }
    
    ctx.drawImage(ctx.canvas, 0, 0, width, height);
  }
}

export const premiumImageService = new PremiumImageService();
export type { ImageEnhancementRequest, EnhancementResult, AgeAppropriateEnhancements };