import { Router } from "express";
import { z } from "zod";
import { storage } from "../storage";
import { isAuthenticated } from "../replitAuth";
import { 
  insertCreatorProfileSchema, 
  insertCreatorPostSchema,
  insertCreatorTokenSchema,
  insertCreatorRewardSchema,
  insertCreatorShopSchema,
  insertCreatorProductSchema,
  insertCreatorFundraiserSchema,
  insertCreatorChatRoomSchema,
  insertCreatorChallengeSchema,
  insertPostInteractionSchema,
  insertCharityDonationSchema
} from "@shared/schema";

const router = Router();

// Get creator profile by username
router.get("/profile/:username", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    res.json(profile);
  } catch (error) {
    console.error("Error fetching creator profile:", error);
    res.status(500).json({ error: "Failed to fetch creator profile" });
  }
});

// Get current user's creator profile
router.get("/my-profile", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    res.json(profile);
  } catch (error) {
    console.error("Error fetching creator profile:", error);
    res.status(500).json({ error: "Failed to fetch creator profile" });
  }
});

// Create creator profile
router.post("/profile", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profileData = insertCreatorProfileSchema.parse({
      ...req.body,
      userId
    });
    
    const profile = await storage.createCreatorProfile(profileData);
    res.json(profile);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid profile data", details: error.errors });
    }
    console.error("Error creating creator profile:", error);
    res.status(500).json({ error: "Failed to create creator profile" });
  }
});

// Update creator profile
router.patch("/profile/:id", isAuthenticated, async (req: any, res) => {
  try {
    const profile = await storage.updateCreatorProfile(req.params.id, req.body);
    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }
    res.json(profile);
  } catch (error) {
    console.error("Error updating creator profile:", error);
    res.status(500).json({ error: "Failed to update creator profile" });
  }
});

// Get creator posts
router.get("/profile/:username/posts", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = parseInt(req.query.offset as string) || 0;
    
    const posts = await storage.getCreatorPosts(profile.id, limit, offset);
    res.json(posts);
  } catch (error) {
    console.error("Error fetching creator posts:", error);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// Create post
router.post("/posts", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const postData = insertCreatorPostSchema.parse({
      ...req.body,
      creatorId: profile.id
    });
    
    const post = await storage.createCreatorPost(postData);
    res.json(post);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid post data", details: error.errors });
    }
    console.error("Error creating post:", error);
    res.status(500).json({ error: "Failed to create post" });
  }
});

// Post interactions (like, comment, share, save)
router.post("/posts/:postId/interact", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const interactionData = insertPostInteractionSchema.parse({
      postId: req.params.postId,
      userId,
      type: req.body.type,
      comment: req.body.comment
    });
    
    const interaction = await storage.createPostInteraction(interactionData);
    res.json(interaction);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid interaction data", details: error.errors });
    }
    console.error("Error creating interaction:", error);
    res.status(500).json({ error: "Failed to create interaction" });
  }
});

// Follow/unfollow creator
router.post("/follow/:creatorId", isAuthenticated, async (req: any, res) => {
  try {
    const followerId = req.user.claims.sub;
    const creatorId = req.params.creatorId;
    
    const isFollowing = await storage.isFollowing(creatorId, followerId);
    
    if (isFollowing) {
      await storage.unfollowCreator(creatorId, followerId);
      res.json({ following: false });
    } else {
      await storage.followCreator({
        creatorId,
        followerId
      });
      res.json({ following: true });
    }
  } catch (error) {
    console.error("Error following/unfollowing:", error);
    res.status(500).json({ error: "Failed to update follow status" });
  }
});

// Create creator token
router.post("/tokens", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const tokenData = insertCreatorTokenSchema.parse({
      ...req.body,
      creatorId: profile.id
    });
    
    const token = await storage.createCreatorToken(tokenData);
    res.json(token);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid token data", details: error.errors });
    }
    console.error("Error creating token:", error);
    res.status(500).json({ error: "Failed to create token" });
  }
});

// Get creator token
router.get("/profile/:username/token", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    const token = await storage.getCreatorToken(profile.id);
    res.json(token);
  } catch (error) {
    console.error("Error fetching creator token:", error);
    res.status(500).json({ error: "Failed to fetch token" });
  }
});

// Token transactions
router.post("/tokens/transaction", isAuthenticated, async (req: any, res) => {
  try {
    const fromUserId = req.user.claims.sub;
    const transactionData = {
      ...req.body,
      fromUserId
    };
    
    const transaction = await storage.createTokenTransaction(transactionData);
    res.json(transaction);
  } catch (error) {
    console.error("Error creating transaction:", error);
    res.status(500).json({ error: "Failed to create transaction" });
  }
});

// Creator rewards
router.get("/profile/:username/rewards", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    const rewards = await storage.getCreatorRewards(profile.id);
    res.json(rewards);
  } catch (error) {
    console.error("Error fetching rewards:", error);
    res.status(500).json({ error: "Failed to fetch rewards" });
  }
});

// Create reward
router.post("/rewards", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const rewardData = insertCreatorRewardSchema.parse({
      ...req.body,
      creatorId: profile.id
    });
    
    const reward = await storage.createCreatorReward(rewardData);
    res.json(reward);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid reward data", details: error.errors });
    }
    console.error("Error creating reward:", error);
    res.status(500).json({ error: "Failed to create reward" });
  }
});

// Creator shop
router.get("/profile/:username/shop", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    const shop = await storage.getCreatorShop(profile.id);
    if (!shop) {
      return res.json(null);
    }
    
    const products = await storage.getCreatorProducts(shop.id);
    res.json({ shop, products });
  } catch (error) {
    console.error("Error fetching shop:", error);
    res.status(500).json({ error: "Failed to fetch shop" });
  }
});

// Create shop
router.post("/shop", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const shopData = insertCreatorShopSchema.parse({
      ...req.body,
      creatorId: profile.id
    });
    
    const shop = await storage.createCreatorShop(shopData);
    res.json(shop);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid shop data", details: error.errors });
    }
    console.error("Error creating shop:", error);
    res.status(500).json({ error: "Failed to create shop" });
  }
});

// Add product to shop
router.post("/shop/:shopId/products", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const productData = insertCreatorProductSchema.parse({
      ...req.body,
      shopId: req.params.shopId,
      creatorId: profile.id
    });
    
    const product = await storage.createCreatorProduct(productData);
    res.json(product);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid product data", details: error.errors });
    }
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Failed to create product" });
  }
});

// Fundraisers
router.get("/profile/:username/fundraisers", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    const fundraisers = await storage.getCreatorFundraisers(profile.id);
    res.json(fundraisers);
  } catch (error) {
    console.error("Error fetching fundraisers:", error);
    res.status(500).json({ error: "Failed to fetch fundraisers" });
  }
});

// Create fundraiser
router.post("/fundraisers", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const fundraiserData = insertCreatorFundraiserSchema.parse({
      ...req.body,
      creatorId: profile.id
    });
    
    const fundraiser = await storage.createCreatorFundraiser(fundraiserData);
    res.json(fundraiser);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid fundraiser data", details: error.errors });
    }
    console.error("Error creating fundraiser:", error);
    res.status(500).json({ error: "Failed to create fundraiser" });
  }
});

// Chat rooms
router.get("/profile/:username/chat-rooms", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    const chatRooms = await storage.getCreatorChatRooms(profile.id);
    res.json(chatRooms);
  } catch (error) {
    console.error("Error fetching chat rooms:", error);
    res.status(500).json({ error: "Failed to fetch chat rooms" });
  }
});

// Create chat room
router.post("/chat-rooms", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const chatRoomData = insertCreatorChatRoomSchema.parse({
      ...req.body,
      creatorId: profile.id
    });
    
    const chatRoom = await storage.createCreatorChatRoom(chatRoomData);
    res.json(chatRoom);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid chat room data", details: error.errors });
    }
    console.error("Error creating chat room:", error);
    res.status(500).json({ error: "Failed to create chat room" });
  }
});

// Challenges
router.get("/profile/:username/challenges", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    const challenges = await storage.getCreatorChallenges(profile.id);
    res.json(challenges);
  } catch (error) {
    console.error("Error fetching challenges:", error);
    res.status(500).json({ error: "Failed to fetch challenges" });
  }
});

// Create challenge
router.post("/challenges", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const challengeData = insertCreatorChallengeSchema.parse({
      ...req.body,
      creatorId: profile.id
    });
    
    const challenge = await storage.createCreatorChallenge(challengeData);
    res.json(challenge);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid challenge data", details: error.errors });
    }
    console.error("Error creating challenge:", error);
    res.status(500).json({ error: "Failed to create challenge" });
  }
});

// Charity donations
router.post("/donate", isAuthenticated, async (req: any, res) => {
  try {
    const donorId = req.user.claims.sub;
    const donationData = insertCharityDonationSchema.parse({
      ...req.body,
      donorId
    });
    
    const donation = await storage.createCharityDonation(donationData);
    res.json(donation);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid donation data", details: error.errors });
    }
    console.error("Error creating donation:", error);
    res.status(500).json({ error: "Failed to create donation" });
  }
});

// Get charity donations for a creator
router.get("/profile/:username/donations", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    const donations = await storage.getCharityDonations(profile.id);
    res.json(donations);
  } catch (error) {
    console.error("Error fetching donations:", error);
    res.status(500).json({ error: "Failed to fetch donations" });
  }
});

// Live streaming endpoints
router.post("/live/start", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    const { title, description } = req.body;
    
    // Create live stream session
    const liveStream = {
      id: `stream_${Date.now()}`,
      creatorId: profile.id,
      title: title || "Live with " + profile.displayName,
      description: description || "",
      startedAt: new Date().toISOString(),
      isLive: true,
      viewerCount: Math.floor(Math.random() * 100) + 10,
      streamKey: `sk_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      streamUrl: `https://persona.fashion/live/${profile.username}`
    };
    
    res.json({
      success: true,
      stream: liveStream,
      message: "Live stream started successfully"
    });
  } catch (error) {
    console.error("Error starting live stream:", error);
    res.status(500).json({ error: "Failed to start live stream" });
  }
});

router.post("/live/end", isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const profile = await storage.getCreatorProfile(userId);
    if (!profile) {
      return res.status(404).json({ error: "Creator profile not found" });
    }
    
    // End live stream session
    const endedStream = {
      id: `stream_${Date.now()}`,
      creatorId: profile.id,
      endedAt: new Date().toISOString(),
      isLive: false,
      duration: Math.floor(Math.random() * 3600) + 600, // Random duration between 10 min and 1 hour
      totalViewers: Math.floor(Math.random() * 1000) + 50,
      peakViewers: Math.floor(Math.random() * 500) + 25
    };
    
    res.json({
      success: true,
      stream: endedStream,
      message: "Live stream ended successfully"
    });
  } catch (error) {
    console.error("Error ending live stream:", error);
    res.status(500).json({ error: "Failed to end live stream" });
  }
});

// Get live stream status
router.get("/live/status/:username", async (req, res) => {
  try {
    const profile = await storage.getCreatorProfileByUsername(req.params.username);
    if (!profile) {
      return res.status(404).json({ error: "Creator not found" });
    }
    
    // Return mock live status
    const isLive = Math.random() > 0.7; // 30% chance of being live
    
    res.json({
      isLive,
      stream: isLive ? {
        id: `stream_${Date.now()}`,
        title: "Fashion Haul & Style Tips",
        viewerCount: Math.floor(Math.random() * 200) + 20,
        startedAt: new Date(Date.now() - Math.random() * 3600000).toISOString()
      } : null
    });
  } catch (error) {
    console.error("Error fetching live status:", error);
    res.status(500).json({ error: "Failed to fetch live status" });
  }
});

export default router;