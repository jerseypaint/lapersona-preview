import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { ethers } from "ethers";
import { EthereumProvider } from "@walletconnect/ethereum-provider";
import { 
  CHAIN_IDS, 
  CHAIN_NAMES, 
  formatAddress, 
  isMobileBrowser,
  getWeb3ErrorMessage 
} from "./web3-utils";
import { useToast } from "@/hooks/use-toast";

interface Web3ContextType {
  // Connection state
  isConnected: boolean;
  isConnecting: boolean;
  address: string | null;
  chainId: number | null;
  balance: string | null;
  ensName: string | null;
  
  // Provider and signer
  provider: ethers.Provider | null;
  signer: ethers.Signer | null;
  
  // Connection methods
  connect: (preferredWallet?: "metamask" | "walletconnect") => Promise<void>;
  disconnect: () => Promise<void>;
  switchChain: (chainId: number) => Promise<void>;
  
  // Utility methods
  signMessage: (message: string) => Promise<string>;
  getBalance: (address?: string) => Promise<string>;
  
  // Connection info
  walletType: "metamask" | "walletconnect" | null;
  isMobile: boolean;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error("useWeb3 must be used within Web3Provider");
  }
  return context;
};

interface Web3ProviderProps {
  children: ReactNode;
}

export const Web3Provider = ({ children }: Web3ProviderProps) => {
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [ensName, setEnsName] = useState<string | null>(null);
  const [provider, setProvider] = useState<ethers.Provider | null>(null);
  const [signer, setSigner] = useState<ethers.Signer | null>(null);
  const [walletType, setWalletType] = useState<"metamask" | "walletconnect" | null>(null);
  const [walletConnectProvider, setWalletConnectProvider] = useState<EthereumProvider | null>(null);
  
  const isMobile = isMobileBrowser();

  // Fetch balance
  const getBalance = useCallback(async (addressToCheck?: string): Promise<string> => {
    if (!provider) return "0";
    
    const targetAddress = addressToCheck || address;
    if (!targetAddress) return "0";
    
    try {
      const balance = await provider.getBalance(targetAddress);
      const formatted = ethers.formatEther(balance);
      return formatted;
    } catch (error) {
      console.error("Failed to fetch balance:", error);
      return "0";
    }
  }, [provider, address]);

  // Update balance when address or provider changes
  useEffect(() => {
    if (address && provider) {
      getBalance().then(setBalance);
    }
  }, [address, provider, getBalance]);

  // Fetch ENS name
  useEffect(() => {
    if (address && provider && chainId === CHAIN_IDS.ETHEREUM_MAINNET) {
      provider.lookupAddress(address)
        .then(name => setEnsName(name))
        .catch(() => setEnsName(null));
    } else {
      setEnsName(null);
    }
  }, [address, provider, chainId]);

  // Connect with MetaMask
  const connectMetaMask = async () => {
    if (!window.ethereum) {
      throw new Error("MetaMask is not installed");
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    
    if (accounts.length === 0) {
      throw new Error("No accounts found");
    }

    const signer = await provider.getSigner();
    const address = await signer.getAddress();
    const network = await provider.getNetwork();
    
    setProvider(provider);
    setSigner(signer);
    setAddress(address);
    setChainId(Number(network.chainId));
    setIsConnected(true);
    setWalletType("metamask");
    
    // Save connection preference
    localStorage.setItem("web3_wallet_type", "metamask");
    localStorage.setItem("web3_connected", "true");
  };

  // Connect with WalletConnect
  const connectWalletConnect = async () => {
    try {
      const wcProvider = await EthereumProvider.init({
        projectId: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || "demo-project-id",
        chains: [CHAIN_IDS.ETHEREUM_MAINNET],
        optionalChains: [
          CHAIN_IDS.POLYGON_MAINNET,
          CHAIN_IDS.ARBITRUM_MAINNET,
          CHAIN_IDS.OPTIMISM_MAINNET,
          CHAIN_IDS.BASE_MAINNET,
        ],
        showQrModal: true,
        qrModalOptions: {
          themeMode: "light",
        },
      });

      await wcProvider.connect();
      
      const ethersProvider = new ethers.BrowserProvider(wcProvider);
      const signer = await ethersProvider.getSigner();
      const address = await signer.getAddress();
      const chainId = wcProvider.chainId;
      
      setWalletConnectProvider(wcProvider);
      setProvider(ethersProvider);
      setSigner(signer);
      setAddress(address);
      setChainId(chainId);
      setIsConnected(true);
      setWalletType("walletconnect");
      
      // Save connection preference
      localStorage.setItem("web3_wallet_type", "walletconnect");
      localStorage.setItem("web3_connected", "true");
      
      // Set up event listeners
      wcProvider.on("accountsChanged", handleAccountsChanged);
      wcProvider.on("chainChanged", handleChainChanged);
      wcProvider.on("disconnect", handleDisconnect);
    } catch (error) {
      console.error("WalletConnect error:", error);
      throw error;
    }
  };

  // Main connect function
  const connect = async (preferredWallet?: "metamask" | "walletconnect") => {
    if (isConnected) return;
    
    setIsConnecting(true);
    
    try {
      // Determine which wallet to use
      const walletToUse = preferredWallet || 
        (isMobile ? "walletconnect" : "metamask");
      
      if (walletToUse === "metamask" && window.ethereum) {
        await connectMetaMask();
        toast({
          title: "Wallet Connected",
          description: `Connected to ${formatAddress(address!)}`,
        });
      } else {
        await connectWalletConnect();
        toast({
          title: "Wallet Connected",
          description: `Connected via WalletConnect`,
        });
      }
    } catch (error: any) {
      const message = getWeb3ErrorMessage(error);
      toast({
        title: "Connection Failed",
        description: message,
        variant: "destructive",
      });
      console.error("Connection error:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  // Disconnect wallet
  const disconnect = async () => {
    if (walletConnectProvider) {
      await walletConnectProvider.disconnect();
      setWalletConnectProvider(null);
    }
    
    setIsConnected(false);
    setAddress(null);
    setChainId(null);
    setBalance(null);
    setEnsName(null);
    setProvider(null);
    setSigner(null);
    setWalletType(null);
    
    localStorage.removeItem("web3_wallet_type");
    localStorage.removeItem("web3_connected");
    
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected",
    });
  };

  // Switch chain
  const switchChain = async (targetChainId: number) => {
    if (!provider) throw new Error("No provider connected");
    
    try {
      if (walletType === "metamask" && window.ethereum) {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: `0x${targetChainId.toString(16)}` }],
        });
      } else if (walletConnectProvider) {
        await walletConnectProvider.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: targetChainId }],
        });
      }
      
      toast({
        title: "Chain Switched",
        description: `Switched to ${CHAIN_NAMES[targetChainId] || "Unknown Chain"}`,
      });
    } catch (error: any) {
      const message = getWeb3ErrorMessage(error);
      toast({
        title: "Switch Failed",
        description: message,
        variant: "destructive",
      });
      throw error;
    }
  };

  // Sign message
  const signMessage = async (message: string): Promise<string> => {
    if (!signer) throw new Error("No signer available");
    
    try {
      const signature = await signer.signMessage(message);
      return signature;
    } catch (error: any) {
      const message = getWeb3ErrorMessage(error);
      toast({
        title: "Signing Failed",
        description: message,
        variant: "destructive",
      });
      throw error;
    }
  };

  // Handle account changes
  const handleAccountsChanged = (accounts: string[]) => {
    if (accounts.length === 0) {
      disconnect();
    } else {
      setAddress(accounts[0]);
    }
  };

  // Handle chain changes
  const handleChainChanged = (chainId: string | number) => {
    const numericChainId = typeof chainId === "string" 
      ? parseInt(chainId, 16) 
      : chainId;
    setChainId(numericChainId);
  };

  // Handle disconnect
  const handleDisconnect = () => {
    disconnect();
  };

  // Set up MetaMask event listeners
  useEffect(() => {
    if (walletType === "metamask" && window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", handleChainChanged);
      
      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      };
    }
  }, [walletType]);

  // Auto-reconnect on page load
  useEffect(() => {
    const shouldReconnect = localStorage.getItem("web3_connected") === "true";
    const savedWalletType = localStorage.getItem("web3_wallet_type") as "metamask" | "walletconnect" | null;
    
    if (shouldReconnect && savedWalletType && !isConnected && !isConnecting) {
      connect(savedWalletType).catch(console.error);
    }
  }, []);

  const value: Web3ContextType = {
    isConnected,
    isConnecting,
    address,
    chainId,
    balance,
    ensName,
    provider,
    signer,
    connect,
    disconnect,
    switchChain,
    signMessage,
    getBalance,
    walletType,
    isMobile,
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
};

// Window type declaration for MetaMask
declare global {
  interface Window {
    ethereum?: any;
  }
}