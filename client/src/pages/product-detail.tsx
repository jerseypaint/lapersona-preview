import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ProductWithDetails } from "@/lib/types";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCard from "@/components/product-card";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Heart, 
  Star, 
  Bell, 
  Share2, 
  ChevronLeft, 
  ChevronRight, 
  Store, 
  TrendingDown,
  Shield,
  Truck,
  ArrowLeft,
  ExternalLink
} from "lucide-react";

export default function ProductDetail() {
  const { slug } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const { data: product, isLoading, error } = useQuery({
    queryKey: [`/api/shop/products/slug/${slug}`],
    enabled: !!slug,
  });

  const { data: relatedProducts = [] } = useQuery({
    queryKey: [`/api/brands/${product?.brandId}/products`],
    enabled: !!product?.brandId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="space-y-4">
                <div className="aspect-square bg-gray-200 rounded-lg"></div>
                <div className="flex space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-20 h-20 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded w-1/3"></div>
                <div className="h-40 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
            <Link href="/products">
              <Button>Browse All Products</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const productData = product as ProductWithDetails;
  
  // Add safe defaults for arrays that might be undefined
  const productImages = productData.images || [];
  const productColors = productData.colors || [];
  const productSizes = productData.sizes || [];
  const productRetailers = productData.retailers || [];
  
  const bestPrice = productRetailers.length > 0 
    ? productRetailers.reduce((best, current) => 
        parseFloat(current.price) < parseFloat(best.price) ? current : best
      )
    : { 
        price: productData.price || "0", 
        originalPrice: null, 
        isOnSale: false, 
        retailer: { name: "", url: "" },
        id: "default",
        url: "",
        inStock: true
      };
  
  const hasDiscount = bestPrice.isOnSale && bestPrice.originalPrice;
  const relatedProductsFiltered = (relatedProducts as ProductWithDetails[])
    .filter(p => p.id !== productData.id)
    .slice(0, 4);

  const handleWishlistToggle = () => {
    if (productData) {
      toggleWishlist(productData.id);
    }
  };

  const handlePriceAlert = () => {
    toast({
      title: "Price Alert Set",
      description: `You'll be notified when the price drops for ${productData.name}`,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600 mb-4 sm:mb-8 overflow-x-auto">
          <Link href="/" className="hover:text-premium-gold">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-premium-gold">Products</Link>
          <span>/</span>
          <Link href={`/products?categoryIds=${productData.categoryId}`} className="hover:text-premium-gold">
            {productData.category.name}
          </Link>
          <span>/</span>
          <span className="text-gray-900">{productData.name}</span>
        </nav>

        {/* Back Button */}
        <Link href="/products">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
              <img
                src={productImages[selectedImage] || productImages[0] || productData.image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3"}
                alt={productData.name}
                className="w-full h-full object-cover"
              />
              
              {/* Image Navigation */}
              {productImages.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                    onClick={() => setSelectedImage(Math.max(0, selectedImage - 1))}
                    disabled={selectedImage === 0}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                    onClick={() => setSelectedImage(Math.min(productImages.length - 1, selectedImage + 1))}
                    disabled={selectedImage === productImages.length - 1}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {hasDiscount && (
                  <Badge className="bg-premium-gold text-luxury-black">
                    -{Math.round((1 - parseFloat(bestPrice.price) / parseFloat(bestPrice.originalPrice!)) * 100)}% OFF
                  </Badge>
                )}
                {productData.isNew && (
                  <Badge variant="destructive">New In</Badge>
                )}
                {productData.isTrending && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">Trending</Badge>
                )}
              </div>
            </div>

            {/* Thumbnail Images */}
            {productImages.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-premium-gold' : 'border-gray-200'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${productData.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Brand and Rating */}
            <div className="flex items-center justify-between">
              <Link href={`/products?brandIds=${productData.brandId}`}>
                <Badge variant="outline" className="text-sm font-medium hover:bg-gray-100 cursor-pointer">
                  {productData.brand.name}
                </Badge>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="ml-1 text-sm font-medium">{productData.rating}</span>
                </div>
                <span className="text-sm text-gray-500">({productData.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Product Name */}
            <h1 className="text-3xl font-playfair font-bold text-gray-900">
              {productData.name}
            </h1>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <span className="text-3xl font-bold text-gray-900">
                  ${bestPrice.price}
                </span>
                {hasDiscount && (
                  <span className="text-xl text-gray-500 line-through">
                    ${bestPrice.originalPrice}
                  </span>
                )}
                {parseFloat(productData.minPrice) === parseFloat(bestPrice.price) && (
                  <Badge className="bg-green-100 text-green-800">Best Price</Badge>
                )}
              </div>
              <p className="text-sm text-gray-600">
                Price comparison across {productRetailers.length} retailers
              </p>
            </div>

            {/* Description */}
            {productData.description && (
              <div>
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">{productData.description}</p>
              </div>
            )}

            {/* Colors */}
            {productColors.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Color</h3>
                <div className="flex flex-wrap gap-2">
                  {productColors.map((color) => (
                    <Button
                      key={color}
                      variant={selectedColor === color ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedColor(color)}
                      className="min-w-[80px]"
                    >
                      {color}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {productSizes.length > 0 && productSizes[0] !== "One Size" && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {productSizes.map((size) => (
                    <Button
                      key={size}
                      variant={selectedSize === size ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedSize(size)}
                      className="min-w-[60px]"
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Quantity</h3>
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <span className="font-semibold text-lg w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={quantity >= 10}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Add to Cart and Buy Now Buttons */}
            <div className="space-y-3">
              <Button
                className="w-full h-12 text-lg bg-premium-gold hover:bg-premium-gold/90 text-white"
                onClick={() => {
                  if (!selectedColor && productColors.length > 0) {
                    toast({
                      title: "Please select a color",
                      variant: "destructive"
                    });
                    return;
                  }
                  if (!selectedSize && productSizes.length > 0 && productSizes[0] !== "One Size") {
                    toast({
                      title: "Please select a size",
                      variant: "destructive"
                    });
                    return;
                  }
                  addToCart({
                    productId: String(productData.id),
                    name: productData.name,
                    brand: productData.brand.name,
                    price: parseFloat(bestPrice.price),
                    image: productImages[0] || productData.image || "",
                    quantity: quantity,
                    size: selectedSize || productSizes[0] || "",
                    color: selectedColor || productColors[0] || ""
                  });
                }}
              >
                Add to Cart
              </Button>
              <Button
                className="w-full h-12 text-lg"
                variant="outline"
                onClick={() => {
                  if (!selectedColor && productColors.length > 0) {
                    toast({
                      title: "Please select a color",
                      variant: "destructive"
                    });
                    return;
                  }
                  if (!selectedSize && productSizes.length > 0 && productSizes[0] !== "One Size") {
                    toast({
                      title: "Please select a size",
                      variant: "destructive"
                    });
                    return;
                  }
                  addToCart({
                    productId: String(productData.id),
                    name: productData.name,
                    brand: productData.brand.name,
                    price: parseFloat(bestPrice.price),
                    image: productImages[0] || productData.image || "",
                    quantity: quantity,
                    size: selectedSize || productSizes[0] || "",
                    color: selectedColor || productColors[0] || ""
                  });
                  window.location.href = "/checkout";
                }}
              >
                Buy Now
              </Button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                onClick={handleWishlistToggle}
                variant={isInWishlist(productData.id) ? "default" : "outline"}
                className="flex-1"
              >
                <Heart className={`h-4 w-4 mr-2 ${isInWishlist(productData.id) ? 'fill-current' : ''}`} />
                {isInWishlist(productData.id) ? 'Wishlisted' : 'Add to Wishlist'}
              </Button>
              <Button onClick={handlePriceAlert} variant="outline" className="flex-1 sm:flex-none">
                <Bell className="h-4 w-4 mr-2" />
                Price Alert
              </Button>
              <Button variant="outline" size="icon" className="flex-none">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 sm:pt-6 border-t">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-premium-gold" />
                <span>Authenticity Guaranteed</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Truck className="h-4 w-4 text-premium-gold" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <TrendingDown className="h-4 w-4 text-premium-gold" />
                <span>Price Tracking</span>
              </div>
            </div>
          </div>
        </div>

        {/* Retailer Comparison */}
        <div className="mt-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Store className="h-5 w-5 mr-2" />
                Price Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Retailer</th>
                      <th className="text-left py-3 px-4">Price</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productRetailers
                      .sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
                      .map((retailer, index) => (
                      <tr key={retailer.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="font-medium">{retailer.retailer.name}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold">${retailer.price}</span>
                            {retailer.isOnSale && retailer.originalPrice && (
                              <span className="text-sm text-gray-500 line-through">
                                ${retailer.originalPrice}
                              </span>
                            )}
                            {index === 0 && (
                              <Badge className="bg-green-100 text-green-800 text-xs">
                                Best Price
                              </Badge>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant={retailer.inStock ? "secondary" : "destructive"}>
                            {retailer.inStock ? "In Stock" : "Out of Stock"}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Button
                            size="sm"
                            className="bg-luxury-black text-white hover:bg-gray-800"
                            onClick={() => window.open(retailer.url, '_blank')}
                            disabled={!retailer.inStock}
                          >
                            Shop Now
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Related Products */}
        {relatedProductsFiltered.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-playfair font-bold text-gray-900">
                More from {productData.brand.name}
              </h2>
              <Link href={`/products?brandIds=${productData.brandId}`}>
                <Button variant="outline">View All</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProductsFiltered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
