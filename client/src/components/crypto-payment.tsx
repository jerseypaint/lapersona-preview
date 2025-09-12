import { useState, useEffect } from "react";
import { useWeb3 } from "@/lib/web3-context";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  Wallet,
  Loader2,
  CheckCircle,
  AlertCircle,
  Info,
  RefreshCw,
  ExternalLink,
  Clock,
  Gas,
  Coins,
  DollarSign,
  Copy,
  Check,
  X,
  Shield,
} from "lucide-react";
import { ethers } from "ethers";
import {
  CHAIN_IDS,
  CHAIN_NAMES,
  CONTRACT_ADDRESSES,
  ERC20_ABI,
  formatEther,
  formatTokenAmount,
  parseTokenAmount,
  estimateGasWithBuffer,
  sendTransactionWithRetry,
  waitForTransactionWithTimeout,
  getWeb3ErrorMessage,
  getExplorerUrl,
  keepScreenAwake,
  releaseWakeLock,
} from "@/lib/web3-utils";
import { motion, AnimatePresence } from "framer-motion";

interface CryptoPaymentProps {
  amount: number; // Amount in USD
  recipientAddress: string;
  onSuccess?: (txHash: string) => void;
  onError?: (error: Error) => void;
  onCancel?: () => void;
  metadata?: {
    orderId?: string;
    items?: string[];
    description?: string;
  };
  className?: string;
}

interface PaymentState {
  status: "idle" | "approving" | "sending" | "confirming" | "success" | "error";
  txHash: string | null;
  error: string | null;
  gasEstimate: string | null;
  exchangeRate: number | null;
}

export default function CryptoPayment({
  amount,
  recipientAddress,
  onSuccess,
  onError,
  onCancel,
  metadata,
  className = "",
}: CryptoPaymentProps) {
  const {
    isConnected,
    address,
    chainId,
    provider,
    signer,
    connect,
    switchChain,
    balance,
  } = useWeb3();

  const { toast } = useToast();

  const [paymentMethod, setPaymentMethod] = useState<"ETH" | "USDC">("ETH");
  const [paymentState, setPaymentState] = useState<PaymentState>({
    status: "idle",
    txHash: null,
    error: null,
    gasEstimate: null,
    exchangeRate: null,
  });
  const [usdcBalance, setUsdcBalance] = useState<string | null>(null);
  const [isLoadingBalances, setIsLoadingBalances] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [wakeLock, setWakeLock] = useState<WakeLockSentinel | null>(null);
  const [copied, setCopied] = useState(false);

  // Fetch exchange rates (mock for demo, replace with real API)
  useEffect(() => {
    const fetchExchangeRate = async () => {
      try {
        // In production, fetch from a price oracle or API
        const mockRate = 2500; // 1 ETH = $2500
        setPaymentState(prev => ({ ...prev, exchangeRate: mockRate }));
      } catch (error) {
        console.error("Failed to fetch exchange rate:", error);
      }
    };

    fetchExchangeRate();
    const interval = setInterval(fetchExchangeRate, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  // Fetch USDC balance
  useEffect(() => {
    const fetchUSDCBalance = async () => {
      if (!provider || !address || !chainId) return;

      const usdcAddress = CONTRACT_ADDRESSES.USDC[chainId];
      if (!usdcAddress) {
        setUsdcBalance("0");
        return;
      }

      setIsLoadingBalances(true);
      try {
        const usdcContract = new ethers.Contract(usdcAddress, ERC20_ABI, provider);
        const balance = await usdcContract.balanceOf(address);
        const decimals = await usdcContract.decimals();
        setUsdcBalance(formatTokenAmount(balance, decimals));
      } catch (error) {
        console.error("Failed to fetch USDC balance:", error);
        setUsdcBalance("0");
      } finally {
        setIsLoadingBalances(false);
      }
    };

    fetchUSDCBalance();
  }, [provider, address, chainId]);

  // Calculate payment amounts
  const calculatePaymentAmount = () => {
    if (paymentMethod === "ETH" && paymentState.exchangeRate) {
      return (amount / paymentState.exchangeRate).toFixed(6);
    } else if (paymentMethod === "USDC") {
      return amount.toFixed(2);
    }
    return "0";
  };

  const paymentAmount = calculatePaymentAmount();

  // Check if user has sufficient balance
  const hasSufficientBalance = () => {
    if (paymentMethod === "ETH" && balance) {
      return parseFloat(balance) >= parseFloat(paymentAmount);
    } else if (paymentMethod === "USDC" && usdcBalance) {
      return parseFloat(usdcBalance) >= parseFloat(paymentAmount);
    }
    return false;
  };

  // Estimate gas
  const estimateGas = async () => {
    if (!provider || !signer || !address) return;

    try {
      let transaction: ethers.TransactionRequest;

      if (paymentMethod === "ETH") {
        transaction = {
          to: recipientAddress,
          value: ethers.parseEther(paymentAmount),
        };
      } else {
        const usdcAddress = CONTRACT_ADDRESSES.USDC[chainId!];
        const usdcContract = new ethers.Contract(usdcAddress, ERC20_ABI, signer);
        const data = usdcContract.interface.encodeFunctionData("transfer", [
          recipientAddress,
          parseTokenAmount(paymentAmount, 6), // USDC has 6 decimals
        ]);
        transaction = {
          to: usdcAddress,
          data,
        };
      }

      const gasEstimate = await estimateGasWithBuffer(transaction, provider);
      const gasPrice = await provider.getFeeData();
      const gasCost = gasEstimate * (gasPrice.gasPrice || BigInt(0));
      
      setPaymentState(prev => ({
        ...prev,
        gasEstimate: formatEther(gasCost),
      }));
    } catch (error) {
      console.error("Gas estimation failed:", error);
      setPaymentState(prev => ({
        ...prev,
        gasEstimate: "0.001", // Fallback estimate
      }));
    }
  };

  // Estimate gas when payment method changes
  useEffect(() => {
    if (isConnected && recipientAddress) {
      estimateGas();
    }
  }, [paymentMethod, isConnected, recipientAddress]);

  // Process payment
  const processPayment = async () => {
    if (!signer || !provider || !address) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet first",
        variant: "destructive",
      });
      return;
    }

    if (!hasSufficientBalance()) {
      toast({
        title: "Insufficient balance",
        description: `You don't have enough ${paymentMethod} to complete this transaction`,
        variant: "destructive",
      });
      return;
    }

    // Keep screen awake during transaction
    const lock = await keepScreenAwake();
    setWakeLock(lock);

    setPaymentState(prev => ({ ...prev, status: "sending", error: null }));

    try {
      let tx: ethers.TransactionResponse;

      if (paymentMethod === "ETH") {
        // Send ETH
        const transaction = {
          to: recipientAddress,
          value: ethers.parseEther(paymentAmount),
          data: metadata?.orderId 
            ? ethers.toUtf8Bytes(metadata.orderId) 
            : undefined,
        };

        tx = await sendTransactionWithRetry(signer, transaction);
      } else {
        // Send USDC
        const usdcAddress = CONTRACT_ADDRESSES.USDC[chainId!];
        const usdcContract = new ethers.Contract(usdcAddress, ERC20_ABI, signer);
        
        // Check allowance first
        const allowance = await usdcContract.allowance(address, recipientAddress);
        const amountToSend = parseTokenAmount(paymentAmount, 6);
        
        if (allowance < amountToSend) {
          setPaymentState(prev => ({ ...prev, status: "approving" }));
          
          // Approve USDC spending
          const approveTx = await usdcContract.approve(recipientAddress, amountToSend);
          await approveTx.wait();
        }

        setPaymentState(prev => ({ ...prev, status: "sending" }));
        
        // Transfer USDC
        tx = await usdcContract.transfer(recipientAddress, amountToSend);
      }

      setPaymentState(prev => ({
        ...prev,
        status: "confirming",
        txHash: tx.hash,
      }));

      // Wait for confirmation
      const receipt = await waitForTransactionWithTimeout(tx, 1, 60000);
      
      if (receipt && receipt.status === 1) {
        setPaymentState(prev => ({ ...prev, status: "success" }));
        
        toast({
          title: "Payment successful!",
          description: `Transaction confirmed: ${tx.hash.slice(0, 10)}...`,
        });

        if (onSuccess) {
          onSuccess(tx.hash);
        }
      } else {
        throw new Error("Transaction failed");
      }
    } catch (error: any) {
      const message = getWeb3ErrorMessage(error);
      
      setPaymentState(prev => ({
        ...prev,
        status: "error",
        error: message,
      }));

      toast({
        title: "Payment failed",
        description: message,
        variant: "destructive",
      });

      if (onError) {
        onError(error);
      }
    } finally {
      // Release wake lock
      releaseWakeLock(wakeLock);
      setWakeLock(null);
    }
  };

  // Retry payment
  const retryPayment = () => {
    setRetryCount(prev => prev + 1);
    setPaymentState({
      status: "idle",
      txHash: null,
      error: null,
      gasEstimate: paymentState.gasEstimate,
      exchangeRate: paymentState.exchangeRate,
    });
    processPayment();
  };

  // Copy transaction hash
  const copyTxHash = () => {
    if (paymentState.txHash) {
      navigator.clipboard.writeText(paymentState.txHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Copied!",
        description: "Transaction hash copied to clipboard",
      });
    }
  };

  // Open explorer
  const openExplorer = () => {
    if (paymentState.txHash && chainId) {
      window.open(getExplorerUrl(paymentState.txHash, chainId), "_blank");
    }
  };

  // Switch to supported chain
  const handleSwitchChain = async () => {
    try {
      await switchChain(CHAIN_IDS.ETHEREUM_MAINNET);
    } catch (error) {
      console.error("Failed to switch chain:", error);
    }
  };

  // Check if chain is supported
  const isChainSupported = chainId && Object.values(CHAIN_IDS).includes(chainId);

  if (!isConnected) {
    return (
      <Card className={`bg-white border-black ${className}`}>
        <CardHeader>
          <CardTitle>Connect Wallet to Pay</CardTitle>
          <CardDescription>
            Connect your wallet to complete the payment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={() => connect()}
            className="w-full bg-black text-white"
            data-testid="button-connect-to-pay"
          >
            <Wallet className="mr-2 h-4 w-4" />
            Connect Wallet
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!isChainSupported) {
    return (
      <Card className={`bg-white border-black ${className}`}>
        <CardHeader>
          <CardTitle>Unsupported Network</CardTitle>
          <CardDescription>
            Please switch to a supported network to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Current network: {CHAIN_NAMES[chainId!] || `Chain ${chainId}`}
            </AlertDescription>
          </Alert>
          <Button
            onClick={handleSwitchChain}
            className="w-full"
            data-testid="button-switch-network"
          >
            Switch to Ethereum Mainnet
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`bg-white border-black ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Crypto Payment</span>
          <Badge variant="outline">${amount.toFixed(2)} USD</Badge>
        </CardTitle>
        {metadata?.description && (
          <CardDescription>{metadata.description}</CardDescription>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Payment method selection */}
        {paymentState.status === "idle" && (
          <>
            <div>
              <Label className="mb-3">Select Payment Method</Label>
              <RadioGroup
                value={paymentMethod}
                onValueChange={(value) => setPaymentMethod(value as "ETH" | "USDC")}
              >
                <div className="space-y-2">
                  <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="ETH" />
                      <div>
                        <div className="font-semibold">Ethereum (ETH)</div>
                        <div className="text-sm text-gray-600">
                          Pay with ETH
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm">
                        {paymentAmount} ETH
                      </div>
                      {balance && (
                        <div className="text-xs text-gray-600">
                          Balance: {formatEther(balance)} ETH
                        </div>
                      )}
                    </div>
                  </label>

                  <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="USDC" />
                      <div>
                        <div className="font-semibold">USD Coin (USDC)</div>
                        <div className="text-sm text-gray-600">
                          Pay with stablecoin
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm">
                        {paymentAmount} USDC
                      </div>
                      {usdcBalance && (
                        <div className="text-xs text-gray-600">
                          Balance: {usdcBalance} USDC
                        </div>
                      )}
                    </div>
                  </label>
                </div>
              </RadioGroup>
            </div>

            {/* Payment details */}
            <div className="space-y-2 p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Amount</span>
                <span className="font-mono">
                  {paymentAmount} {paymentMethod}
                </span>
              </div>
              {paymentState.gasEstimate && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Est. Gas Fee</span>
                  <span className="font-mono">{paymentState.gasEstimate} ETH</span>
                </div>
              )}
              <div className="flex justify-between text-sm pt-2 border-t">
                <span className="font-semibold">Total (USD)</span>
                <span className="font-semibold">${amount.toFixed(2)}</span>
              </div>
            </div>

            {/* Insufficient balance warning */}
            {!hasSufficientBalance() && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Insufficient {paymentMethod} balance. Please add funds to continue.
                </AlertDescription>
              </Alert>
            )}

            {/* Action buttons */}
            <div className="flex gap-2">
              {onCancel && (
                <Button
                  variant="outline"
                  onClick={onCancel}
                  className="flex-1"
                  data-testid="button-cancel-payment"
                >
                  Cancel
                </Button>
              )}
              <Button
                onClick={processPayment}
                disabled={!hasSufficientBalance() || isLoadingBalances}
                className="flex-1 bg-black text-white"
                data-testid="button-pay-crypto"
              >
                {isLoadingBalances ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    <DollarSign className="mr-2 h-4 w-4" />
                    Pay {paymentAmount} {paymentMethod}
                  </>
                )}
              </Button>
            </div>

            {/* Security note */}
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <Shield className="h-3 w-3" />
              <span>Transaction will be processed on {CHAIN_NAMES[chainId]}</span>
            </div>
          </>
        )}

        {/* Processing states */}
        <AnimatePresence mode="wait">
          {paymentState.status === "approving" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-8"
            >
              <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Approving USDC</h3>
              <p className="text-sm text-gray-600">
                Please approve the transaction in your wallet
              </p>
            </motion.div>
          )}

          {paymentState.status === "sending" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-8"
            >
              <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Sending Payment</h3>
              <p className="text-sm text-gray-600">
                Please confirm the transaction in your wallet
              </p>
              <Alert className="mt-4">
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Keep this page open until the transaction completes
                </AlertDescription>
              </Alert>
            </motion.div>
          )}

          {paymentState.status === "confirming" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-8"
            >
              <Clock className="h-12 w-12 animate-pulse mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Confirming Transaction</h3>
              <p className="text-sm text-gray-600 mb-4">
                Waiting for blockchain confirmation...
              </p>
              {paymentState.txHash && (
                <div className="flex items-center justify-center gap-2">
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {paymentState.txHash.slice(0, 10)}...
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={openExplorer}
                    data-testid="button-view-tx"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </motion.div>
          )}

          {paymentState.status === "success" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Payment Successful!</h3>
              <p className="text-sm text-gray-600 mb-6">
                Your payment has been confirmed on the blockchain
              </p>
              
              {paymentState.txHash && (
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <code className="text-xs flex-1 break-all">
                      {paymentState.txHash}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={copyTxHash}
                      data-testid="button-copy-tx"
                    >
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    </Button>
                  </div>
                  
                  <Button
                    variant="outline"
                    onClick={openExplorer}
                    className="w-full"
                    data-testid="button-view-on-explorer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View on Explorer
                  </Button>
                </div>
              )}
            </motion.div>
          )}

          {paymentState.status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-8"
            >
              <X className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Payment Failed</h3>
              <p className="text-sm text-gray-600 mb-6">
                {paymentState.error || "Transaction failed. Please try again."}
              </p>
              
              <div className="flex gap-2">
                {onCancel && (
                  <Button
                    variant="outline"
                    onClick={onCancel}
                    className="flex-1"
                    data-testid="button-cancel-error"
                  >
                    Cancel
                  </Button>
                )}
                <Button
                  onClick={retryPayment}
                  className="flex-1"
                  disabled={retryCount >= 3}
                  data-testid="button-retry-payment"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  {retryCount >= 3 ? "Max retries reached" : `Retry (${retryCount}/3)`}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}