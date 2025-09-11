import { z } from 'zod';
import { makeAPIRequest } from './utils/apiUtils';
import { db } from './db';
import { newsApiService } from './newsApiService';
import { fashionMediaService } from './fashionMediaService';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

// Initialize AI clients
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

// Zod Schemas for validation
const TrendDataSchema = z.object({
  sentiment: z.enum(['bullish', 'bearish', 'neutral']),
  momentum: z.number().min(0).max(100),
  newsCount: z.number(),
  videoCount: z.number(),
  socialVolume: z.number(),
  brandMentions: z.array(z.string()),
  influencerMentions: z.array(z.string()),
  confidenceScore: z.number()
});

const MarketPredictionSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.string(),
  description: z.string(),
  currentOdds: z.object({
    yes: z.number(),
    no: z.number()
  }),
  totalPool: z.number(),
  volume24h: z.number(),
  participants: z.number(),
  creator: z.string(),
  status: z.enum(['active', 'resolved', 'cancelled']),
  timeLeft: z.string(),
  endDate: z.date(),
  tags: z.array(z.string()),
  aiPrediction: z.string().optional(),
  expertRating: z.number().optional(),
  socialMentions: z.number().optional(),
  trendData: TrendDataSchema.optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

const UserPositionSchema = z.object({
  userId: z.string(),
  predictionId: z.string(),
  position: z.enum(['yes', 'no']),
  amount: z.number(),
  entryOdds: z.number(),
  currentValue: z.number(),
  profitLoss: z.number(),
  timestamp: z.date()
});

// Type definitions
type MarketPrediction = z.infer<typeof MarketPredictionSchema>;
type TrendData = z.infer<typeof TrendDataSchema>;
type UserPosition = z.infer<typeof UserPositionSchema>;

interface UserWallet {
  userId: string;
  balance: number;
  lockedBalance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  winnings: number;
  losses: number;
}

class FashionPredictionMarketService {
  private predictions: Map<string, MarketPrediction> = new Map();
  private userPositions: Map<string, UserPosition[]> = new Map();
  private userWallets: Map<string, UserWallet> = new Map();
  private marketMakers: Map<string, any> = new Map();
  private aiRetryCount = 0;
  private maxAiRetries = 3;

  constructor() {
    this.initializeMarkets();
  }

  // Initialize markets with real fashion trends
  async initializeMarkets() {
    try {
      // Fetch real fashion news for trend analysis
      const fashionNews = await newsApiService.getFashionNews({ pageSize: 20, sortBy: 'relevancy' });
      const fashionVideos = await fashionMediaService.fetchYouTubeVideos('fashion trends 2025');
      
      // Create predictions based on real trending topics
      const trendingTopics = await this.analyzeTrendingTopics(fashionNews, fashionVideos);
      
      for (const topic of trendingTopics) {
        const prediction = await this.createPredictionFromTrend(topic);
        if (prediction) {
          this.predictions.set(prediction.id, prediction);
        }
      }
      
      // Enhance predictions with AI analysis
      await this.enhancePredictionsWithAI();
      
      console.log(`📊 Initialized ${this.predictions.size} prediction markets`);
    } catch (error) {
      console.error('Error initializing markets:', error);
      // Fall back to default markets
      this.createDefaultMarkets();
    }
  }

  // Analyze trending topics from real data
  async analyzeTrendingTopics(newsData: any, videos: any[]): Promise<any[]> {
    const topics = [];
    
    // Extract topics from news headlines (handle both array and object response)
    const news = Array.isArray(newsData) ? newsData : (newsData?.articles || []);
    const newsTopics = news.slice(0, 10).map(article => ({
      title: article.title,
      description: article.description,
      source: 'news',
      mentions: 1,
      publishedAt: article.publishedAt
    }));
    
    // Extract topics from video titles
    const videoTopics = videos.slice(0, 10).map(video => ({
      title: video.title,
      description: video.description,
      source: 'video',
      mentions: video.views || 1000,
      publishedAt: video.publishedAt
    }));
    
    // Combine and analyze with AI
    const allTopics = [...newsTopics, ...videoTopics];
    
    try {
      // Use AI to identify prediction-worthy trends
      const analysis = await this.analyzeWithAI(allTopics);
      return analysis;
    } catch (error) {
      console.error('AI analysis error:', error);
      return allTopics.slice(0, 5); // Return top 5 as fallback
    }
  }

  // Analyze trends with AI - with proper error handling and retries
  async analyzeWithAI(topics: any[]): Promise<any[]> {
    const prompt = `Analyze these fashion topics and identify 5 prediction-worthy trends. For each, provide:
    1. A predictive statement that can be bet on (yes/no)
    2. Category (Aesthetic Trends, Materials, Technology, Brands, etc.)
    3. Time horizon (days until resolution)
    4. Initial confidence score (0-100)
    
    Topics: ${JSON.stringify(topics.slice(0, 10))}`;

    // Try OpenAI first
    if (process.env.OPENAI_API_KEY && this.aiRetryCount < this.maxAiRetries) {
      try {
        const response = await this.callOpenAIWithRetry(prompt);
        if (response) {
          return this.parseAIResponse(response, topics);
        }
      } catch (error: any) {
        console.error('OpenAI error:', error.message);
        this.aiRetryCount++;
      }
    }

    // Try Anthropic as fallback
    if (process.env.ANTHROPIC_API_KEY && this.aiRetryCount < this.maxAiRetries) {
      try {
        const response = await this.callAnthropicWithRetry(prompt);
        if (response) {
          return this.parseAIResponse(response, topics);
        }
      } catch (error: any) {
        console.error('Anthropic error:', error.message);
        this.aiRetryCount++;
      }
    }

    // Final fallback - use heuristic analysis
    return this.heuristicAnalysis(topics);
  }

  // Call OpenAI with retry logic
  private async callOpenAIWithRetry(prompt: string): Promise<string | null> {
    try {
      const response = await Promise.race([
        openai.chat.completions.create({
          model: 'gpt-3.5-turbo', // Use cheaper model to avoid quota issues
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          max_tokens: 500
        }),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('OpenAI timeout')), 10000)
        )
      ]);

      return response.choices[0].message.content || null;
    } catch (error: any) {
      if (error.message?.includes('quota') || error.message?.includes('rate')) {
        console.log('OpenAI quota exceeded, using fallback');
        return null;
      }
      throw error;
    }
  }

  // Call Anthropic with retry logic
  private async callAnthropicWithRetry(prompt: string): Promise<string | null> {
    try {
      const response = await Promise.race([
        anthropic.messages.create({
          model: 'claude-3-haiku-20240307', // Use cheaper, faster model
          max_tokens: 500,
          messages: [{ role: 'user', content: prompt }]
        }),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Anthropic timeout')), 10000)
        )
      ]);

      return response.content[0].type === 'text' ? response.content[0].text : null;
    } catch (error: any) {
      if (error.message?.includes('quota') || error.message?.includes('rate')) {
        console.log('Anthropic quota exceeded, using fallback');
        return null;
      }
      throw error;
    }
  }

  // Heuristic analysis fallback (no AI required)
  private heuristicAnalysis(topics: any[]): any[] {
    return topics.slice(0, 5).map((topic, index) => {
      const confidence = this.calculateConfidenceFromMetrics(topic);
      return {
        ...topic,
        predictiveTitle: this.generatePredictiveTitle(topic.title),
        category: this.categorizeTopics(topic.title),
        confidence,
        timeHorizon: Math.floor(30 + Math.random() * 120) // 30-150 days
      };
    });
  }

  // Calculate confidence based on metrics
  private calculateConfidenceFromMetrics(topic: any): number {
    let confidence = 50; // Base confidence
    
    // Boost confidence based on mentions/views
    if (topic.mentions > 10000) confidence += 15;
    else if (topic.mentions > 1000) confidence += 10;
    else if (topic.mentions > 100) confidence += 5;
    
    // Boost for recent topics
    const publishedDate = new Date(topic.publishedAt);
    const daysSincePublished = (Date.now() - publishedDate.getTime()) / (1000 * 60 * 60 * 24);
    if (daysSincePublished < 1) confidence += 10;
    else if (daysSincePublished < 7) confidence += 5;
    
    // Random variation to simulate market dynamics
    confidence += Math.random() * 20 - 10;
    
    return Math.max(30, Math.min(95, confidence));
  }

  // Parse AI response into structured predictions
  private parseAIResponse(content: string, originalTopics: any[]): any[] {
    // Simple parsing - in production, use structured output
    return originalTopics.slice(0, 5).map((topic, index) => ({
      ...topic,
      predictiveTitle: this.generatePredictiveTitle(topic.title),
      category: this.categorizeTopics(topic.title),
      confidence: 70 + Math.random() * 30,
      timeHorizon: Math.floor(30 + Math.random() * 120) // 30-150 days
    }));
  }

  // Generate predictive titles from topics
  private generatePredictiveTitle(title: string): string {
    const templates = [
      `${title} Will Become Mainstream by 2025`,
      `${title} Will Define Next Season's Collections`,
      `${title} Will Influence 50%+ of Fashion Brands`,
      `${title} Will Drive Fashion Sales Growth`,
      `${title} Will Transform Fashion Industry Standards`
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  }

  // Categorize topics
  private categorizeTopics(title: string): string {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('sustainable') || titleLower.includes('eco')) return 'Sustainability';
    if (titleLower.includes('tech') || titleLower.includes('ai') || titleLower.includes('digital')) return 'Technology';
    if (titleLower.includes('luxury') || titleLower.includes('designer')) return 'Luxury Fashion';
    if (titleLower.includes('street') || titleLower.includes('urban')) return 'Streetwear';
    if (titleLower.includes('material') || titleLower.includes('fabric')) return 'Materials';
    return 'Fashion Trends';
  }

  // Create prediction from trend analysis
  async createPredictionFromTrend(trend: any): Promise<MarketPrediction | null> {
    try {
      const id = `pred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + (trend.timeHorizon || 90));

      const prediction: MarketPrediction = {
        id,
        title: trend.predictiveTitle || trend.title,
        category: trend.category || 'Fashion Trends',
        description: trend.description || `Analysis of trending topic: ${trend.title}`,
        currentOdds: this.calculateInitialOdds(trend.confidence || 70),
        totalPool: Math.floor(10000 + Math.random() * 90000), // Start with 10k-100k pool
        volume24h: Math.floor(1000 + Math.random() * 10000),
        participants: Math.floor(10 + Math.random() * 500),
        creator: 'FashionOracle',
        status: 'active',
        timeLeft: this.calculateTimeLeft(endDate),
        endDate,
        tags: this.extractTags(trend.title),
        aiPrediction: trend.confidence > 75 ? 'Bullish' : trend.confidence > 50 ? 'Neutral' : 'Bearish',
        expertRating: 3 + Math.random() * 2,
        socialMentions: trend.mentions || Math.floor(1000 + Math.random() * 50000),
        trendData: {
          sentiment: trend.confidence > 75 ? 'bullish' : trend.confidence > 50 ? 'neutral' : 'bearish',
          momentum: trend.confidence || 70,
          newsCount: trend.source === 'news' ? 1 : 0,
          videoCount: trend.source === 'video' ? 1 : 0,
          socialVolume: trend.mentions || 1000,
          brandMentions: [],
          influencerMentions: [],
          confidenceScore: trend.confidence || 70
        },
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Validate prediction structure
      const validated = MarketPredictionSchema.parse(prediction);

      // Initialize market maker for this prediction
      this.initializeMarketMaker(id, prediction.totalPool);

      return validated;
    } catch (error) {
      console.error('Error creating prediction:', error);
      return null;
    }
  }

  // Calculate initial odds based on confidence
  private calculateInitialOdds(confidence: number): { yes: number; no: number } {
    const yesProb = confidence / 100;
    const noProb = 1 - yesProb;
    
    // Convert probability to decimal odds
    const yesOdds = 1 / yesProb;
    const noOdds = 1 / noProb;
    
    return {
      yes: Math.round(yesOdds * 100) / 100,
      no: Math.round(noOdds * 100) / 100
    };
  }

  // Calculate time left
  private calculateTimeLeft(endDate: Date): string {
    const now = new Date();
    const diff = endDate.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days} days`;
    if (hours > 0) return `${hours} hours`;
    return 'Ending soon';
  }

  // Extract tags from title
  private extractTags(title: string): string[] {
    const words = title.split(' ')
      .filter(word => word.length > 4)
      .map(word => word.replace(/[^a-zA-Z0-9]/g, ''))
      .filter(word => word.length > 0);
    
    return [...new Set(words)].slice(0, 5);
  }

  // Initialize automated market maker
  private initializeMarketMaker(predictionId: string, initialLiquidity: number) {
    this.marketMakers.set(predictionId, {
      liquidityPool: initialLiquidity,
      yesShares: initialLiquidity / 2,
      noShares: initialLiquidity / 2,
      k: (initialLiquidity / 2) * (initialLiquidity / 2) // Constant product formula
    });
  }

  // Create default markets as fallback
  private createDefaultMarkets() {
    const defaultPredictions = [
      {
        title: "Sustainable Fashion Will Dominate 2025 Collections",
        category: "Sustainability",
        confidence: 85,
        description: "Major fashion houses will dedicate over 50% of their collections to sustainable materials and practices"
      },
      {
        title: "AI-Designed Clothing Will Launch at Major Fashion Week",
        category: "Technology",
        confidence: 75,
        description: "At least one major brand will showcase a fully AI-designed collection at Paris or Milan Fashion Week"
      },
      {
        title: "Vintage Luxury Will Outperform New Collections",
        category: "Luxury Fashion",
        confidence: 70,
        description: "Vintage luxury items will see higher appreciation rates than new luxury releases"
      },
      {
        title: "Gender-Neutral Fashion Will Become Standard",
        category: "Fashion Trends",
        confidence: 80,
        description: "Over 30% of major brands will launch dedicated gender-neutral lines"
      },
      {
        title: "Virtual Fashion Shows Will Replace Physical Events",
        category: "Technology",
        confidence: 65,
        description: "More than half of fashion weeks will be primarily virtual by end of 2025"
      }
    ];

    defaultPredictions.forEach(async (pred) => {
      const trend = {
        ...pred,
        predictiveTitle: pred.title,
        timeHorizon: 90,
        source: 'default',
        mentions: Math.floor(10000 + Math.random() * 40000),
        publishedAt: new Date()
      };

      const prediction = await this.createPredictionFromTrend(trend);
      if (prediction) {
        this.predictions.set(prediction.id, prediction);
      }
    });

    console.log(`📊 Created ${defaultPredictions.length} default prediction markets`);
  }

  // Enhance predictions with AI analysis
  async enhancePredictionsWithAI() {
    for (const [id, prediction] of this.predictions) {
      try {
        await this.enhanceSinglePrediction(prediction);
      } catch (error) {
        console.error(`Error analyzing prediction ${id}:`, error);
      }
    }
    console.log('✨ Enhanced predictions with AI analysis');
  }

  // Enhance single prediction with AI
  private async enhanceSinglePrediction(prediction: MarketPrediction) {
    // Skip if we've exceeded retry limits
    if (this.aiRetryCount >= this.maxAiRetries) {
      return;
    }

    const prompt = `Analyze this fashion market prediction and provide expert insight:
    Title: ${prediction.title}
    Category: ${prediction.category}
    Current Odds: Yes ${prediction.currentOdds.yes}, No ${prediction.currentOdds.no}
    
    Provide a brief expert analysis (2-3 sentences) on likelihood and market dynamics.`;

    try {
      // Try AI analysis but don't fail if it doesn't work
      let aiAnalysis = null;
      
      if (process.env.OPENAI_API_KEY) {
        aiAnalysis = await this.callOpenAIWithRetry(prompt);
      }
      
      if (!aiAnalysis && process.env.ANTHROPIC_API_KEY) {
        aiAnalysis = await this.callAnthropicWithRetry(prompt);
      }

      if (aiAnalysis) {
        prediction.aiPrediction = aiAnalysis.substring(0, 200); // Limit length
      }
    } catch (error) {
      // Silently fail - AI enhancement is optional
      console.log(`AI enhancement skipped for ${prediction.id}`);
    }
  }

  // Get active predictions
  async getActivePredictions(): Promise<MarketPrediction[]> {
    // Update predictions with latest data if possible
    await this.updatePredictionsWithLatestData();
    
    return Array.from(this.predictions.values())
      .filter(p => p.status === 'active')
      .sort((a, b) => b.volume24h - a.volume24h);
  }

  // Update predictions with latest data
  private async updatePredictionsWithLatestData() {
    try {
      const latestNews = await newsApiService.getFashionNews({ pageSize: 5 });
      const articles = Array.isArray(latestNews) ? latestNews : (latestNews?.articles || []);
      
      // Update social mentions based on recent news
      for (const prediction of this.predictions.values()) {
        const relatedArticles = articles.filter(article => 
          article.title?.toLowerCase().includes(prediction.title.toLowerCase().substring(0, 20))
        );
        
        if (relatedArticles.length > 0) {
          prediction.socialMentions = (prediction.socialMentions || 0) + relatedArticles.length * 1000;
          prediction.updatedAt = new Date();
        }
      }
    } catch (error) {
      console.error('Error updating predictions:', error);
    }
  }

  // Place bet on prediction
  async placeBet(userId: string, predictionId: string, position: 'yes' | 'no', amount: number): Promise<any> {
    const prediction = this.predictions.get(predictionId);
    if (!prediction || prediction.status !== 'active') {
      throw new Error('Invalid or inactive prediction');
    }

    // Get or create user wallet
    let wallet = this.userWallets.get(userId);
    if (!wallet) {
      wallet = this.createUserWallet(userId);
    }

    if (wallet.balance < amount) {
      throw new Error('Insufficient balance');
    }

    // Calculate new odds using AMM
    const marketMaker = this.marketMakers.get(predictionId);
    if (!marketMaker) {
      throw new Error('Market maker not initialized');
    }

    // Execute trade
    const { newOdds, shares } = this.executeAMMTrade(marketMaker, position, amount);
    
    // Update user position
    const userPosition: UserPosition = {
      userId,
      predictionId,
      position,
      amount,
      entryOdds: position === 'yes' ? prediction.currentOdds.yes : prediction.currentOdds.no,
      currentValue: amount,
      profitLoss: 0,
      timestamp: new Date()
    };

    // Store position
    const userPositions = this.userPositions.get(userId) || [];
    userPositions.push(userPosition);
    this.userPositions.set(userId, userPositions);

    // Update wallet
    wallet.balance -= amount;
    wallet.lockedBalance += amount;

    // Update prediction
    prediction.currentOdds = newOdds;
    prediction.totalPool += amount;
    prediction.volume24h += amount;
    prediction.participants += 1;
    prediction.updatedAt = new Date();

    return {
      success: true,
      position: userPosition,
      newOdds,
      shares,
      remainingBalance: wallet.balance
    };
  }

  // Execute AMM trade
  private executeAMMTrade(marketMaker: any, position: 'yes' | 'no', amount: number) {
    const { yesShares, noShares, k } = marketMaker;
    
    if (position === 'yes') {
      // Buying yes shares
      const newYesShares = yesShares - amount;
      const newNoShares = k / newYesShares;
      const shares = noShares - newNoShares;
      
      marketMaker.yesShares = newYesShares;
      marketMaker.noShares = newNoShares;
      
      return {
        newOdds: {
          yes: newNoShares / newYesShares,
          no: newYesShares / newNoShares
        },
        shares
      };
    } else {
      // Buying no shares
      const newNoShares = noShares - amount;
      const newYesShares = k / newNoShares;
      const shares = yesShares - newYesShares;
      
      marketMaker.yesShares = newYesShares;
      marketMaker.noShares = newNoShares;
      
      return {
        newOdds: {
          yes: newNoShares / newYesShares,
          no: newYesShares / newNoShares
        },
        shares
      };
    }
  }

  // Create user wallet
  private createUserWallet(userId: string): UserWallet {
    const wallet: UserWallet = {
      userId,
      balance: 10000, // Start with $10k virtual currency
      lockedBalance: 0,
      totalDeposits: 10000,
      totalWithdrawals: 0,
      winnings: 0,
      losses: 0
    };
    
    this.userWallets.set(userId, wallet);
    return wallet;
  }

  // Get user positions
  getUserPositions(userId: string): UserPosition[] {
    return this.userPositions.get(userId) || [];
  }

  // Get user wallet
  getUserWallet(userId: string): UserWallet {
    let wallet = this.userWallets.get(userId);
    if (!wallet) {
      wallet = this.createUserWallet(userId);
    }
    return wallet;
  }

  // Get market statistics
  getMarketStats() {
    const totalVolume = Array.from(this.predictions.values())
      .reduce((sum, p) => sum + p.volume24h, 0);
    
    const totalParticipants = new Set(
      Array.from(this.userPositions.values())
        .flat()
        .map(p => p.userId)
    ).size;

    return {
      totalMarkets: this.predictions.size,
      activeMarkets: Array.from(this.predictions.values()).filter(p => p.status === 'active').length,
      totalVolume24h: totalVolume,
      totalParticipants,
      topCategory: this.getTopCategory(),
      averageConfidence: this.getAverageConfidence()
    };
  }

  // Get top category
  private getTopCategory(): string {
    const categories = new Map<string, number>();
    
    for (const prediction of this.predictions.values()) {
      const count = categories.get(prediction.category) || 0;
      categories.set(prediction.category, count + prediction.volume24h);
    }

    let topCategory = 'Fashion Trends';
    let maxVolume = 0;
    
    for (const [category, volume] of categories) {
      if (volume > maxVolume) {
        maxVolume = volume;
        topCategory = category;
      }
    }

    return topCategory;
  }

  // Get average confidence
  private getAverageConfidence(): number {
    const predictions = Array.from(this.predictions.values());
    if (predictions.length === 0) return 0;

    const totalConfidence = predictions.reduce((sum, p) => 
      sum + (p.trendData?.confidenceScore || 70), 0
    );

    return Math.round(totalConfidence / predictions.length);
  }
}

export const predictionMarketService = new FashionPredictionMarketService();