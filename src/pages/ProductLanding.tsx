import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useParams, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Award, 
  ExternalLink, 
  CheckCircle, 
  XCircle,
  Star,
  Smartphone,
  Laptop,
  Headphones
} from "lucide-react";
import Navbar from "@/components/Navbar";

// Mock data for different categories
const productData = {
  "phones-under-10k": {
    title: "Top 5 Phones Under ₹10k – 2025 Picks",
    subtitle: "We compared 30+ budget phones to find the best 5",
    icon: <Smartphone className="h-6 w-6" />,
    products: [
      {
        id: 1,
        name: "Redmi 12C",
        badge: "Editor's Choice",
        badgeVariant: "default" as const,
        price: "₹8,999",
        image: "/api/placeholder/300/300",
        highlights: ["MediaTek Helio G85", "50MP AI Camera", "5000mAh Battery"],
        pros: ["Great performance for price", "Excellent camera quality", "Long battery life"],
        cons: ["Plastic build", "No fast charging"],
        quote: "Best budget phone with flagship features under ₹9K.",
        rating: 4.5,
        amazonLink: "#",
        flipkartLink: "#"
      },
      {
        id: 2,
        name: "Realme C55",
        badge: "Best Value",
        badgeVariant: "secondary" as const,
        price: "₹9,999",
        image: "/api/placeholder/300/300",
        highlights: ["MediaTek Helio G88", "64MP Camera", "33W Fast Charging"],
        pros: ["Fast charging support", "Good display quality", "Reliable performance"],
        cons: ["Limited storage", "Average low-light camera"],
        quote: "Perfect balance of features and affordability.",
        rating: 4.2,
        amazonLink: "#",
        flipkartLink: "#"
      },
      {
        id: 3,
        name: "Samsung Galaxy M04",
        badge: "Most Reliable",
        badgeVariant: "outline" as const,
        price: "₹7,999",
        image: "/api/placeholder/300/300",
        highlights: ["MediaTek Helio P35", "13MP Dual Camera", "5000mAh Battery"],
        pros: ["Samsung reliability", "Clean UI", "Good build quality"],
        cons: ["Slower processor", "Limited RAM"],
        quote: "Trusted Samsung quality at budget price.",
        rating: 4.0,
        amazonLink: "#",
        flipkartLink: "#"
      },
      {
        id: 4,
        name: "Poco C50",
        badge: "Gaming Focus",
        badgeVariant: "destructive" as const,
        price: "₹6,999",
        image: "/api/placeholder/300/300",
        highlights: ["MediaTek Helio A22", "8MP Camera", "5000mAh Battery"],
        pros: ["Affordable price", "Decent gaming", "Good battery"],
        cons: ["Basic camera", "Limited features"],
        quote: "Best entry-level phone for basic gaming.",
        rating: 3.8,
        amazonLink: "#",
        flipkartLink: "#"
      },
      {
        id: 5,
        name: "Infinix Hot 20i",
        badge: "Best Design",
        badgeVariant: "outline" as const,
        price: "₹8,499",
        image: "/api/placeholder/300/300",
        highlights: ["MediaTek Helio A22", "48MP Camera", "4000mAh Battery"],
        pros: ["Attractive design", "Good camera app", "Lightweight"],
        cons: ["Average performance", "Smaller battery"],
        quote: "Most stylish phone in budget category.",
        rating: 4.1,
        amazonLink: "#",
        flipkartLink: "#"
      }
    ]
  }
};

const ProductLanding = () => {
  const { category } = useParams<{ category: string }>();
  const data = productData[category as keyof typeof productData];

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
              {data.icon}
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
          {data.products.map((product, index) => (
            <Card key={product.id} className="overflow-hidden bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-smooth">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{product.name}</h3>
                      <div className="flex items-center mt-2">
                        <Badge variant={product.badgeVariant} className="mr-3">
                          <Award className="h-3 w-3 mr-1" />
                          {product.badge}
                        </Badge>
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
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">{product.price}</div>
                    <Button size="sm" variant="hero" className="mt-2">
                      Get Best Deal
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="grid md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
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
                    <div className="mt-3 flex gap-3">
                      <Button variant="secondary" className="flex-1" asChild>
                        <Link to={`/compare?category=${category}`}>
                          Compare Prices
                        </Link>
                      </Button>
                      <Button variant="secondary" className="flex-1" asChild>
                        <Link to={`/compare?category=${category}`}>
                          Full Specs
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductLanding;