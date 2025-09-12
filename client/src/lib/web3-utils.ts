import { ethers } from "ethers";

// Chain configurations
export const CHAIN_IDS = {
  ETHEREUM_MAINNET: 1,
  POLYGON_MAINNET: 137,
  ARBITRUM_MAINNET: 42161,
  OPTIMISM_MAINNET: 10,
  BASE_MAINNET: 8453,
} as const;

export const CHAIN_NAMES: Record<number, string> = {
  [CHAIN_IDS.ETHEREUM_MAINNET]: "Ethereum",
  [CHAIN_IDS.POLYGON_MAINNET]: "Polygon",
  [CHAIN_IDS.ARBITRUM_MAINNET]: "Arbitrum",
  [CHAIN_IDS.OPTIMISM_MAINNET]: "Optimism",
  [CHAIN_IDS.BASE_MAINNET]: "Base",
};

// Contract addresses
export const CONTRACT_ADDRESSES = {
  USDC: {
    [CHAIN_IDS.ETHEREUM_MAINNET]: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    [CHAIN_IDS.POLYGON_MAINNET]: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
    [CHAIN_IDS.ARBITRUM_MAINNET]: "0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8",
    [CHAIN_IDS.OPTIMISM_MAINNET]: "0x7F5c764cBc14f9669B88837ca1490cCa17c31607",
    [CHAIN_IDS.BASE_MAINNET]: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  },
  USDT: {
    [CHAIN_IDS.ETHEREUM_MAINNET]: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    [CHAIN_IDS.POLYGON_MAINNET]: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
    [CHAIN_IDS.ARBITRUM_MAINNET]: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
    [CHAIN_IDS.OPTIMISM_MAINNET]: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58",
    [CHAIN_IDS.BASE_MAINNET]: "0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb",
  },
} as const;

// IPFS gateway configurations with fallbacks
export const IPFS_GATEWAYS = [
  "https://ipfs.io/ipfs/",
  "https://gateway.pinata.cloud/ipfs/",
  "https://cloudflare-ipfs.com/ipfs/",
  "https://gateway.ipfs.io/ipfs/",
  "https://dweb.link/ipfs/",
  "https://w3s.link/ipfs/",
];

// Format wallet address for display
export const formatAddress = (address: string): string => {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

// Format ETH balance
export const formatEther = (value: ethers.BigNumberish, decimals = 4): string => {
  const formatted = ethers.formatEther(value);
  const parsed = parseFloat(formatted);
  return parsed.toFixed(decimals);
};

// Format token amount with decimals
export const formatTokenAmount = (
  amount: ethers.BigNumberish,
  decimals: number = 18,
  displayDecimals: number = 4
): string => {
  const formatted = ethers.formatUnits(amount, decimals);
  const parsed = parseFloat(formatted);
  return parsed.toFixed(displayDecimals);
};

// Parse token amount from string
export const parseTokenAmount = (
  amount: string,
  decimals: number = 18
): bigint => {
  return ethers.parseUnits(amount, decimals);
};

// Get IPFS URL with gateway fallback
export const getIPFSUrl = (hash: string, gatewayIndex: number = 0): string => {
  if (!hash) return "";
  
  // Handle different IPFS URL formats
  const ipfsHash = hash
    .replace("ipfs://", "")
    .replace(/^(https?:\/\/[^\/]+\/ipfs\/)/, "");
  
  if (gatewayIndex >= IPFS_GATEWAYS.length) {
    // If all gateways failed, return the first one
    return `${IPFS_GATEWAYS[0]}${ipfsHash}`;
  }
  
  return `${IPFS_GATEWAYS[gatewayIndex]}${ipfsHash}`;
};

// Fetch with IPFS gateway fallback
export const fetchWithIPFSFallback = async (
  hash: string,
  options?: RequestInit
): Promise<Response> => {
  let lastError: Error | null = null;
  
  for (let i = 0; i < IPFS_GATEWAYS.length; i++) {
    try {
      const url = getIPFSUrl(hash, i);
      const response = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(10000), // 10 second timeout
      });
      
      if (response.ok) {
        return response;
      }
    } catch (error) {
      lastError = error as Error;
      console.warn(`IPFS gateway ${i} failed:`, error);
    }
  }
  
  throw lastError || new Error("All IPFS gateways failed");
};

// Estimate gas with buffer
export const estimateGasWithBuffer = async (
  transaction: ethers.TransactionRequest,
  provider: ethers.Provider,
  bufferPercent: number = 10
): Promise<bigint> => {
  try {
    const estimatedGas = await provider.estimateGas(transaction);
    const buffer = (estimatedGas * BigInt(bufferPercent)) / BigInt(100);
    return estimatedGas + buffer;
  } catch (error) {
    console.error("Gas estimation failed:", error);
    // Return a default gas limit if estimation fails
    return BigInt(300000);
  }
};

// Transaction retry mechanism
export const sendTransactionWithRetry = async (
  signer: ethers.Signer,
  transaction: ethers.TransactionRequest,
  maxRetries: number = 3,
  retryDelay: number = 1000
): Promise<ethers.TransactionResponse> => {
  let lastError: Error | null = null;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      const tx = await signer.sendTransaction(transaction);
      return tx;
    } catch (error: any) {
      lastError = error;
      
      // Don't retry if user rejected the transaction
      if (error.code === 4001 || error.code === "ACTION_REJECTED") {
        throw error;
      }
      
      // Don't retry if insufficient funds
      if (error.code === "INSUFFICIENT_FUNDS") {
        throw error;
      }
      
      // Wait before retrying
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, retryDelay * (i + 1)));
      }
    }
  }
  
  throw lastError || new Error("Transaction failed after retries");
};

// Wait for transaction with timeout
export const waitForTransactionWithTimeout = async (
  tx: ethers.TransactionResponse,
  confirmations: number = 1,
  timeoutMs: number = 60000
): Promise<ethers.TransactionReceipt | null> => {
  const timeoutPromise = new Promise<null>((_, reject) => {
    setTimeout(() => reject(new Error("Transaction timeout")), timeoutMs);
  });
  
  const receiptPromise = tx.wait(confirmations);
  
  try {
    const result = await Promise.race([receiptPromise, timeoutPromise]);
    return result;
  } catch (error) {
    console.error("Transaction wait error:", error);
    throw error;
  }
};

// Get user-friendly error message
export const getWeb3ErrorMessage = (error: any): string => {
  if (error.code === 4001 || error.code === "ACTION_REJECTED") {
    return "Transaction cancelled by user";
  }
  
  if (error.code === "INSUFFICIENT_FUNDS") {
    return "Insufficient funds for transaction";
  }
  
  if (error.code === "NETWORK_ERROR") {
    return "Network connection error. Please check your internet connection";
  }
  
  if (error.code === "UNSUPPORTED_OPERATION") {
    return "This operation is not supported by your wallet";
  }
  
  if (error.code === -32002) {
    return "Please check your wallet for pending requests";
  }
  
  if (error.message?.includes("gas")) {
    return "Transaction may fail. Try increasing gas limit";
  }
  
  if (error.message?.includes("nonce")) {
    return "Transaction nonce error. Please reset your wallet";
  }
  
  return error.message || "An unexpected error occurred";
};

// Check if address is valid
export const isValidAddress = (address: string): boolean => {
  return ethers.isAddress(address);
};

// Get explorer URL for transaction
export const getExplorerUrl = (
  txHash: string,
  chainId: number
): string => {
  const explorers: Record<number, string> = {
    [CHAIN_IDS.ETHEREUM_MAINNET]: "https://etherscan.io/tx/",
    [CHAIN_IDS.POLYGON_MAINNET]: "https://polygonscan.com/tx/",
    [CHAIN_IDS.ARBITRUM_MAINNET]: "https://arbiscan.io/tx/",
    [CHAIN_IDS.OPTIMISM_MAINNET]: "https://optimistic.etherscan.io/tx/",
    [CHAIN_IDS.BASE_MAINNET]: "https://basescan.org/tx/",
  };
  
  return `${explorers[chainId] || explorers[CHAIN_IDS.ETHEREUM_MAINNET]}${txHash}`;
};

// Check if mobile browser
export const isMobileBrowser = (): boolean => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

// Keep screen awake during transaction
export const keepScreenAwake = async (): Promise<WakeLockSentinel | null> => {
  if ("wakeLock" in navigator) {
    try {
      const wakeLock = await navigator.wakeLock.request("screen");
      return wakeLock;
    } catch (error) {
      console.warn("Wake lock failed:", error);
    }
  }
  return null;
};

// Release wake lock
export const releaseWakeLock = (wakeLock: WakeLockSentinel | null): void => {
  if (wakeLock) {
    wakeLock.release().catch(console.warn);
  }
};

// ERC20 ABI for basic operations
export const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
  "function name() view returns (string)",
];

// NFT ABI for basic operations
export const ERC721_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function ownerOf(uint256 tokenId) view returns (address)",
  "function tokenURI(uint256 tokenId) view returns (string)",
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function tokenOfOwnerByIndex(address owner, uint256 index) view returns (uint256)",
  "function totalSupply() view returns (uint256)",
];