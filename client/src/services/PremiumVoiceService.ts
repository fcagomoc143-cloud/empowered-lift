/**
 * ElevenLabs Premium Voice Synthesis Service
 * Deep AI implementation for age-appropriate endearing voices
 */

interface VoiceProfile {
  voiceId: string;
  name: string;
  ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort';
  characteristics: string;
  emotionalTone: string;
}

interface VoiceSettings {
  stability: number;      // 0-1: Voice consistency
  similarity_boost: number; // 0-1: Voice clarity
  style: number;          // 0-1: Style exaggeration
  use_speaker_boost: boolean;
}

class PremiumVoiceService {
  private readonly API_BASE = 'https://api.elevenlabs.io/v1';
  private readonly API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY;

  // Carefully selected voices for maximum empowerment and appeal to each age group
  private readonly VOICE_PROFILES: VoiceProfile[] = [
    {
      voiceId: 'EXAVITQu4vr4xnSDxMaL', // Bella - Young, energetic
      name: 'Zara',
      ageGroup: 'vibrant',
      characteristics: 'Upbeat, confident, relatable Gen Z energy',
      emotionalTone: 'Inspiring and motivational with youthful enthusiasm'
    },
    {
      voiceId: 'TxGEqnHWrfWFTfGW9XjX', // Josh - Professional, warm
      name: 'Elena',
      ageGroup: 'elegant', 
      characteristics: 'Sophisticated, warm, aspirational professional voice',
      emotionalTone: 'Encouraging and empowering with elegant confidence'
    },
    {
      voiceId: 'VR6AewLTigWG4xSOukaG', // Arnold - Mature, authoritative
      name: 'Diana',
      ageGroup: 'classic',
      characteristics: 'Mature, wise, reassuring with gentle authority',
      emotionalTone: 'Supportive and dignified with life experience wisdom'
    },
    {
      voiceId: 'pNInz6obpgDQGcFmaJgB', // Adam - Clear, gentle
      name: 'Grace',
      ageGroup: 'comfort',
      characteristics: 'Caring, grandmotherly, nurturing and patient',
      emotionalTone: 'Gentle, comforting, and deeply understanding'
    }
  ];

  constructor() {
    if (!this.API_KEY) {
      console.log('🔄 Premium voice service will use enhanced browser speech synthesis');
    } else {
      console.log('🎙️ Premium ElevenLabs voice service ready!');
    }
  }

  /**
   * Get voice profile for specific age group
   */
  private getVoiceProfile(ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): VoiceProfile {
    return this.VOICE_PROFILES.find(profile => profile.ageGroup === ageGroup) || this.VOICE_PROFILES[0];
  }

  /**
   * Get optimal voice settings for each age group
   */
  private getVoiceSettings(ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): VoiceSettings {
    switch (ageGroup) {
      case 'vibrant':
        return {
          stability: 0.75,        // High energy, some variation
          similarity_boost: 0.85,  // Clear and punchy
          style: 0.8,             // Expressive and dynamic
          use_speaker_boost: true
        };
      case 'elegant':
        return {
          stability: 0.85,        // Professional consistency
          similarity_boost: 0.9,   // Crystal clear
          style: 0.6,             // Moderate style, sophisticated
          use_speaker_boost: true
        };
      case 'classic':
        return {
          stability: 0.9,         // Very stable, mature
          similarity_boost: 0.8,   // Warm and clear
          style: 0.4,             // Gentle, not over-styled
          use_speaker_boost: false
        };
      case 'comfort':
        return {
          stability: 0.95,        // Maximum stability, gentle
          similarity_boost: 0.75,  // Soft and comforting
          style: 0.3,             // Minimal style, natural
          use_speaker_boost: false
        };
      default:
        return {
          stability: 0.8,
          similarity_boost: 0.8,
          style: 0.5,
          use_speaker_boost: true
        };
    }
  }

  /**
   * Generate premium age-appropriate empowering speech
   */
  async generateEmpoweringSpeech(
    text: string, 
    ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'
  ): Promise<AudioBuffer | null> {
    if (!this.API_KEY) {
      console.warn('⚠️ No ElevenLabs API key - falling back to browser speech synthesis');
      return null;
    }

    try {
      const voiceProfile = this.getVoiceProfile(ageGroup);
      const voiceSettings = this.getVoiceSettings(ageGroup);

      console.log(`🎙️ Generating ${voiceProfile.name}'s voice for ${ageGroup} group...`);

      const response = await fetch(`${this.API_BASE}/text-to-speech/${voiceProfile.voiceId}`, {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': this.API_KEY
        },
        body: JSON.stringify({
          text: this.enhanceTextForAgeGroup(text, ageGroup),
          model_id: 'eleven_multilingual_v2',
          voice_settings: voiceSettings
        })
      });

      if (!response.ok) {
        throw new Error(`ElevenLabs API error: ${response.status} ${response.statusText}`);
      }

      const audioArrayBuffer = await response.arrayBuffer();
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const audioBuffer = await audioContext.decodeAudioData(audioArrayBuffer);

      console.log(`✅ Premium voice generated for ${ageGroup} group`);
      return audioBuffer;

    } catch (error) {
      console.error('❌ Premium voice generation failed:', error);
      // Return null instead of throwing to allow graceful fallback
      return null;
    }
  }

  /**
   * Enhance text with age-appropriate emotional cues
   */
  private enhanceTextForAgeGroup(text: string, ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): string {
    switch (ageGroup) {
      case 'vibrant':
        // Add Gen Z energy and excitement
        return text
          .replace(/\./g, '!')
          .replace(/EmpowerLift/g, 'EmpowerLift - your ultimate game-changer')
          .replace(/you can/g, 'you absolutely CAN')
          .replace(/possible/g, 'totally possible');

      case 'elegant':
        // Professional, aspirational tone
        return text
          .replace(/you/g, 'you, as a modern woman,')
          .replace(/technology/g, 'sophisticated technology')
          .replace(/support/g, 'intelligent support')
          .replace(/confidence/g, 'unshakeable confidence');

      case 'classic':
        // Mature, respectful wisdom
        return text
          .replace(/challenges/g, 'life\'s natural changes')
          .replace(/technology/g, 'thoughtfully designed technology')
          .replace(/you/g, 'you, with all your experience and wisdom,')
          .replace(/potential/g, 'continued potential');

      case 'comfort':
        // Gentle, caring, slow-paced
        return text
          .replace(/\./g, '... ')
          .replace(/technology/g, 'gentle, helpful technology')
          .replace(/support/g, 'caring support')
          .replace(/you/g, 'you, dear,')
          .replace(/perfect/g, 'wonderfully comfortable');

      default:
        return text;
    }
  }

  /**
   * Play generated audio with perfect timing
   */
  async playEmpoweringAudio(audioBuffer: AudioBuffer): Promise<void> {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioContext.createBufferSource();
      const gainNode = audioContext.createGain();

      source.buffer = audioBuffer;
      source.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Gentle fade-in for comfort
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.8, audioContext.currentTime + 0.1);

      source.start(0);

      return new Promise((resolve) => {
        source.onended = () => resolve();
      });

    } catch (error) {
      console.error('❌ Audio playback failed:', error);
      throw error;
    }
  }

  /**
   * Get available premium voices for testing
   */
  async getAvailableVoices(): Promise<VoiceProfile[]> {
    if (!this.API_KEY) {
      return [];
    }

    try {
      const response = await fetch(`${this.API_BASE}/voices`, {
        headers: {
          'xi-api-key': this.API_KEY
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch voices: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('🎙️ Available premium voices:', data.voices.length);
      
      return this.VOICE_PROFILES;

    } catch (error) {
      console.error('❌ Voice fetch failed:', error);
      return this.VOICE_PROFILES;
    }
  }

  /**
   * Test voice quality for specific age group
   */
  async testVoiceQuality(ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): Promise<boolean> {
    const testText = this.getTestMessage(ageGroup);
    
    try {
      const audioBuffer = await this.generateEmpoweringSpeech(testText, ageGroup);
      if (audioBuffer) {
        await this.playEmpoweringAudio(audioBuffer);
        return true;
      }
      return false;
    } catch (error) {
      console.error(`❌ Voice test failed for ${ageGroup}:`, error);
      return false;
    }
  }

  /**
   * Get test message for each age group
   */
  private getTestMessage(ageGroup: 'vibrant' | 'elegant' | 'classic' | 'comfort'): string {
    switch (ageGroup) {
      case 'vibrant':
        return "Hey girl! EmpowerLift is about to change your entire game. You're going to feel absolutely unstoppable!";
      case 'elegant':
        return "Welcome to EmpowerLift - where innovation meets elegance. You deserve technology that understands your sophisticated lifestyle.";
      case 'classic':
        return "EmpowerLift offers refined support with thoughtful design. You've earned comfort that honors your journey and enhances your confidence.";
      case 'comfort':
        return "Dear, EmpowerLift provides gentle, caring support designed with your comfort in mind. You deserve to feel wonderful every day.";
      default:
        return "Welcome to EmpowerLift - your personalized empowerment technology.";
    }
  }
}

export const premiumVoiceService = new PremiumVoiceService();
export type { VoiceProfile, VoiceSettings };