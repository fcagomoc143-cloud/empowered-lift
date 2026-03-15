/**
 * Enhanced Fallback Service - Superior browser-based alternatives
 * Provides excellent experience even without premium AI services
 */

interface FallbackVoiceOptions {
  ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort';
  text: string;
  priority: 'premium' | 'enhanced' | 'basic';
}

interface FallbackImageOptions {
  imageData: string;
  ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort';
  enhancementLevel: 'subtle' | 'moderate' | 'dramatic';
}

class EnhancedFallbackService {

  /**
   * Enhanced voice synthesis with superior browser capabilities
   */
  async generateEnhancedVoice(options: FallbackVoiceOptions): Promise<boolean> {
    try {
      // Wait for voices to load
      await this.waitForVoices();
      
      const voices = speechSynthesis.getVoices();
      const utterance = new SpeechSynthesisUtterance(this.enhanceTextForAge(options.text, options.ageGroup));
      
      // Select premium-quality voices based on age group
      const selectedVoice = this.selectOptimalVoice(voices, options.ageGroup);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      
      // Age-appropriate voice characteristics for maximum empowerment
      this.applyAgeAppropriateSettings(utterance, options.ageGroup);
      
      // Enhanced audio processing
      utterance.onstart = () => console.log(`🎙️ Enhanced ${options.ageGroup} voice started`);
      utterance.onend = () => console.log(`✅ Empowering voice complete`);
      
      speechSynthesis.speak(utterance);
      return true;
      
    } catch (error) {
      console.error('Enhanced voice synthesis failed:', error);
      return false;
    }
  }

  /**
   * Wait for voices to be available
   */
  private waitForVoices(): Promise<void> {
    return new Promise((resolve) => {
      const voices = speechSynthesis.getVoices();
      if (voices.length > 0) {
        resolve();
      } else {
        speechSynthesis.onvoiceschanged = () => resolve();
      }
    });
  }

  /**
   * Select optimal voice for age group
   */
  private selectOptimalVoice(voices: SpeechSynthesisVoice[], ageGroup: string): SpeechSynthesisVoice | null {
    // Prioritize high-quality voices
    const highQualityVoices = voices.filter(voice => 
      voice.lang.includes('en') && 
      !voice.localService && 
      voice.name.includes('Female')
    );
    
    if (highQualityVoices.length === 0) {
      return voices.find(voice => voice.lang.includes('en')) || null;
    }
    
    switch (ageGroup) {
      case 'vibrant':
        return highQualityVoices.find(v => 
          v.name.includes('Samantha') || 
          v.name.includes('Karen') ||
          v.name.includes('Zira')
        ) || highQualityVoices[0];
        
      case 'elegant':
        return highQualityVoices.find(v => 
          v.name.includes('Alex') || 
          v.name.includes('Victoria') ||
          v.lang.includes('en-GB')
        ) || highQualityVoices[0];
        
      case 'classic':
        return highQualityVoices.find(v => 
          v.name.includes('Susan') || 
          v.name.includes('Allison')
        ) || highQualityVoices[0];
        
      case 'comfort':
        return highQualityVoices.find(v => 
          v.name.includes('Moira') ||
          v.name.includes('Tessa')
        ) || highQualityVoices[0];
        
      default:
        return highQualityVoices[0];
    }
  }

  /**
   * Apply age-appropriate voice settings
   */
  private applyAgeAppropriateSettings(utterance: SpeechSynthesisUtterance, ageGroup: string): void {
    switch (ageGroup) {
      case 'vibrant':
        utterance.rate = 1.1;
        utterance.pitch = 1.2;
        utterance.volume = 0.95;
        break;
      case 'elegant':
        utterance.rate = 0.95;
        utterance.pitch = 1.05;
        utterance.volume = 0.9;
        break;
      case 'classic':
        utterance.rate = 0.85;
        utterance.pitch = 0.95;
        utterance.volume = 0.85;
        break;
      case 'comfort':
        utterance.rate = 0.75;
        utterance.pitch = 0.85;
        utterance.volume = 0.8;
        break;
    }
  }

  /**
   * Enhance text with age-appropriate empowering language
   */
  private enhanceTextForAge(text: string, ageGroup: string): string {
    switch (ageGroup) {
      case 'vibrant':
        return text
          .replace(/\./g, '!')
          .replace(/amazing/g, 'absolutely incredible')
          .replace(/good/g, 'fantastic')
          .replace(/you/g, 'you, gorgeous');
          
      case 'elegant':
        return text
          .replace(/you/g, 'you, as a sophisticated woman,')
          .replace(/great/g, 'exceptional')
          .replace(/good/g, 'excellent');
          
      case 'classic':
        return text
          .replace(/you/g, 'you, with your wisdom and experience,')
          .replace(/amazing/g, 'truly remarkable')
          .replace(/good/g, 'wonderful');
          
      case 'comfort':
        return text
          .replace(/\./g, '... ')
          .replace(/you/g, 'you, dear,')
          .replace(/great/g, 'lovely')
          .replace(/amazing/g, 'simply beautiful');
          
      default:
        return text;
    }
  }

  /**
   * Enhanced image processing with advanced CSS filters
   */
  async enhanceImageWithAdvancedFilters(options: FallbackImageOptions): Promise<string> {
    try {
      console.log(`🎨 Applying enhanced ${options.ageGroup} image filters...`);
      
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d')!;
          
          canvas.width = img.width;
          canvas.height = img.height;
          
          // Apply age-appropriate enhancement filters
          this.applyAdvancedFilters(ctx, options.ageGroup, options.enhancementLevel);
          
          // Draw enhanced image
          ctx.drawImage(img, 0, 0);
          
          // Apply post-processing effects
          this.applyPostProcessingEffects(ctx, canvas.width, canvas.height, options.ageGroup);
          
          const enhancedImageData = canvas.toDataURL('image/jpeg', 0.95);
          console.log(`✅ Enhanced image ready for ${options.ageGroup} group`);
          resolve(enhancedImageData);
        };
        
        img.src = options.imageData;
      });
      
    } catch (error) {
      console.error('Enhanced image processing failed:', error);
      return options.imageData; // Return original if enhancement fails
    }
  }

  /**
   * Apply advanced CSS filters for age groups
   */
  private applyAdvancedFilters(ctx: CanvasRenderingContext2D, ageGroup: string, level: string): void {
    const intensity = level === 'dramatic' ? 1.2 : level === 'moderate' ? 1.0 : 0.7;
    
    switch (ageGroup) {
      case 'vibrant':
        ctx.filter = `brightness(${110 * intensity}%) contrast(${115 * intensity}%) saturate(${125 * intensity}%) hue-rotate(${2 * intensity}deg)`;
        break;
      case 'elegant':
        ctx.filter = `brightness(${105 * intensity}%) contrast(${108 * intensity}%) saturate(${110 * intensity}%) blur(${0.3 * intensity}px)`;
        break;
      case 'classic':
        ctx.filter = `brightness(${103 * intensity}%) contrast(${106 * intensity}%) saturate(${95 * intensity}%) sepia(${3 * intensity}%)`;
        break;
      case 'comfort':
        ctx.filter = `brightness(${108 * intensity}%) contrast(${95 * intensity}%) saturate(${90 * intensity}%) warmth(${5 * intensity}%)`;
        break;
    }
  }

  /**
   * Apply post-processing effects
   */
  private applyPostProcessingEffects(ctx: CanvasRenderingContext2D, width: number, height: number, ageGroup: string): void {
    // Create subtle enhancement overlays
    const gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, Math.max(width, height)/2);
    
    switch (ageGroup) {
      case 'vibrant':
        gradient.addColorStop(0, 'rgba(0, 255, 255, 0.05)');
        gradient.addColorStop(1, 'rgba(255, 0, 255, 0.02)');
        break;
      case 'elegant':
        gradient.addColorStop(0, 'rgba(186, 85, 211, 0.03)');
        gradient.addColorStop(1, 'rgba(255, 215, 0, 0.02)');
        break;
      case 'classic':
        gradient.addColorStop(0, 'rgba(255, 182, 193, 0.03)');
        gradient.addColorStop(1, 'rgba(255, 165, 0, 0.02)');
        break;
      case 'comfort':
        gradient.addColorStop(0, 'rgba(135, 206, 235, 0.03)');
        gradient.addColorStop(1, 'rgba(255, 255, 224, 0.02)');
        break;
    }
    
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
  }

  /**
   * Get enhanced health insights using advanced analytics
   */
  generateEnhancedHealthInsights(healthData: any, ageGroup: string): string {
    const insights = [];
    
    // Analyze patterns based on age group
    switch (ageGroup) {
      case 'vibrant':
        insights.push(`Your energy levels are ${healthData.stress?.level < 30 ? 'absolutely amazing' : 'looking good'}! 🔥`);
        insights.push(`Keep crushing those step goals - you're unstoppable! 💪`);
        break;
      case 'elegant':
        insights.push(`Your health metrics show excellent self-care habits.`);
        insights.push(`Your balanced approach to wellness is truly admirable.`);
        break;
      case 'classic':
        insights.push(`Your health journey reflects wisdom and experience.`);
        insights.push(`You're setting a wonderful example of healthy living.`);
        break;
      case 'comfort':
        insights.push(`Your health progress is lovely and steady.`);
        insights.push(`Taking care of yourself is such a beautiful thing.`);
        break;
    }
    
    return insights.join(' ');
  }

  /**
   * Check if premium services are available
   */
  async checkPremiumAvailability(): Promise<{
    voice: boolean;
    image: boolean;
    analysis: boolean;
  }> {
    return {
      voice: !!import.meta.env.VITE_ELEVENLABS_API_KEY,
      image: !!import.meta.env.VITE_OPENAI_API_KEY,
      analysis: !!import.meta.env.VITE_ANTHROPIC_API_KEY
    };
  }
}

export const enhancedFallbackService = new EnhancedFallbackService();
export type { FallbackVoiceOptions, FallbackImageOptions };