class APITestingService {
  private elevenlabsApiKey: string;
  private openaiApiKey: string;
  private anthropicApiKey: string;

  constructor() {
    this.elevenlabsApiKey = import.meta.env.VITE_ELEVENLABS_API_KEY || '';
    this.openaiApiKey = import.meta.env.VITE_OPENAI_API_KEY || '';
    this.anthropicApiKey = import.meta.env.VITE_ANTHROPIC_API_KEY || '';
  }

  /**
   * Test ElevenLabs Voice API
   */
  async testElevenLabsAPI(): Promise<{ success: boolean; message: string; details?: any }> {
    if (!this.elevenlabsApiKey) {
      return { success: false, message: 'ElevenLabs API key not found' };
    }

    try {
      console.log('🎙️ Testing ElevenLabs API...');
      
      const response = await fetch('https://api.elevenlabs.io/v1/voices', {
        headers: {
          'xi-api-key': this.elevenlabsApiKey
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        return { 
          success: false, 
          message: `ElevenLabs API error: ${response.status}`,
          details: errorText 
        };
      }

      const data = await response.json();
      
      return {
        success: true,
        message: `ElevenLabs API working! Found ${data.voices?.length || 0} voices`,
        details: {
          voicesCount: data.voices?.length || 0,
          sampleVoices: data.voices?.slice(0, 3).map((v: any) => v.name) || []
        }
      };

    } catch (error) {
      return {
        success: false,
        message: 'ElevenLabs connection failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Test OpenAI API
   */
  async testOpenAIAPI(): Promise<{ success: boolean; message: string; details?: any }> {
    if (!this.openaiApiKey) {
      return { success: false, message: 'OpenAI API key not found' };
    }

    try {
      console.log('🤖 Testing OpenAI API...');
      
      const response = await fetch('https://api.openai.com/v1/models', {
        headers: {
          'Authorization': `Bearer ${this.openaiApiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        return { 
          success: false, 
          message: `OpenAI API error: ${response.status}`,
          details: errorText 
        };
      }

      const data = await response.json();
      
      return {
        success: true,
        message: `OpenAI API working! Found ${data.data?.length || 0} models`,
        details: {
          modelsCount: data.data?.length || 0,
          hasGPT4: data.data?.some((m: any) => m.id.includes('gpt-4')) || false
        }
      };

    } catch (error) {
      return {
        success: false,
        message: 'OpenAI connection failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Test Anthropic API
   */
  async testAnthropicAPI(): Promise<{ success: boolean; message: string; details?: any }> {
    if (!this.anthropicApiKey) {
      return { success: false, message: 'Anthropic API key not found' };
    }

    try {
      console.log('🧠 Testing Anthropic API...');
      
      // Test with a minimal completion request
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.anthropicApiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-7-sonnet-20250219',
          max_tokens: 10,
          messages: [
            {
              role: 'user',
              content: 'Test'
            }
          ]
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        return { 
          success: false, 
          message: `Anthropic API error: ${response.status}`,
          details: errorText 
        };
      }

      const data = await response.json();
      
      return {
        success: true,
        message: 'Anthropic API working! Claude responding successfully',
        details: {
          model: data.model,
          responseLength: data.content?.[0]?.text?.length || 0
        }
      };

    } catch (error) {
      return {
        success: false,
        message: 'Anthropic connection failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Test all APIs at once
   */
  async testAllAPIs(): Promise<{ 
    elevenlabs: { success: boolean; message: string; details?: any };
    openai: { success: boolean; message: string; details?: any };
    anthropic: { success: boolean; message: string; details?: any };
    summary: string;
  }> {
    console.log('🚀 Testing all premium AI services...');
    
    const [elevenlabs, openai, anthropic] = await Promise.all([
      this.testElevenLabsAPI(),
      this.testOpenAIAPI(),
      this.testAnthropicAPI()
    ]);

    const successCount = [elevenlabs.success, openai.success, anthropic.success].filter(Boolean).length;
    
    const summary = successCount === 3 
      ? '🎉 All 3 premium AI services are working perfectly!'
      : successCount === 2 
      ? '⚠️ 2 out of 3 AI services working - check the failed one'
      : successCount === 1 
      ? '⚠️ Only 1 AI service working - need to fix the others'
      : '❌ All AI services failing - check your API keys';

    return {
      elevenlabs,
      openai,
      anthropic,
      summary
    };
  }
}

export const apiTestingService = new APITestingService();