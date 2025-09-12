import { useState } from "react";
import { useWeb3 } from "@/lib/web3-context";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import {
  Wallet,
  Copy,
  LogOut,
  ChevronDown,
  ExternalLink,
  Loader2,
  Smartphone,
  Monitor,
  Globe,
  Coins,
  Shield,
  Check,
} from "lucide-react";
import { formatAddress, formatEther, CHAIN_NAMES, getExplorerUrl } from "@/lib/web3-utils";
import { motion, AnimatePresence } from "framer-motion";

interface Web3WalletProps {
  variant?: "default" | "compact" | "full";
  showBalance?: boolean;
  className?: string;
}

export default function Web3Wallet({
  variant = "default",
  showBalance = true,
  className = "",
}: Web3WalletProps) {
  const {
    isConnected,
    isConnecting,
    address,
    chainId,
    balance,
    ensName,
    connect,
    disconnect,
    switchChain,
    walletType,
    isMobile,
  } = useWeb3();

  const { toast } = useToast();
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<"metamask" | "walletconnect" | null>(null);
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      toast({
        title: "Address Copied",
        description: "Wallet address copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleConnect = async (wallet: "metamask" | "walletconnect") => {
    setSelectedWallet(wallet);
    try {
      await connect(wallet);
      setShowConnectModal(false);
    } catch (error) {
      console.error("Connection failed:", error);
    } finally {
      setSelectedWallet(null);
    }
  };

  const openExplorer = () => {
    if (address && chainId) {
      window.open(getExplorerUrl(address, chainId), "_blank");
    }
  };

  // Compact variant for header
  if (variant === "compact" && isConnected) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={`flex items-center gap-2 border-black ${className}`}
            data-testid="button-wallet-connected"
          >
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-mono text-sm">
                {ensName || formatAddress(address!)}
              </span>
            </div>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64 bg-white border-black">
          <div className="p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600">Connected with</span>
              <Badge variant="outline" className="text-xs">
                {walletType === "metamask" ? "MetaMask" : "WalletConnect"}
              </Badge>
            </div>
            <div className="font-mono text-sm mb-3 break-all">{address}</div>
            {showBalance && balance && (
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-600">Balance</span>
                <span className="font-semibold">{formatEther(balance)} ETH</span>
              </div>
            )}
            {chainId && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Network</span>
                <Badge variant="outline">{CHAIN_NAMES[chainId] || `Chain ${chainId}`}</Badge>
              </div>
            )}
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={copyAddress} className="cursor-pointer">
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? "Copied!" : "Copy Address"}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={openExplorer} className="cursor-pointer">
            <ExternalLink className="mr-2 h-4 w-4" />
            View on Explorer
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => disconnect()}
            className="cursor-pointer text-red-600"
            data-testid="button-disconnect-wallet"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Disconnect
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  // Connect button
  if (!isConnected) {
    return (
      <>
        <Button
          onClick={() => setShowConnectModal(true)}
          disabled={isConnecting}
          className={`bg-black text-white hover:bg-gray-800 ${className}`}
          data-testid="button-connect-wallet"
        >
          {isConnecting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Connecting...
            </>
          ) : (
            <>
              <Wallet className="mr-2 h-4 w-4" />
              Connect Wallet
            </>
          )}
        </Button>

        <AnimatePresence>
          {showConnectModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowConnectModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Card className="w-full max-w-md bg-white border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Wallet className="h-5 w-5" />
                      Connect Your Wallet
                    </CardTitle>
                    <CardDescription>
                      Choose your preferred wallet to connect to PERSONA
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {!isMobile && (
                      <Button
                        variant="outline"
                        className="w-full justify-start border-black hover:bg-gray-50"
                        onClick={() => handleConnect("metamask")}
                        disabled={selectedWallet === "metamask"}
                        data-testid="button-connect-metamask"
                      >
                        {selectedWallet === "metamask" ? (
                          <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                        ) : (
                          <img
                            src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg"
                            alt="MetaMask"
                            className="mr-3 h-5 w-5"
                          />
                        )}
                        <div className="flex-1 text-left">
                          <div className="font-semibold">MetaMask</div>
                          <div className="text-xs text-gray-600">
                            Connect using browser extension
                          </div>
                        </div>
                        <Monitor className="h-4 w-4 text-gray-400" />
                      </Button>
                    )}

                    <Button
                      variant="outline"
                      className="w-full justify-start border-black hover:bg-gray-50"
                      onClick={() => handleConnect("walletconnect")}
                      disabled={selectedWallet === "walletconnect"}
                      data-testid="button-connect-walletconnect"
                    >
                      {selectedWallet === "walletconnect" ? (
                        <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                      ) : (
                        <Globe className="mr-3 h-5 w-5" />
                      )}
                      <div className="flex-1 text-left">
                        <div className="font-semibold">WalletConnect</div>
                        <div className="text-xs text-gray-600">
                          Scan QR code with your wallet
                        </div>
                      </div>
                      <Smartphone className="h-4 w-4 text-gray-400" />
                    </Button>

                    <div className="pt-3 border-t">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Shield className="h-3 w-3" />
                        <span>Your wallet & funds remain in your control</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }

  // Full variant for profile/dashboard pages
  if (variant === "full") {
    return (
      <Card className="bg-white border-black">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Wallet Connection
            </span>
            <Badge variant="outline" className="text-xs">
              {walletType === "metamask" ? "MetaMask" : "WalletConnect"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="text-sm text-gray-600 mb-1">Address</div>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-sm bg-gray-50 p-2 rounded border">
                {address}
              </code>
              <Button
                variant="ghost"
                size="sm"
                onClick={copyAddress}
                data-testid="button-copy-address"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {ensName && (
            <div>
              <div className="text-sm text-gray-600 mb-1">ENS Name</div>
              <div className="font-semibold">{ensName}</div>
            </div>
          )}

          {showBalance && balance && (
            <div>
              <div className="text-sm text-gray-600 mb-1">Balance</div>
              <div className="flex items-center gap-2">
                <Coins className="h-4 w-4" />
                <span className="font-semibold text-lg">{formatEther(balance)} ETH</span>
              </div>
            </div>
          )}

          {chainId && (
            <div>
              <div className="text-sm text-gray-600 mb-1">Network</div>
              <Badge>{CHAIN_NAMES[chainId] || `Chain ${chainId}`}</Badge>
            </div>
          )}

          <div className="flex gap-2 pt-4 border-t">
            <Button
              variant="outline"
              onClick={openExplorer}
              className="flex-1"
              data-testid="button-view-explorer"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              View on Explorer
            </Button>
            <Button
              variant="outline"
              onClick={() => disconnect()}
              className="flex-1 border-red-600 text-red-600 hover:bg-red-50"
              data-testid="button-disconnect"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Disconnect
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Default connected state
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Badge variant="outline" className="px-3 py-1.5">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          <span className="font-mono text-sm">
            {ensName || formatAddress(address!)}
          </span>
        </div>
      </Badge>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => disconnect()}
        data-testid="button-disconnect-simple"
      >
        <LogOut className="h-4 w-4" />
      </Button>
    </div>
  );
}