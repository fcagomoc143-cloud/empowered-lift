class ProfessionalVoiceService {
  private apiKey: string;
  private baseUrl = 'https://api.elevenlabs.io/v1';
  private isPlaying = false; // Track if any audio is currently playing
  private currentAudioSource: AudioBufferSourceNode | null = null;

  constructor() {
    this.apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY || '';
  }

  /**
   * Stop all audio playback immediately
   */
  private stopAllAudio(): void {
    // Stop browser speech synthesis
    window.speechSynthesis.cancel();
    
    // Stop any current audio buffer playback
    if (this.currentAudioSource) {
      try {
        this.currentAudioSource.stop();
        this.currentAudioSource.disconnect();
      } catch (error) {
        // Audio might already be stopped
      }
      this.currentAudioSource = null;
    }
    
    this.isPlaying = false;
  }

  /**
   * Generate premium voice using ElevenLabs with your pro account
   */
  async generatePremiumVoice(text: string, voiceId: string = 'EXAVITQu4vr4xnSDxMaL'): Promise<AudioBuffer | null> {
    // Stop ALL existing audio first
    this.stopAllAudio();
    
    // Prevent multiple concurrent audio attempts
    if (this.isPlaying) {
      console.log('🎙️ Audio already playing, waiting for completion...');
      return null;
    }
    
    this.isPlaying = true;
    
    if (!this.apiKey) {
      console.warn('ElevenLabs API key not found - voice will be silent');
      this.isPlaying = false;
      return null; // No fallback to prevent dual voice
    }

    try {
      console.log('🎙️ Generating premium ElevenLabs voice...');
      console.log('📡 API Key status:', this.apiKey ? 'Present' : 'Missing');
      console.log('🎯 Using voice ID:', voiceId);
      
      const requestBody = {
        text: text.substring(0, 1000), // Limit text length
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.75,
          similarity_boost: 0.85,
          style: 0.0,
          use_speaker_boost: true
        }
      };

      console.log('📤 Request body:', requestBody);
      
      const response = await fetch(`${this.baseUrl}/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': this.apiKey
        },
        body: JSON.stringify(requestBody)
      });

      console.log('📡 Response status:', response.status);
      console.log('📡 Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ ElevenLabs API error response:', errorText);
        throw new Error(`ElevenLabs API error: ${response.status} - ${errorText}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      console.log('📊 Audio buffer size:', arrayBuffer.byteLength);
      
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      
      console.log('✅ Premium voice generated successfully!');
      console.log('🎵 Audio duration:', audioBuffer.duration, 'seconds');
      return audioBuffer;

    } catch (error) {
      console.error('❌ Premium voice generation failed:', error);
      this.isPlaying = false; // Reset playing state on error
      // No fallback to prevent dual voice - only ElevenLabs or silence
      return null;
    }
  }

  /**
   * High-quality browser fallback voice with professional enhancements
   */
  private generateBrowserVoice(text: string): Promise<AudioBuffer | null> {
    return new Promise((resolve) => {
      try {
        // Enhanced text processing for more natural speech
        const enhancedText = this.enhanceTextForSpeech(text);
        
        // Ensure no other voices are playing - stop everything
        window.speechSynthesis.cancel();
        
        // Wait a moment to ensure cancellation is complete
        setTimeout(() => {
          const utterance = new SpeechSynthesisUtterance(enhancedText);
        
          // Wait for voices to load
          const setVoiceAndSpeak = () => {
          const voices = window.speechSynthesis.getVoices();
          
          // Prioritize premium female voices
          const premiumVoice = voices.find(voice => 
            voice.name.toLowerCase().includes('samantha') ||
            voice.name.toLowerCase().includes('allison') ||
            voice.name.toLowerCase().includes('grace') ||
            voice.name.toLowerCase().includes('zira') ||
            voice.name.toLowerCase().includes('susan') ||
            voice.name.toLowerCase().includes('kate') ||
            voice.name.toLowerCase().includes('serena')
          ) || voices.find(voice => 
            voice.lang.startsWith('en-US') && voice.name.toLowerCase().includes('female')
          ) || voices.find(voice => voice.lang.startsWith('en-US')) ||
             voices.find(voice => voice.lang.startsWith('en'));

          if (premiumVoice) {
            utterance.voice = premiumVoice;
            console.log(`🎙️ Using premium browser voice: ${premiumVoice.name}`);
          }

          // Professional voice settings optimized for empowerment messaging
          utterance.rate = 0.82; // Slightly slower for elegance and clarity
          utterance.pitch = 1.15; // Warmer, more confident tone
          utterance.volume = 0.95; // Clear, strong presence
          
          utterance.onend = () => {
            console.log('✅ Enhanced browser voice completed');
            resolve(null);
          };
          utterance.onerror = (event) => {
            console.warn('⚠️ Browser voice error, but speech likely played:', event);
            resolve(null);
          };

          // Add safety timeout
          setTimeout(() => {
            console.log('✅ Voice timeout reached, continuing...');
            resolve(null);
          }, 8000);

          window.speechSynthesis.speak(utterance);
        };

        // Ensure voices are loaded
        if (window.speechSynthesis.getVoices().length === 0) {
          window.speechSynthesis.onvoiceschanged = setVoiceAndSpeak;
        } else {
          setVoiceAndSpeak();
        }
        
          // Return immediately for browser voices
          resolve(null);
        }, 100); // Small delay to ensure cancellation
        
      } catch (error) {
        console.error('Browser voice fallback failed:', error);
        resolve(null);
      }
    });
  }

  /**
   * Enhance text for more natural speech synthesis
   */
  private enhanceTextForSpeech(text: string): string {
    return text
      // Add natural pauses
      .replace(/\./g, '... ')
      .replace(/,/g, ', ')
      .replace(/!/g, '! ')
      .replace(/\?/g, '? ')
      // Emphasize key empowerment words
      .replace(/EmpowerLift/g, 'Empower Lift')
      .replace(/AI/g, 'A I')
      .replace(/91%/g, 'ninety one percent')
      .replace(/100%/g, 'one hundred percent')
      // Add breathing space for emotional impact
      .replace(/You're not alone/g, 'You are not alone')
      .replace(/forever/g, 'for ever')
      .replace(/confidence/g, 'confidence and strength');
  }

  /**
   * Play audio buffer with proper tracking to prevent overlaps
   */
  async playAudioBuffer(audioBuffer: AudioBuffer): Promise<void> {
    return new Promise((resolve) => {
      try {
        // Stop any existing audio first
        this.stopAllAudio();
        
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        
        // Track the current audio source
        this.currentAudioSource = source;
        this.isPlaying = true;
        
        // Set up completion tracking - WAIT for actual completion
        source.onended = () => {
          console.log('✅ Audio playback completed');
          this.currentAudioSource = null;
          this.isPlaying = false;
          resolve(); // Resolve only when audio actually finishes
        };
        
        // Safety timeout in case onended doesn't fire
        setTimeout(() => {
          if (this.isPlaying) {
            console.log('⚠️ Audio timeout reached, forcing completion');
            this.isPlaying = false;
            this.currentAudioSource = null;
            resolve();
          }
        }, audioBuffer.duration * 1000 + 1000); // Buffer duration + 1 second safety
        
        source.start(0);
        console.log('🎵 Started audio playback, duration:', audioBuffer.duration, 'seconds');
        
      } catch (error) {
        console.error('Audio playback failed:', error);
        this.isPlaying = false;
        this.currentAudioSource = null;
        resolve(); // Resolve even on error to continue sequence
      }
    });
  }

  /**
   * Get available premium voices from ElevenLabs
   */
  async getAvailableVoices(): Promise<any[]> {
    if (!this.apiKey) return [];

    try {
      const response = await fetch(`${this.baseUrl}/voices`, {
        headers: {
          'xi-api-key': this.apiKey
        }
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);
      
      const data = await response.json();
      return data.voices || [];
    } catch (error) {
      console.error('Failed to fetch voices:', error);
      return [];
    }
  }
}

export const professionalVoiceService = new ProfessionalVoiceService();

/**
 * Generate professional voice for revolutionary Girls Up experience
 */
export const generateProfessionalVoice = async (text: string): Promise<void> => {
  try {
    console.log('🎙️ Generating professional voice for:', text.substring(0, 50) + '...');
    
    // Try premium ElevenLabs voice first
    const audioBuffer = await professionalVoiceService.generatePremiumVoice(text);
    
    if (audioBuffer) {
      // Play the premium voice
      await professionalVoiceService.playAudioBuffer(audioBuffer);
      console.log('✅ Professional voice completed successfully');
    } else {
      console.log('🔇 Voice generation skipped or failed');
    }
  } catch (error) {
    console.error('Professional voice error:', error);
    throw error;
  }
};