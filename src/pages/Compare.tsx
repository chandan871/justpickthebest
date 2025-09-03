import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, X, ExternalLink, TrendingDown, Star, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Mock data for demonstration - in real app this would come from API/database
const mockProducts = {
  "phones-under-10k": [
    {
      id: "redmi-note-13",
      name: "Redmi Note 13",
      image: "/placeholder.svg",
      specs: {
        camera: "50MP + 8MP + 2MP",
        ram: "6GB",
        storage: "128GB",
        battery: "5000mAh",
        display: "6.67\" AMOLED",
        processor: "Snapdragon 685"
      },
      prices: {
        amazon: { price: 8999, link: "#", available: true },
        flipkart: { price: 9199, link: "#", available: true },
        reliance: { price: 9299, link: "#", available: false },
        croma: { price: 9499, link: "#", available: true }
      }
    },
    {
      id: "realme-narzo-70",
      name: "Realme Narzo 70",
      image: "/placeholder.svg",
      specs: {
        camera: "50MP + 2MP",
        ram: "6GB",
        storage: "128GB",
        battery: "5000mAh",
        display: "6.7\" IPS LCD",
        processor: "Dimensity 7050"
      },
      prices: {
        amazon: { price: 9299, link: "#", available: true },
        flipkart: { price: 9099, link: "#", available: true },
        reliance: { price: 9399, link: "#", available: true },
        croma: { price: 9599, link: "#", available: false }
      }
    },
    {
      id: "samsung-galaxy-m15",
      name: "Samsung Galaxy M15",
      image: "/placeholder.svg",
      specs: {
        camera: "50MP + 5MP + 2MP",
        ram: "4GB",
        storage: "128GB",
        battery: "6000mAh",
        display: "6.5\" Super AMOLED",
        processor: "Dimensity 6100+"
      },
      prices: {
        amazon: { price: 9799, link: "#", available: true },
        flipkart: { price: 9999, link: "#", available: true },
        reliance: { price: 10199, link: "#", available: true },
        croma: { price: 10299, link: "#", available: true }
      }
    }
  ]
};

const allProducts = [
  ...mockProducts["phones-under-10k"],
  // Add more products from other categories
];

const storeInfo = {
  amazon: { name: "Amazon", color: "bg-orange-500" },
  flipkart: { name: "Flipkart", color: "bg-blue-500" },
  reliance: { name: "Reliance Digital", color: "bg-red-500" },
  croma: { name: "Croma", color: "bg-green-500" }
};

export default function Compare() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedProducts, setSelectedProducts] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  
  // Check if user came from product landing page
  const fromProductLanding = searchParams.get("from") === "product-landing";
  const sourceCategory = searchParams.get("category");

  useEffect(() => {
    // Pre-fill products based on category
    const category = searchParams.get("category");
    if (category && mockProducts[category as keyof typeof mockProducts]) {
      const categoryProducts = mockProducts[category as keyof typeof mockProducts];
      setSelectedProducts(categoryProducts.slice(0, 3));
    }
  }, [searchParams]);

  useEffect(() => {
    if (searchTerm) {
      const results = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !selectedProducts.find(p => p.id === product.id)
      );
      setSearchResults(results);
      setShowSearch(true);
    } else {
      setShowSearch(false);
      setSearchResults([]);
    }
  }, [searchTerm, selectedProducts]);

  const addProduct = (product: any) => {
    if (selectedProducts.length < 4 && !selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts([...selectedProducts, product]);
      setSearchTerm("");
    }
  };

  const removeProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
  };

  const getBestPrice = (prices: any) => {
    const availablePrices = Object.entries(prices)
      .filter(([_, info]: [string, any]) => info.available)
      .map(([store, info]: [string, any]) => ({ store, ...info }));
    
    return availablePrices.reduce((best, current) => 
      current.price < best.price ? current : best
    );
  };

  const category = searchParams.get("category");
  const categoryTitle = category ? category.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase()) : "";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          {/* Back Navigation */}
          {fromProductLanding && sourceCategory ? (
            <Link 
              to={`/products/${sourceCategory}`} 
              className="inline-flex items-center text-primary hover:text-primary-glow mb-6 transition-colors duration-300"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to {sourceCategory.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
            </Link>
          ) : (
            <Link 
              to="/" 
              className="inline-flex items-center text-primary hover:text-primary-glow mb-6 transition-colors duration-300"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          )}
          
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              {categoryTitle ? `Compare ${categoryTitle}` : "Compare Products"}
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Compare specifications, prices, and find the best deals across multiple stores. 
              Get instant price comparison and detailed spec analysis.
            </p>
          </div>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search & Add Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Input
                placeholder="Search for products to compare..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              
              {showSearch && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-background border rounded-md mt-1 z-10 max-h-60 overflow-y-auto">
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      className="p-3 hover:bg-accent cursor-pointer border-b last:border-b-0"
                      onClick={() => addProduct(product)}
                    >
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Starting from ₹{Math.min(...Object.values(product.prices).filter((p: any) => p.available).map((p: any) => p.price))}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {selectedProducts.length < 4 && (
              <p className="text-sm text-muted-foreground mt-2">
                You can compare up to 4 products. {4 - selectedProducts.length} slots remaining.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Selected Products */}
        {selectedProducts.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Selected Products ({selectedProducts.length}/4)</h3>
            <div className="flex flex-wrap gap-2">
              {selectedProducts.map((product) => (
                <Badge key={product.id} variant="secondary" className="px-3 py-1">
                  {product.name}
                  <button
                    onClick={() => removeProduct(product.id)}
                    className="ml-2 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Comparison Tables */}
        {selectedProducts.length > 0 && (
          <Tabs defaultValue="price" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="price">Price Comparison</TabsTrigger>
              <TabsTrigger value="specs">Full Specifications</TabsTrigger>
            </TabsList>
            
            <TabsContent value="price" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingDown className="h-5 w-5" />
                    Price Comparison Across Stores
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-1/4">Product</TableHead>
                          {Object.entries(storeInfo).map(([key, store]) => (
                            <TableHead key={key} className="text-center">{store.name}</TableHead>
                          ))}
                          <TableHead className="text-center">Best Deal</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedProducts.map((product) => {
                          const bestPrice = getBestPrice(product.prices);
                          return (
                            <TableRow key={product.id}>
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                                  <div>
                                    <p className="font-medium">{product.name}</p>
                                    <p className="text-sm text-muted-foreground">{product.specs.ram} RAM</p>
                                  </div>
                                </div>
                              </TableCell>
                              {Object.entries(storeInfo).map(([storeKey, store]) => {
                                const storePrice = product.prices[storeKey];
                                return (
                                  <TableCell key={storeKey} className="text-center">
                                    {storePrice.available ? (
                                      <div className="space-y-2">
                                        <p className={cn(
                                          "font-semibold",
                                          storePrice.price === bestPrice.price ? "text-green-600" : ""
                                        )}>
                                          ₹{storePrice.price.toLocaleString()}
                                        </p>
                                        <Button
                                          size="sm"
                                          variant={storePrice.price === bestPrice.price ? "default" : "outline"}
                                          className="w-full"
                                          asChild
                                        >
                                          <a href={storePrice.link} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="h-3 w-3 mr-1" />
                                            Buy Now
                                          </a>
                                        </Button>
                                      </div>
                                    ) : (
                                      <p className="text-muted-foreground">Out of Stock</p>
                                    )}
                                  </TableCell>
                                );
                              })}
                              <TableCell className="text-center">
                                <div className="space-y-2">
                                  <div className="flex items-center justify-center gap-1">
                                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                    <span className="text-green-600 font-bold">₹{bestPrice.price.toLocaleString()}</span>
                                  </div>
                                  <Badge variant="secondary" className="text-xs">
                                    {storeInfo[bestPrice.store as keyof typeof storeInfo].name}
                                  </Badge>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="specs" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Specifications Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-1/4">Specification</TableHead>
                          {selectedProducts.map((product) => (
                            <TableHead key={product.id} className="text-center min-w-48">
                              <div className="space-y-2">
                                <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded mx-auto" />
                                <p className="font-medium">{product.name}</p>
                              </div>
                            </TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {Object.entries(selectedProducts[0]?.specs || {}).map(([specKey, _]) => (
                          <TableRow key={specKey}>
                            <TableCell className="font-medium capitalize">
                              {specKey.replace(/([A-Z])/g, ' $1').trim()}
                            </TableCell>
                            {selectedProducts.map((product) => (
                              <TableCell key={product.id} className="text-center">
                                {product.specs[specKey]}
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}

        {selectedProducts.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Start Your Comparison</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Search and add products above to begin comparing specifications and prices across multiple stores.
              </p>
              {category && (
                <p className="text-sm text-muted-foreground">
                  Products from "{categoryTitle}" will be auto-loaded shortly.
                </p>
              )}
            </CardContent>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}