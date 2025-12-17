import { useState, useEffect } from "react";
import { useLocation, useSearchParams, useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, X, ExternalLink, TrendingDown, Star, ArrowLeft, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Store configuration


interface PriceInfo {
  price: string;
  link: string;
  available: boolean;
  lastChecked: string;
}

interface Product {
  id: number;
  name: string;
  image: string;
  comparePrice: {
    [key: string]: PriceInfo;
  };
  [key: string]: any;
}

export default function Compare() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const { product: stateProduct, title: stateTitle } = location.state || {};

  // Wrap single product in array for compatibility with existing loop
  const products: Product[] = stateProduct ? [stateProduct] : [];

  // Check if user came from product landing page
  const fromProductLanding = searchParams.get("from") === "product-landing";
  const sourceUrl = searchParams.get("url");

  // Derive store keys from the first product if available
  const storeKeys = products.length > 0
    ? Object.keys(products[0].comparePrice || {})
    : [];

  const parsePrice = (priceStr: string | number) => {
    if (!priceStr || priceStr === "Price not found") return Infinity;
    const str = String(priceStr);
    return parseInt(str.replace(/[^0-9]/g, ''));
  };

  const getBestPrice = (prices: { [key: string]: PriceInfo }) => {
    const availablePrices = Object.entries(prices)
      .filter(([_, info]) => info.available && info.price !== "Price not found")
      .map(([store, info]) => ({
        store,
        ...info,
        parsedPrice: parsePrice(info.price)
      }));

    if (availablePrices.length === 0) return null;

    return availablePrices.reduce((best, current) =>
      current.parsedPrice < best.parsedPrice ? current : best
    );
  };

  const url = searchParams.get("url");
  const pageTitle = url ? url.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase()) : "";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          {/* Back Navigation */}
          {fromProductLanding && sourceUrl ? (
            <Link
              to={`/products/${sourceUrl}`}
              className="inline-flex items-center text-primary hover:text-primary-glow mb-6 transition-colors duration-300"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to {sourceUrl.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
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
              {stateTitle ? `Compare and get the Best price for ${stateTitle}` : "Compare Products"}
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Compare specifications, prices, and find the best deals across multiple stores.
              Get instant price comparison and detailed spec analysis.
            </p>
          </div>
        </div>

        {/* Comparison Tables */}
        {products.length > 0 ? (
          <Tabs defaultValue="price" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="price">Price Comparison</TabsTrigger>
              <TabsTrigger value="deals">Deals</TabsTrigger>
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
                          {storeKeys.map((key) => (
                            <TableHead key={key} className="text-center capitalize">{key}</TableHead>
                          ))}
                          <TableHead className="text-center">Best Deal</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {products.map((product) => {
                          const bestPrice = getBestPrice(product.comparePrice || {});
                          return (
                            <TableRow key={product.id}>
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                                  <div>
                                    <p className="font-medium">{product.name}</p>
                                    <p className="text-sm text-muted-foreground">{product.fullSpecs?.ram || product.fullSpecs?.storage || ''}</p>
                                  </div>
                                </div>
                              </TableCell>
                              {storeKeys.map((storeKey) => {
                                const storePrice = product.comparePrice?.[storeKey] || { available: false };
                                const isBestPrice = bestPrice && storePrice.price === bestPrice.price && storePrice.available;

                                return (
                                  <TableCell key={storeKey} className="text-center">
                                    {storePrice.available && storePrice.price !== "Price not found" ? (
                                      <div className="space-y-2">
                                        <p className={cn(
                                          "font-semibold",
                                          isBestPrice ? "text-green-600" : ""
                                        )}>
                                          {storePrice.price}
                                        </p>
                                        <Button
                                          size="sm"
                                          variant={isBestPrice ? "default" : "outline"}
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
                                {bestPrice ? (
                                  <div className="space-y-2">
                                    <div className="flex items-center justify-center gap-1">
                                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                      <span className="text-green-600 font-bold">{bestPrice.price}</span>
                                    </div>
                                    <Link to={bestPrice.link} target="_blank" className="inline-block">
                                      <Badge variant="secondary" className="text-xs hover:bg-secondary/80 cursor-pointer capitalize">
                                        {bestPrice.store}
                                      </Badge>
                                    </Link>
                                  </div>
                                ) : (
                                  <span className="text-muted-foreground text-sm">No deals</span>
                                )}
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

            <TabsContent value="deals" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Deals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <p className="text-muted-foreground text-lg">No deals found for now</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        ) : (
          <Card className="text-center py-16 bg-gradient-card border-none shadow-lg">
            <CardContent className="space-y-8">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-primary/10 rounded-full">
                  <TrendingDown className="h-12 w-12 text-primary" />
                </div>
              </div>

              <div className="space-y-4 max-w-lg mx-auto">
                <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Start Comparing
                </h3>
                <p className="text-xl text-muted-foreground">
                  Compare prices of your selected product across trusted stores
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Button size="lg" variant="default" asChild className="px-8">
                  <a href="/#popular-categories">
                    <Smartphone className="mr-2 h-5 w-5" />
                    Browse Popular Category
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild className="px-8">
                  <Link to="/categories">
                    Browse Categories
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}