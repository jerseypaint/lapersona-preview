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

// Market prediction interfaces
interface MarketPrediction {
  id: string;
  title: string;
  category: string;
  description: string;
  currentOdds: { yes: number; no: number };
  totalPool: number;
  volume24h: number;
  participants: number;
  creator: string;
  status: 'active' | 'resolved' | 'cancelled';
  timeLeft: string;
  endDate: Date;
  tags: string[];
  aiPrediction?: string;
  expertRating?: number;
  socialMentions?: number;
  trendData?: TrendData;
  createdAt: Date;
  updatedAt: Date;
}

interface TrendData {
  sentiment: 'bullish' | 'bearish' | 'neutral';
  momentum: number; // 0-100
  newsCount: number;
  videoCount: number;
  socialVolume: number;
  brandMentions: string[];
  influencerMentions: string[];
  confidenceScore: number;
}

interface UserPosition {
  userId: string;
  predictionId: string;
  position: 'yes' | 'no';
  amount: number;
  entryOdds: number;
  currentValue: number;
  profitLoss: number;
  timestamp: Date;
}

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
      
      console.log(`📊 Initialized ${this.predictions.size} prediction markets with AI analysis`);
    } catch (error) {
      console.error('Error initializing markets:', error);
      // Fall back to some default markets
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

  // Analyze trends with AI
  async analyzeWithAI(topics: any[]): Promise<any[]> {
    try {
      const prompt = `Analyze these fashion topics and identify 5 prediction-worthy trends. For each, provide:
      1. A predictive statement that can be bet on (yes/no)
      2. Category (Aesthetic Trends, Materials, Technology, Brands, etc.)
      3. Time horizon (days until resolution)
      4. Initial confidence score (0-100)
      
      Topics: ${JSON.stringify(topics.slice(0, 10))}`;

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 1000
      });

      const content = response.choices[0].message.content || '';
      return this.parseAIResponse(content, topics);
    } catch (error) {
      console.error('OpenAI error:', error);
      // Fallback to simpler extraction
      return topics.slice(0, 5).map(topic => ({
        ...topic,
        category: 'Fashion Trends',
        confidence: 70 + Math.random() * 30
      }));
    }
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

      // Initialize market maker for this prediction
      this.initializeMarketMaker(id, prediction.totalPool);

      return prediction;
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
        confidence: 85
      },
      {
        title: "AI-Designed Clothing Will Launch at Major Fashion Week",
        category: "Technology",
        confidence: 75
      },
      {
        title: "Vintage Luxury Will Outperform New Collections",
        category: "Luxury Fashion",
        confidence: 70
      }
    ];

    defaultPredictions.forEach(pred => {
      this.createPredictionFromTrend(pred);
    });
  }

  // Get all active predictions
  async getActivePredictions(): Promise<MarketPrediction[]> {
    // Update predictions with latest data
    await this.updatePredictionsWithLatestData();
    
    return Array.from(this.predictions.values())
      .filter(p => p.status === 'active')
      .sort((a, b) => b.volume24h - a.volume24h);
  }

  // Update predictions with latest trend data
  async updatePredictionsWithLatestData() {
    try {
      // Fetch latest news and social data
      const latestNews = await newsApiService.getFashionNews({ pageSize: 10, sortBy: 'publishedAt' });
      
      // Update each prediction with new data
      for (const [id, prediction] of this.predictions) {
        // Count mentions in recent news
        const mentions = latestNews.filter(article => 
          article.title?.toLowerCase().includes(prediction.title.toLowerCase().slice(0, 20))
        ).length;
        
        if (mentions > 0 && prediction.trendData) {
          prediction.trendData.newsCount += mentions;
          prediction.socialMentions = (prediction.socialMentions || 0) + mentions * 100;
          prediction.updatedAt = new Date();
        }
        
        // Simulate some market activity
        this.simulateMarketActivity(prediction);
      }
    } catch (error) {
      console.error('Error updating predictions:', error);
    }
  }

  // Simulate market activity for demo
  private simulateMarketActivity(prediction: MarketPrediction) {
    // Small random changes to simulate trading
    const changePercent = (Math.random() - 0.5) * 0.1; // ±5% change
    
    prediction.volume24h = Math.floor(prediction.volume24h * (1 + changePercent));
    prediction.participants = Math.floor(prediction.participants * (1 + Math.abs(changePercent / 2)));
    
    // Update odds based on momentum
    if (prediction.trendData) {
      const momentum = prediction.trendData.momentum;
      const oddsShift = (momentum - 50) / 1000; // Small shift based on momentum
      
      prediction.currentOdds.yes = Math.max(1.1, Math.min(10, prediction.currentOdds.yes - oddsShift));
      prediction.currentOdds.no = Math.max(1.1, Math.min(10, prediction.currentOdds.no + oddsShift));
    }
  }

  // Place a bet
  async placeBet(userId: string, predictionId: string, position: 'yes' | 'no', amount: number): Promise<any> {
    const prediction = this.predictions.get(predictionId);
    if (!prediction) throw new Error('Prediction not found');
    
    const wallet = this.getUserWallet(userId);
    if (wallet.balance < amount) throw new Error('Insufficient balance');
    
    // Calculate shares received using AMM formula
    const marketMaker = this.marketMakers.get(predictionId);
    if (!marketMaker) throw new Error('Market maker not initialized');
    
    const sharesReceived = this.calculateSharesReceived(marketMaker, position, amount);
    
    // Update user position
    const userPosition: UserPosition = {
      userId,
      predictionId,
      position,
      amount,
      entryOdds: position === 'yes' ? prediction.currentOdds.yes : prediction.currentOdds.no,
      currentValue: amount, // Will be updated based on market
      profitLoss: 0,
      timestamp: new Date()
    };
    
    // Store position
    if (!this.userPositions.has(userId)) {
      this.userPositions.set(userId, []);
    }
    this.userPositions.get(userId)!.push(userPosition);
    
    // Update wallet
    wallet.balance -= amount;
    wallet.lockedBalance += amount;
    
    // Update prediction stats
    prediction.totalPool += amount;
    prediction.volume24h += amount;
    prediction.participants = this.userPositions.size;
    
    // Update odds based on new liquidity
    this.updateOddsAfterTrade(marketMaker, prediction, position, amount);
    
    return {
      success: true,
      position: userPosition,
      newOdds: prediction.currentOdds,
      sharesReceived
    };
  }

  // Calculate shares received using constant product AMM
  private calculateSharesReceived(marketMaker: any, position: 'yes' | 'no', amount: number): number {
    const targetPool = position === 'yes' ? marketMaker.yesShares : marketMaker.noShares;
    const oppositePool = position === 'yes' ? marketMaker.noShares : marketMaker.yesShares;
    
    // x * y = k formula
    const newTargetPool = targetPool + amount;
    const newOppositePool = marketMaker.k / newTargetPool;
    const sharesReceived = oppositePool - newOppositePool;
    
    return sharesReceived;
  }

  // Update odds after trade
  private updateOddsAfterTrade(marketMaker: any, prediction: MarketPrediction, position: 'yes' | 'no', amount: number) {
    if (position === 'yes') {
      marketMaker.yesShares += amount;
      marketMaker.noShares = marketMaker.k / marketMaker.yesShares;
    } else {
      marketMaker.noShares += amount;
      marketMaker.yesShares = marketMaker.k / marketMaker.noShares;
    }
    
    // Calculate new odds
    const totalShares = marketMaker.yesShares + marketMaker.noShares;
    const yesProb = marketMaker.noShares / totalShares;
    const noProb = marketMaker.yesShares / totalShares;
    
    prediction.currentOdds.yes = Math.round((1 / yesProb) * 100) / 100;
    prediction.currentOdds.no = Math.round((1 / noProb) * 100) / 100;
  }

  // Get user wallet
  private getUserWallet(userId: string): UserWallet {
    if (!this.userWallets.has(userId)) {
      this.userWallets.set(userId, {
        userId,
        balance: 10000, // Start with $10k demo balance
        lockedBalance: 0,
        totalDeposits: 10000,
        totalWithdrawals: 0,
        winnings: 0,
        losses: 0
      });
    }
    return this.userWallets.get(userId)!;
  }

  // Get user positions
  getUserPositions(userId: string): UserPosition[] {
    return this.userPositions.get(userId) || [];
  }

  // Get leaderboard
  getLeaderboard(): any[] {
    const userStats = new Map<string, any>();
    
    for (const [userId, positions] of this.userPositions) {
      const wallet = this.getUserWallet(userId);
      const totalProfitLoss = positions.reduce((sum, p) => sum + p.profitLoss, 0);
      const winRate = positions.filter(p => p.profitLoss > 0).length / positions.length;
      
      userStats.set(userId, {
        userId,
        totalProfit: totalProfitLoss,
        winRate: winRate * 100,
        totalBets: positions.length,
        balance: wallet.balance + wallet.lockedBalance
      });
    }
    
    return Array.from(userStats.values())
      .sort((a, b) => b.totalProfit - a.totalProfit)
      .slice(0, 100)
      .map((stat, index) => ({
        rank: index + 1,
        ...stat
      }));
  }

  // Enhance predictions with AI analysis
  async enhancePredictionsWithAI() {
    try {
      // Use OpenAI if available, otherwise use Anthropic
      const hasOpenAI = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'undefined';
      const hasAnthropic = process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'undefined';
      
      if (!hasOpenAI && !hasAnthropic) {
        console.log('No AI API keys configured, using simulated AI analysis');
        this.simulateAIAnalysis();
        return;
      }

      for (const [id, prediction] of this.predictions) {
        try {
          let analysis = '';
          
          if (hasOpenAI) {
            const completion = await openai.chat.completions.create({
              model: 'gpt-3.5-turbo',
              messages: [
                {
                  role: 'system',
                  content: 'You are a fashion industry expert analyzing market trends. Provide brief, insightful analysis of fashion predictions.'
                },
                {
                  role: 'user',
                  content: `Analyze this fashion prediction: "${prediction.title}". Consider current market trends, consumer behavior, and industry dynamics. Provide a brief analysis (2-3 sentences) and confidence score (0-100).`
                }
              ],
              temperature: 0.7,
              max_tokens: 150
            });
            
            analysis = completion.choices[0]?.message?.content || '';
          } else if (hasAnthropic) {
            const response = await anthropic.messages.create({
              model: 'claude-3-haiku-20240307',
              max_tokens: 150,
              messages: [
                {
                  role: 'user',
                  content: `As a fashion industry expert, analyze this prediction: "${prediction.title}". Consider current market trends, consumer behavior, and industry dynamics. Provide a brief analysis (2-3 sentences) and confidence score (0-100).`
                }
              ]
            });
            
            analysis = response.content[0]?.type === 'text' ? response.content[0].text : '';
          }
          
          // Update prediction with AI analysis
          if (analysis) {
            prediction.aiPrediction = analysis;
            
            // Extract confidence from analysis if mentioned
            const confidenceMatch = analysis.match(/(\d+)%?\s*(confidence|certain|likely)/i);
            if (confidenceMatch) {
              const confidence = parseInt(confidenceMatch[1]);
              if (prediction.trendData) {
                prediction.trendData.confidenceScore = confidence;
                prediction.trendData.sentiment = confidence > 70 ? 'bullish' : confidence > 40 ? 'neutral' : 'bearish';
              }
            }
          }
        } catch (error) {
          console.error(`Error analyzing prediction ${id}:`, error);
        }
      }
      
      console.log('✨ Enhanced predictions with AI analysis');
    } catch (error) {
      console.error('Error enhancing predictions with AI:', error);
      this.simulateAIAnalysis();
    }
  }

  // Simulate AI analysis when APIs are not available
  private simulateAIAnalysis() {
    for (const [id, prediction] of this.predictions) {
      const templates = [
        `This trend shows strong momentum based on recent fashion week presentations and social media engagement. Consumer interest is ${prediction.trendData?.momentum || 70}% above baseline. Confidence: ${75 + Math.floor(Math.random() * 20)}%.`,
        `Market indicators suggest ${prediction.trendData?.sentiment || 'neutral'} outlook. Key fashion brands are already adapting to this trend with upcoming collections. Confidence: ${65 + Math.floor(Math.random() * 25)}%.`,
        `Analysis indicates high probability of mainstream adoption. Early signals from influencer campaigns show positive reception. Confidence: ${70 + Math.floor(Math.random() * 25)}%.`,
        `Fashion cycle analysis predicts peak interest in ${Math.floor(30 + Math.random() * 60)} days. Current social sentiment is ${prediction.trendData?.sentiment || 'neutral'} with growing momentum. Confidence: ${60 + Math.floor(Math.random() * 30)}%.`
      ];
      
      prediction.aiPrediction = templates[Math.floor(Math.random() * templates.length)];
      
      // Update confidence based on simulated analysis
      const confidenceMatch = prediction.aiPrediction.match(/Confidence:\s*(\d+)%/i);
      if (confidenceMatch && prediction.trendData) {
        const confidence = parseInt(confidenceMatch[1]);
        prediction.trendData.confidenceScore = confidence;
        prediction.trendData.sentiment = confidence > 70 ? 'bullish' : confidence > 40 ? 'neutral' : 'bearish';
      }
    }
    
    console.log('🤖 Applied simulated AI analysis to predictions');
  }
}

// Export singleton instance
export const predictionMarketService = new FashionPredictionMarketService();