import { useState, useEffect, useRef, useCallback } from "react";
import { useWeb3 } from "@/lib/web3-context";
import { useInView } from "react-intersection-observer";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import {
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  ExternalLink,
  AlertCircle,
  Grid,
  List,
  Filter,
  ChevronRight,
  X,
  ZoomIn,
  Share2,
  Download,
  Info,
} from "lucide-react";
import { ethers } from "ethers";
import {
  fetchWithIPFSFallback,
  getIPFSUrl,
  ERC721_ABI,
  getExplorerUrl,
} from "@/lib/web3-utils";
import { motion, AnimatePresence } from "framer-motion";

interface NFT {
  tokenId: string;
  contractAddress: string;
  name: string;
  description?: string;
  image: string;
  attributes?: Array<{
    trait_type: string;
    value: string | number;
  }>;
  collection?: string;
  owner?: string;
}

interface NFTGalleryProps {
  contractAddress?: string;
  ownerAddress?: string;
  itemsPerRow?: number;
  showFilters?: boolean;
  variant?: "grid" | "list" | "carousel";
  className?: string;
}

export default function NFTGallery({
  contractAddress,
  ownerAddress,
  itemsPerRow = 3,
  showFilters = true,
  variant = "grid",
  className = "",
}: NFTGalleryProps) {
  const { address, provider, chainId } = useWeb3();
  const { toast } = useToast();
  
  const [nfts, setNfts] = useState<NFT[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">(variant === "list" ? "list" : "grid");
  const [filterCollection, setFilterCollection] = useState<string | null>(null);
  const [imageLoadErrors, setImageLoadErrors] = useState<Set<string>>(new Set());
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const targetAddress = ownerAddress || address;
  
  // Get unique collections for filtering
  const collections = Array.from(new Set(nfts.map(nft => nft.collection || "Unknown")));

  // Virtual scrolling for performance with large collections
  const virtualizer = useVirtualizer({
    count: nfts.length,
    getScrollElement: () => scrollContainerRef.current,
    estimateSize: () => (viewMode === "grid" ? 300 : 100),
    overscan: 5,
  });

  // Fetch NFT metadata from IPFS with fallback
  const fetchNFTMetadata = async (tokenURI: string): Promise<any> => {
    try {
      // Handle different URI formats
      if (tokenURI.startsWith("data:application/json")) {
        // Base64 encoded JSON
        const json = atob(tokenURI.split(",")[1]);
        return JSON.parse(json);
      }
      
      // IPFS or HTTP URL
      const response = await fetchWithIPFSFallback(tokenURI);
      return await response.json();
    } catch (error) {
      console.error("Failed to fetch NFT metadata:", error);
      return null;
    }
  };

  // Fetch NFTs from contract
  const fetchNFTs = useCallback(async () => {
    if (!provider || !targetAddress) {
      setError("No wallet connected or address provided");
      return;
    }

    if (!contractAddress) {
      setError("No contract address provided");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const contract = new ethers.Contract(contractAddress, ERC721_ABI, provider);
      
      // Get balance and fetch tokens
      const balance = await contract.balanceOf(targetAddress);
      const tokenCount = Number(balance);
      
      if (tokenCount === 0) {
        setNfts([]);
        setIsLoading(false);
        return;
      }

      const nftPromises = [];
      for (let i = 0; i < Math.min(tokenCount, 100); i++) {
        nftPromises.push(
          contract.tokenOfOwnerByIndex(targetAddress, i)
            .then(async (tokenId: bigint) => {
              try {
                const tokenURI = await contract.tokenURI(tokenId);
                const metadata = await fetchNFTMetadata(tokenURI);
                
                if (!metadata) return null;
                
                return {
                  tokenId: tokenId.toString(),
                  contractAddress,
                  name: metadata.name || `NFT #${tokenId}`,
                  description: metadata.description,
                  image: metadata.image || "",
                  attributes: metadata.attributes,
                  collection: metadata.collection || (await contract.name()),
                  owner: targetAddress,
                };
              } catch (error) {
                console.error(`Failed to fetch NFT ${tokenId}:`, error);
                return null;
              }
            })
        );
      }

      const fetchedNFTs = (await Promise.all(nftPromises)).filter(Boolean) as NFT[];
      setNfts(fetchedNFTs);
    } catch (error: any) {
      console.error("Failed to fetch NFTs:", error);
      setError(error.message || "Failed to load NFTs");
      toast({
        title: "Failed to load NFTs",
        description: "Please check the contract address and try again",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [provider, targetAddress, contractAddress, toast]);

  // Fetch NFTs on mount or when dependencies change
  useEffect(() => {
    if (contractAddress) {
      fetchNFTs();
    }
  }, [fetchNFTs, contractAddress]);

  // Handle image load with fallback
  const handleImageError = (nftId: string) => {
    setImageLoadErrors(prev => new Set(prev).add(nftId));
  };

  const handleImageLoad = (nftId: string) => {
    setLoadedImages(prev => new Set(prev).add(nftId));
  };

  // Download NFT image
  const downloadImage = async (nft: NFT) => {
    try {
      const response = await fetch(getIPFSUrl(nft.image));
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${nft.name}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Image Downloaded",
        description: `${nft.name} has been downloaded`,
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Could not download the image",
        variant: "destructive",
      });
    }
  };

  // Share NFT
  const shareNFT = (nft: NFT) => {
    const url = chainId ? getExplorerUrl(`${nft.contractAddress}/${nft.tokenId}`, chainId) : "";
    
    if (navigator.share) {
      navigator.share({
        title: nft.name,
        text: nft.description || `Check out ${nft.name}`,
        url,
      });
    } else {
      navigator.clipboard.writeText(url);
      toast({
        title: "Link Copied",
        description: "NFT link copied to clipboard",
      });
    }
  };

  // Filter NFTs
  const filteredNFTs = filterCollection
    ? nfts.filter(nft => nft.collection === filterCollection)
    : nfts;

  // NFT Card Component
  const NFTCard = ({ nft, index }: { nft: NFT; index: number }) => {
    const [ref, inView] = useInView({
      triggerOnce: true,
      threshold: 0.1,
    });

    const nftId = `${nft.contractAddress}-${nft.tokenId}`;
    const hasError = imageLoadErrors.has(nftId);
    const isLoaded = loadedImages.has(nftId);

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.05 }}
      >
        <Card
          className="overflow-hidden border-black hover:shadow-xl transition-shadow cursor-pointer"
          onClick={() => setSelectedNFT(nft)}
          data-testid={`nft-card-${nft.tokenId}`}
        >
          <div className="aspect-square relative bg-gray-100">
            {!isLoaded && !hasError && (
              <Skeleton className="absolute inset-0" />
            )}
            
            {hasError ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <ImageIcon className="h-12 w-12 mb-2" />
                <span className="text-sm">Failed to load image</span>
              </div>
            ) : (
              <img
                src={getIPFSUrl(nft.image)}
                alt={nft.name}
                className={`w-full h-full object-cover ${!isLoaded ? "opacity-0" : "opacity-100"} transition-opacity`}
                onLoad={() => handleImageLoad(nftId)}
                onError={() => handleImageError(nftId)}
                loading="lazy"
              />
            )}
            
            {nft.collection && (
              <Badge className="absolute top-2 left-2 bg-black text-white">
                {nft.collection}
              </Badge>
            )}
          </div>
          
          <CardContent className="p-4">
            <h3 className="font-semibold truncate">{nft.name}</h3>
            <p className="text-sm text-gray-600 truncate">#{nft.tokenId}</p>
            {nft.attributes && nft.attributes.length > 0 && (
              <div className="mt-2 flex gap-1 flex-wrap">
                {nft.attributes.slice(0, 2).map((attr, i) => (
                  <Badge key={i} variant="outline" className="text-xs">
                    {attr.value}
                  </Badge>
                ))}
                {nft.attributes.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{nft.attributes.length - 2}
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  // Loading state
  if (isLoading) {
    return (
      <div className={`flex flex-col items-center justify-center py-16 ${className}`}>
        <Loader2 className="h-12 w-12 animate-spin mb-4" />
        <p className="text-gray-600">Loading NFT collection...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center py-16 ${className}`}>
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <p className="text-gray-900 font-semibold mb-2">Failed to load NFTs</p>
        <p className="text-gray-600 text-sm mb-4">{error}</p>
        <Button onClick={fetchNFTs} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </div>
    );
  }

  // Empty state
  if (filteredNFTs.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center py-16 ${className}`}>
        <ImageIcon className="h-16 w-16 text-gray-400 mb-4" />
        <p className="text-gray-900 font-semibold mb-2">No NFTs Found</p>
        <p className="text-gray-600 text-sm">
          {filterCollection
            ? "No NFTs found in this collection"
            : "This wallet doesn't own any NFTs from this contract"}
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Controls */}
      {showFilters && (
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              data-testid="button-view-grid"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              data-testid="button-view-list"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
          
          {collections.length > 1 && (
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-600" />
              <select
                className="px-3 py-1 border border-black rounded-md text-sm"
                value={filterCollection || ""}
                onChange={(e) => setFilterCollection(e.target.value || null)}
                data-testid="select-collection-filter"
              >
                <option value="">All Collections</option>
                {collections.map(collection => (
                  <option key={collection} value={collection}>
                    {collection}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          <Button
            variant="outline"
            size="sm"
            onClick={fetchNFTs}
            data-testid="button-refresh-nfts"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* NFT Grid/List */}
      <div
        ref={scrollContainerRef}
        className={`
          ${viewMode === "grid" 
            ? `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${itemsPerRow} gap-4` 
            : "space-y-4"}
          max-h-[600px] overflow-auto
        `}
      >
        {filteredNFTs.map((nft, index) => (
          <NFTCard key={`${nft.contractAddress}-${nft.tokenId}`} nft={nft} index={index} />
        ))}
      </div>

      {/* NFT Detail Modal */}
      <AnimatePresence>
        {selectedNFT && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedNFT(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-xl font-bold">{selectedNFT.name}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedNFT(null)}
                  data-testid="button-close-modal"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 p-6">
                <div>
                  <img
                    src={getIPFSUrl(selectedNFT.image)}
                    alt={selectedNFT.name}
                    className="w-full rounded-lg"
                  />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-1">Collection</h3>
                    <p className="text-gray-600">{selectedNFT.collection || "Unknown"}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-1">Token ID</h3>
                    <p className="text-gray-600 font-mono">#{selectedNFT.tokenId}</p>
                  </div>
                  
                  {selectedNFT.description && (
                    <div>
                      <h3 className="font-semibold mb-1">Description</h3>
                      <p className="text-gray-600">{selectedNFT.description}</p>
                    </div>
                  )}
                  
                  {selectedNFT.attributes && selectedNFT.attributes.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-2">Attributes</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedNFT.attributes.map((attr, i) => (
                          <div key={i} className="bg-gray-50 p-2 rounded">
                            <p className="text-xs text-gray-500">{attr.trait_type}</p>
                            <p className="font-semibold text-sm">{attr.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => shareNFT(selectedNFT)}
                      data-testid="button-share-nft"
                    >
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => downloadImage(selectedNFT)}
                      data-testid="button-download-nft"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    {chainId && (
                      <Button
                        variant="outline"
                        onClick={() => window.open(
                          getExplorerUrl(`${selectedNFT.contractAddress}/${selectedNFT.tokenId}`, chainId),
                          "_blank"
                        )}
                        data-testid="button-view-explorer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Explorer
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}