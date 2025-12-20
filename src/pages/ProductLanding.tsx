import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Award,
  ExternalLink,
  CheckCircle,
  XCircle,
  Star,
  Smartphone,
  Laptop,
  Headphones,
  ChevronDown,
  ChevronUp,
  Info,
  Eye,
  EyeOff,
  ShoppingCart
} from "lucide-react";

import Navbar from "@/components/Navbar";
import CategoryCard from "@/components/CategoryCard";
import Footer from "@/components/Footer";

// Function to get category icon
const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "phones":
      return <Smartphone className="h-6 w-6" />;
    case "laptops":
      return <Laptop className="h-6 w-6" />;
    case "headphones":
      return <Headphones className="h-6 w-6" />;
    default:
      return <Smartphone className="h-6 w-6" />;
  }
};

interface ProductSpec {
  display: string;
  processor: string;
  ram: string;
  storage: string;
  camera: string;
  frontCamera: string;
  battery: string;
  os: string;
  weight: string;
}

interface Product {
  id: number;
  name: string;
  badge: string;
  badgeVariant: 'default' | 'secondary' | 'outline' | 'destructive';
  price: string;
  image: string;
  highlights: string[];
  pros: string[];
  cons: string[];
  quote: string;
  rating: number;
  amazonLink: string;
  flipkartLink: string;
  whyEditorChoice?: string;
  fullSpecs: ProductSpec;
  comparePrice?: {
    id: string;
    name: string;
    image: string;
    specs: {
      camera: string;
      ram: string;
      storage: string;
      battery: string;
      display: string;
      processor: string;
    };
    prices: {
      amazon: { price: number; link: string; available: boolean };
      flipkart: { price: number; link: string; available: boolean };
      reliance: { price: number; link: string; available: boolean };
      croma: { price: number; link: string; available: boolean };
    };
  };
}

interface Category {
  title: string;
  subtitle: string;
  category: string;
  icon: string;
  faqs: Array<{ question: string; answer: string }>;
  products: Product[];
}

interface ProductData {
  [key: string]: Category;
}

const ProductLanding = () => {
  const { url } = useParams<{ url: string }>();
  const [productData, setProductData] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showNext5, setShowNext5] = useState(false);
  const [showKnowWhy, setShowKnowWhy] = useState<{ [key: number]: boolean }>({});
  const [showComparisonTable, setShowComparisonTable] = useState(false);
  const [showNext5InComparison, setShowNext5InComparison] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://cdn.jsdelivr.net/gh/chandan871/products-api/products.json');

        if (!response.ok) {
          throw new Error('Failed to fetch product data');
        }

        const data = await response.json();
        // Transform the image paths to include /src prefix
        Object.keys(data).forEach(key => {
          data[key].products = data[key].products.map(product => ({
            ...product,
            image:
              product.image.startsWith('http://') || product.image.startsWith('https://')
                ? product.image
                : `/src${product.image}`
          }));
        });
        console.log('Loaded product data:', data);
        setProductData(data);
      } catch (error) {
        console.error('Error loading product data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const data = url && productData ? productData[url] : null;

  // Dynamic SEO - Update document title and meta description
  useEffect(() => {
    if (data) {
      // Update document title with SEO-optimized pattern
      const pageTitle = `${data.title} – Top 5 & Top 10 Picks (2025) | JustPickTheBest`;
      document.title = pageTitle;

      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      const descriptionContent = `${data.subtitle}. Compare specs, prices & find the best deals on Amazon & Flipkart. Updated for 2025.`;
      if (metaDescription) {
        metaDescription.setAttribute('content', descriptionContent);
      }

      // Update Open Graph tags for social sharing
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', pageTitle);
      }
      if (ogDescription) {
        ogDescription.setAttribute('content', descriptionContent);
      }
    }

    // Cleanup - restore default title when leaving the page
    return () => {
      document.title = 'JustPickTheBest – Top 5 & Top 10 Product Picks in India';
    };
  }, [data]);

  // Get FAQs from product data
  const getFAQs = () => {
    return data?.faqs || [];
  };

  const toggleKnowWhy = (productId: number) => {
    setShowKnowWhy(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const top5Products = data?.products.slice(0, 5) || [];
  const next5Products = data?.products.slice(5, 10) || [];
  const displayedProducts = showNext5 ? data?.products || [] : top5Products;

  // Related categories for mobile phones
  const relatedCategories = [
    {
      title: "Best Gaming Phones",
      description: "High-performance phones for mobile gaming",
      highlight: "120Hz Display",
      url: "best-gaming-phones-under-20000",
      gradient: "from-purple-600 via-blue-600 to-cyan-500"
    },
    {
      title: "Best Camera Phones",
      description: "Photography-focused smartphones",
      highlight: "64MP+ Camera",
      url: "best-camera-phones-under-15000",
      gradient: "from-emerald-600 via-teal-600 to-cyan-500"
    },
    {
      title: "5G Phones Under ₹15K",
      description: "Future-ready connectivity",
      highlight: "5G Ready",
      url: "best-5g-phones-under-15000",
      gradient: "from-amber-600 via-orange-600 to-red-500"
    },
    {
      title: "Long Battery Phones",
      description: "All-day battery life champions",
      highlight: "5000mAh+",
      url: "best-battery-phones",
      gradient: "from-green-600 via-emerald-600 to-teal-500"
    },
    {
      title: "Fast Charging Phones",
      description: "Quick charging technology",
      highlight: "33W+ Charging",
      url: "best-fast-charging-phones",
      gradient: "from-blue-600 via-indigo-600 to-purple-500"
    },
    {
      title: "Lightweight Phones",
      description: "Comfortable and portable designs",
      highlight: "Under 180g",
      url: "best-lightweight-phones",
      gradient: "from-pink-600 via-rose-600 to-red-500"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-3 text-lg">Loading products...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Category not found</h1>
          <Link to="/">
            <Button variant="hero">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-card border-b border-border">
        <div className="container mx-auto px-4 py-16">
          <Link to="/" className="inline-flex items-center text-primary hover:text-primary-glow mb-6 transition-colors duration-smooth">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>

          <div className="flex items-center mb-4">
            <div className="p-3 bg-primary/20 rounded-lg mr-4">
              {getCategoryIcon(data.category)}
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
                {data.title}
              </h1>
              <p className="text-xl text-muted-foreground">{data.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8">
          {displayedProducts.map((product, index) => (
            <Card key={product.id} className="overflow-hidden bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-smooth">
              <CardHeader className="pb-4">
                {/* Mobile Image - Shows first on mobile */}
                <div className="block sm:hidden mb-4">
                  <div className="flex justify-center">
                    <div className="w-48 h-48 bg-gradient-subtle rounded-lg flex items-center justify-center overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain hover:scale-105 transition-transform duration-smooth"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex items-center flex-1 min-w-0">
                    <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 text-lg flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground truncate">{product.name}</h3>
                      <div className="flex flex-wrap items-center mt-2 gap-2">
                        <Badge variant={product.badgeVariant} className="flex items-center">
                          <Award className="h-3 w-3 mr-1" />
                          {product.badge}
                        </Badge>
                        {product.badge === "Editor's Choice" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleKnowWhy(product.id)}
                            className="p-1 h-auto text-xs text-primary hover:text-primary-glow"
                          >
                            <Info className="h-3 w-3 mr-1" />
                            Know Why
                          </Button>
                        )}
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-warning fill-current' : 'text-muted-foreground'}`}
                            />
                          ))}
                          <span className="ml-2 text-sm text-muted-foreground">({product.rating})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-center sm:items-end flex-shrink-0">
                    <div className="text-2xl md:text-3xl font-bold text-primary">{product.price}</div>
                    <Button size="sm" variant="hero" className="mt-2 w-full sm:w-auto">
                      Get Best Deal
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Desktop Image - Hidden on mobile */}
                <div className="hidden sm:flex justify-center lg:justify-start">
                  <div className="w-48 h-48 md:w-56 md:h-56 lg:w-full lg:h-64 bg-gradient-subtle rounded-lg flex items-center justify-center overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain hover:scale-105 transition-transform duration-smooth"
                    />
                  </div>
                </div>

                {/* Left Column - Product Details */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Highlights */}
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-foreground">Highlights</h4>
                    <ul className="space-y-2">
                      {product.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-success mr-2" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Know Why Explanation */}
                  {product.badge === "Editor's Choice" && showKnowWhy[product.id] && (
                    <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                      <p className="text-sm text-foreground">{product.whyEditorChoice}</p>
                    </div>
                  )}

                  {/* Quote */}
                  <div className="bg-muted/50 p-4 rounded-lg border-l-4 border-primary">
                    <p className="italic text-foreground font-medium">"{product.quote}"</p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Pros & Cons */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-lg mb-3 text-success">✅ Pros</h4>
                      <ul className="space-y-2">
                        {product.pros.map((pro, i) => (
                          <li key={i} className="flex items-start text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-success mr-2 mt-0.5 flex-shrink-0" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-lg mb-3 text-destructive">❌ Cons</h4>
                      <ul className="space-y-2">
                        {product.cons.map((con, i) => (
                          <li key={i} className="flex items-start text-sm text-muted-foreground">
                            <XCircle className="h-4 w-4 text-destructive mr-2 mt-0.5 flex-shrink-0" />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Separator />

                  {/* Purchase Links */}
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-foreground">💰 Best Price: {product.price}</h4>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button variant="outline" className="flex-1" asChild>
                        <a href={product.amazonLink} target="_blank" rel="noopener noreferrer">
                          View Deal on Amazon
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="outline" className="flex-1" asChild>
                        <a href={product.flipkartLink} target="_blank" rel="noopener noreferrer">
                          View Deal on Flipkart
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                    <div className="mt-3 flex flex-col sm:flex-row gap-3">
                      <Button variant="secondary" className="flex-1" asChild>
                        <Link
                          to={`/compare?url=${url}&from=product-landing`}
                          state={{ product: product, title: product.name }}
                        >
                          Compare Prices
                        </Link>
                      </Button>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="secondary" className="flex-1">
                            Full Specs
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>{product.name} - Full Specifications</DialogTitle>
                          </DialogHeader>
                          <div className="grid gap-4">
                            {Object.entries(product.fullSpecs).map(([key, value]) => (
                              <div key={key} className="flex justify-between items-center py-2 border-b border-border/50">
                                <span className="font-medium capitalize text-foreground">
                                  {key.replace(/([A-Z])/g, ' $1').trim()}
                                </span>
                                <span className="text-muted-foreground">{value.toString()}</span>
                              </div>
                            ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Show/Hide Next 5 Devices Button */}
        {next5Products.length > 0 && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowNext5(!showNext5)}
              className="px-8"
            >
              {showNext5 ? (
                <>
                  <EyeOff className="mr-2 h-4 w-4" />
                  Hide Next 5 Phones (Ranked #6-10)
                </>
              ) : (
                <>
                  <Eye className="mr-2 h-4 w-4" />
                  Show Next 5 Phones (Ranked #6-10)
                </>
              )}
            </Button>
          </div>
        )}

        {/* Full Specs Comparison Table */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">Full Specs Comparison</h2>
            <Button
              variant="hero"
              onClick={() => setShowComparisonTable(!showComparisonTable)}
            >
              {showComparisonTable ? (
                <>
                  <ChevronUp className="mr-2 h-4 w-4" />
                  Hide Comparison
                </>
              ) : (
                <>
                  <ChevronDown className="mr-2 h-4 w-4" />
                  Show Comparison
                </>
              )}
            </Button>
          </div>

          <Collapsible open={showComparisonTable} onOpenChange={setShowComparisonTable}>
            <CollapsibleContent>
              <div className="overflow-x-auto">
                <Table className="w-full">
                  <TableHeader>
                    <TableRow className="border-border/50">
                      <TableHead className="text-foreground font-semibold min-w-[150px]">Phone</TableHead>
                      <TableHead className="text-foreground font-semibold min-w-[120px]">Camera</TableHead>
                      <TableHead className="text-foreground font-semibold min-w-[120px]">Display</TableHead>
                      <TableHead className="text-foreground font-semibold min-w-[100px]">Battery</TableHead>
                      <TableHead className="text-foreground font-semibold min-w-[100px]">Price</TableHead>
                      <TableHead className="text-foreground font-semibold min-w-[120px]">Deal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {top5Products.map((product, index) => (
                      <TableRow key={product.id} className="border-border/30">
                        <TableCell className="font-medium text-foreground">
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">#{index + 1}</Badge>
                            {product.name}
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{product.fullSpecs.camera}</TableCell>
                        <TableCell className="text-muted-foreground">{product.fullSpecs.display}</TableCell>
                        <TableCell className="text-muted-foreground">{product.fullSpecs.battery}</TableCell>
                        <TableCell className="font-semibold text-primary">{product.price}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="hero" size="sm">
                                <ShoppingCart className="mr-2 h-4 w-4" />
                                View Deal
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-background border border-border shadow-lg">
                              <DropdownMenuItem asChild>
                                <a href={product.amazonLink} target="_blank" rel="noopener noreferrer" className="flex items-center cursor-pointer">
                                  🛒 Amazon Deal
                                </a>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <a href={product.flipkartLink} target="_blank" rel="noopener noreferrer" className="flex items-center cursor-pointer">
                                  🛒 Flipkart Deal
                                </a>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}

                    {/* Next 5 Products in Comparison */}
                    {showNext5InComparison && next5Products.map((product, index) => (
                      <TableRow key={product.id} className="border-border/30">
                        <TableCell className="font-medium text-foreground">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">#{index + 6}</Badge>
                            {product.name}
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{product.fullSpecs.camera}</TableCell>
                        <TableCell className="text-muted-foreground">{product.fullSpecs.display}</TableCell>
                        <TableCell className="text-muted-foreground">{product.fullSpecs.battery}</TableCell>
                        <TableCell className="font-semibold text-primary">{product.price}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" size="sm">
                                <ShoppingCart className="mr-2 h-4 w-4" />
                                View Deal
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-background border border-border shadow-lg">
                              <DropdownMenuItem asChild>
                                <a href={product.amazonLink} target="_blank" rel="noopener noreferrer" className="flex items-center cursor-pointer">
                                  🛒 Amazon Deal
                                </a>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <a href={product.flipkartLink} target="_blank" rel="noopener noreferrer" className="flex items-center cursor-pointer">
                                  🛒 Flipkart Deal
                                </a>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Expand Next 5 in Comparison */}
              {next5Products.length > 0 && (
                <div className="text-center mt-6">
                  <Button
                    variant="secondary"
                    onClick={() => setShowNext5InComparison(!showNext5InComparison)}
                  >
                    {showNext5InComparison ? (
                      <>
                        <ChevronUp className="mr-2 h-4 w-4" />
                        Hide Next 5 (Ranked #6-10)
                      </>
                    ) : (
                      <>
                        <ChevronDown className="mr-2 h-4 w-4" />
                        Show Next 5 (Ranked #6-10)
                      </>
                    )}
                  </Button>
                </div>
              )}
            </CollapsibleContent>
          </Collapsible>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Common questions about {data.title.toLowerCase()}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {getFAQs().map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg bg-gradient-card px-6">
                <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* JSON-LD Schema for FAQ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": getFAQs().map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer
                }
              }))
            })
          }}
        />
      </section>

      {/* Related Categories Section */}
      <section className="bg-gradient-card border-t border-border">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Related Categories
            </h2>
            <p className="text-xl text-muted-foreground">
              Explore more phone categories that might interest you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedCategories.map((categoryItem, index) => (
              <Link to={`/products/${categoryItem.url}`} key={index}>
                <CategoryCard
                  title={categoryItem.title}
                  description={categoryItem.description}
                  highlight={categoryItem.highlight}
                  url={categoryItem.url}
                  gradient={categoryItem.gradient}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductLanding;