import Anthropic from '@anthropic-ai/sdk';

class FeatureAnalysisService {
  private anthropic: Anthropic;

  constructor() {
    this.anthropic = new Anthropic({
      apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY || '',
    });
  }

  async analyzeFeaturePriority(features: string[], context: string): Promise<{
    analysis: string;
    recommendations: {
      implement: string[];
      document: string[];
      reasoning: string;
    }
  }> {
    if (!import.meta.env.VITE_ANTHROPIC_API_KEY) {
      throw new Error('Anthropic API key not available');
    }

    try {
      const prompt = `
You are a senior product manager for EmpowerLift, a revolutionary smart bra companion app that addresses real women's bra problems with AI-powered solutions.

Context: ${context}

Incomplete Features Found:
${features.map((f, i) => `${i + 1}. ${f}`).join('\n')}

Please analyze whether these features should be:
1. IMPLEMENTED NOW (critical for current user experience)
2. DOCUMENTED FOR FUTURE (valuable but not immediate priority)

Consider:
- User experience flow and home page cohesion
- Safety feature completeness vs overwhelming users
- Technical complexity vs immediate value
- Integration with existing EmpowerLift ecosystem

Provide specific recommendations with clear reasoning.
`;

      const message = await this.anthropic.messages.create({
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }],
        model: 'claude-3-7-sonnet-20250219', // the newest Anthropic model is "claude-3-7-sonnet-20250219" which was released February 24, 2025
      });

      const response = message.content[0];
      if (response.type !== 'text') {
        throw new Error('Unexpected response type from Anthropic');
      }

      // Parse the AI response to extract structured recommendations
      const analysisText = response.text;
      
      // Simple parsing - in production you'd want more robust parsing
      const implementMatch = analysisText.match(/IMPLEMENT NOW:?\s*(.*?)(?=DOCUMENT|$)/i);
      const documentMatch = analysisText.match(/DOCUMENT FOR FUTURE:?\s*(.*?)(?=IMPLEMENT|$)/i);
      
      return {
        analysis: analysisText,
        recommendations: {
          implement: implementMatch ? [implementMatch[1].trim()] : [],
          document: documentMatch ? [documentMatch[1].trim()] : [],
          reasoning: 'AI analysis based on user experience priorities and feature completeness'
        }
      };

    } catch (error) {
      console.error('Feature analysis failed:', error);
      throw error;
    }
  }
}

export const featureAnalysisService = new FeatureAnalysisService();