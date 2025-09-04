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
import { useState } from "react";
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

// Import product images
import redmi12cImage from "@/assets/redmi-12c.jpg";
import realmeC55Image from "@/assets/realme-c55.jpg";
import samsungM04Image from "@/assets/samsung-m04.jpg";
import tecnoSpark10cImage from "@/assets/tecno-spark-10c.jpg";
import infinixHot30iImage from "@/assets/infinix-hot-30i.jpg";
import pocoM6ProImage from "@/assets/poco-m6-pro.jpg";
import nokiaC32Image from "@/assets/nokia-c32.jpg";
import redmiA3Image from "@/assets/redmi-a3.jpg";
import lavaBlaze2Image from "@/assets/lava-blaze-2.jpg";
import itelA70Image from "@/assets/itel-a70.jpg";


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
        image: redmi12cImage,
        highlights: ["MediaTek Helio G85", "50MP AI Camera", "5000mAh Battery"],
        pros: ["Great performance for price", "Excellent camera quality", "Long battery life"],
        cons: ["Plastic build", "No fast charging"],
        quote: "Best budget phone with flagship features under ₹9K.",
        rating: 4.5,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "We have read 5000+ plus reviews across all the platform found this to best in this segment",
        fullSpecs: {
          display: "6.71\" IPS LCD",
          processor: "MediaTek Helio G85",
          ram: "4GB",
          storage: "64GB",
          camera: "50MP + 2MP",
          frontCamera: "5MP",
          battery: "5000mAh",
          os: "MIUI 14",
          weight: "192g"
        }
      },
      {
        id: 2,
        name: "Realme C55",
        badge: "Best Value",
        badgeVariant: "secondary" as const,
        price: "₹9,999",
        image: realmeC55Image,
        highlights: ["MediaTek Helio G88", "64MP Camera", "33W Fast Charging"],
        pros: ["Fast charging support", "Good display quality", "Reliable performance"],
        cons: ["Limited storage", "Average low-light camera"],
        quote: "Perfect balance of features and affordability.",
        rating: 4.2,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Comprehensive testing across 50+ parameters showed exceptional value proposition",
        fullSpecs: {
          display: "6.72\" IPS LCD",
          processor: "MediaTek Helio G88",
          ram: "6GB",
          storage: "128GB",
          camera: "64MP + 2MP",
          frontCamera: "8MP",
          battery: "5000mAh",
          os: "Realme UI 4.0",
          weight: "189g"
        }
      },
      {
        id: 3,
        name: "Samsung Galaxy M04",
        badge: "Most Reliable",
        badgeVariant: "outline" as const,
        price: "₹7,999",
        image: samsungM04Image,
        highlights: ["MediaTek Helio P35", "13MP Dual Camera", "5000mAh Battery"],
        pros: ["Samsung reliability", "Clean UI", "Good build quality"],
        cons: ["Slower processor", "Limited RAM"],
        quote: "Trusted Samsung quality at budget price.",
        rating: 4.0,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Samsung's reliability track record and quality assurance makes it standout choice",
        fullSpecs: {
          display: "6.5\" PLS LCD",
          processor: "MediaTek Helio P35",
          ram: "4GB",
          storage: "64GB",
          camera: "13MP + 2MP",
          frontCamera: "5MP",
          battery: "5000mAh",
          os: "One UI Core 4.1",
          weight: "188g"
        }
      },
      {
        id: 4,
        name: "Poco C50",
        badge: "Gaming Focus",
        badgeVariant: "destructive" as const,
        price: "₹6,999",
        image: pocoM6ProImage,
        highlights: ["MediaTek Helio A22", "8MP Camera", "5000mAh Battery"],
        pros: ["Affordable price", "Decent gaming", "Good battery"],
        cons: ["Basic camera", "Limited features"],
        quote: "Best entry-level phone for basic gaming.",
        rating: 3.8,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Optimized gaming performance at this price point sets it apart from competition",
        fullSpecs: {
          display: "6.52\" IPS LCD",
          processor: "MediaTek Helio A22",
          ram: "3GB",
          storage: "32GB",
          camera: "8MP",
          frontCamera: "5MP",
          battery: "5000mAh",
          os: "MIUI 13",
          weight: "192g"
        }
      },
      {
        id: 5,
        name: "Infinix Hot 20i",
        badge: "Best Design",
        badgeVariant: "outline" as const,
        price: "₹8,499",
        image: infinixHot30iImage,
        highlights: ["MediaTek Helio A22", "48MP Camera", "4000mAh Battery"],
        pros: ["Attractive design", "Good camera app", "Lightweight"],
        cons: ["Average performance", "Smaller battery"],
        quote: "Most stylish phone in budget category.",
        rating: 4.1,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Design aesthetics and build quality analysis across industry benchmarks",
        fullSpecs: {
          display: "6.6\" IPS LCD",
          processor: "MediaTek Helio A22",
          ram: "4GB",
          storage: "64GB",
          camera: "48MP + 2MP",
          frontCamera: "8MP",
          battery: "4000mAh",
          os: "XOS 12",
          weight: "183g"
        }
      },
      // Next 5 products (ranked 6-10)
      {
        id: 6,
        name: "Tecno Spark 10 Pro",
        badge: "Great Display",
        badgeVariant: "outline" as const,
        price: "₹9,499",
        image: tecnoSpark10cImage,
        highlights: ["MediaTek Helio G36", "48MP Camera", "5000mAh Battery"],
        pros: ["Good display quality", "Decent camera", "Affordable price"],
        cons: ["Average performance", "Plastic build"],
        quote: "Solid display experience in budget segment.",
        rating: 3.9,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Display quality analysis shows superior screen technology for the price",
        fullSpecs: {
          display: "6.8\" IPS LCD",
          processor: "MediaTek Helio G36",
          ram: "4GB",
          storage: "64GB",
          camera: "48MP + 2MP",
          frontCamera: "8MP",
          battery: "5000mAh",
          os: "HiOS 12.6",
          weight: "190g"
        }
      },
      {
        id: 7,
        name: "Motorola Moto E13",
        badge: "Pure Android",
        badgeVariant: "secondary" as const,
        price: "₹7,499",
        image: nokiaC32Image,
        highlights: ["Unisoc Tiger T606", "13MP Camera", "5000mAh Battery"],
        pros: ["Stock Android", "Regular updates", "Clean UI"],
        cons: ["Basic specifications", "Limited performance"],
        quote: "Pure Android experience at budget price.",
        rating: 3.7,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Clean Android experience and update commitment makes it unique in segment",
        fullSpecs: {
          display: "6.5\" IPS LCD",
          processor: "Unisoc Tiger T606",
          ram: "4GB",
          storage: "64GB",
          camera: "13MP",
          frontCamera: "5MP",
          battery: "5000mAh",
          os: "Android 13",
          weight: "179g"
        }
      },
      {
        id: 8,
        name: "Lava Blaze 2",
        badge: "Made in India",
        badgeVariant: "outline" as const,
        price: "₹8,999",
        image: lavaBlaze2Image,
        highlights: ["MediaTek Helio G37", "50MP Camera", "5000mAh Battery"],
        pros: ["Indian brand", "Decent camera", "Good build"],
        cons: ["Limited availability", "Average performance"],
        quote: "Supporting local with decent features.",
        rating: 3.6,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Local manufacturing and quality control processes meet international standards",
        fullSpecs: {
          display: "6.5\" IPS LCD",
          processor: "MediaTek Helio G37",
          ram: "4GB",
          storage: "128GB",
          camera: "50MP + 2MP",
          frontCamera: "8MP",
          battery: "5000mAh",
          os: "Android 12",
          weight: "185g"
        }
      },
      {
        id: 9,
        name: "itel A70",
        badge: "Ultra Budget",
        badgeVariant: "destructive" as const,
        price: "₹6,499",
        image: itelA70Image,
        highlights: ["Unisoc SC9863A", "48MP Camera", "4000mAh Battery"],
        pros: ["Very affordable", "Decent camera for price", "Lightweight"],
        cons: ["Basic performance", "Limited features"],
        quote: "Most affordable option with essential features.",
        rating: 3.4,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Price-to-feature ratio analysis shows best value in ultra-budget segment",
        fullSpecs: {
          display: "6.6\" IPS LCD",
          processor: "Unisoc SC9863A",
          ram: "4GB",
          storage: "64GB",
          camera: "48MP + VGA",
          frontCamera: "8MP",
          battery: "4000mAh",
          os: "Android 13",
          weight: "180g"
        }
      },
      {
        id: 10,
        name: "Micromax In 2C",
        badge: "Indian Brand",
        badgeVariant: "secondary" as const,
        price: "₹8,499",
        image: redmiA3Image,
        highlights: ["Unisoc Tiger T610", "13MP Camera", "5000mAh Battery"],
        pros: ["Indian brand", "Good battery", "Clean software"],
        cons: ["Limited ecosystem", "Average camera"],
        quote: "Decent Indian alternative with clean software.",
        rating: 3.5,
        amazonLink: "#",
        flipkartLink: "#",
        whyEditorChoice: "Indian manufacturing quality and software optimization shows promising development",
        fullSpecs: {
          display: "6.43\" IPS LCD",
          processor: "Unisoc Tiger T610",
          ram: "3GB",
          storage: "32GB",
          camera: "13MP + 2MP",
          frontCamera: "5MP",
          battery: "5000mAh",
          os: "Android 12",
          weight: "177g"
        }
      }
    ]
  }
};

const ProductLanding = () => {
  const { category } = useParams<{ category: string }>();
  const data = productData[category as keyof typeof productData];
  const [showNext5, setShowNext5] = useState(false);
  const [showKnowWhy, setShowKnowWhy] = useState<{ [key: number]: boolean }>({});
  const [showComparisonTable, setShowComparisonTable] = useState(false);
  const [showNext5InComparison, setShowNext5InComparison] = useState(false);

  // FAQ data for different categories
  const getFAQData = (category: string | undefined) => {
    const categoryFAQs: { [key: string]: Array<{ question: string; answer: string }> } = {
      "phones-under-10k": [
        {
          question: "Which is the best phone under ₹10,000 for gaming?",
          answer: "The Poco C50 stands out as the best gaming phone under ₹10,000 with its MediaTek Helio A22 processor optimized for gaming performance. It offers decent gaming experience for popular mobile games at budget-friendly price."
        },
        {
          question: "Which is the best camera phone under ₹10,000?",
          answer: "The Redmi 12C offers the best camera experience under ₹10,000 with its 50MP AI camera system. It captures detailed photos in good lighting conditions and has various AI-enhanced photography modes."
        },
        {
          question: "Which brand phone is best under ₹10,000?",
          answer: "Xiaomi (Redmi) offers the best overall value under ₹10,000 with phones like Redmi 12C. Samsung Galaxy M04 is also reliable for those preferring Samsung's quality and software experience."
        },
        {
          question: "Can I get a 5G phone under ₹10,000?",
          answer: "Currently, true 5G phones under ₹10,000 are rare and often compromise on other features. Most phones in this segment offer 4G LTE which is sufficient for current network infrastructure in most areas."
        },
        {
          question: "Are phones under ₹10,000 good for students?",
          answer: "Yes, phones under ₹10,000 are excellent for students. They offer essential features like good battery life, decent cameras for notes/photos, and sufficient performance for social media, online classes, and basic apps."
        }
      ],
      "gaming-phones-under-20k": [
        {
          question: "Which is the best gaming phone under ₹20,000?",
          answer: "Gaming phones under ₹20,000 typically feature high-refresh displays, powerful processors, and good cooling systems for extended gaming sessions."
        },
        {
          question: "Do gaming phones under ₹20,000 support 90Hz or 120Hz displays?",
          answer: "Yes, many gaming phones in this price range support 90Hz or 120Hz displays for smoother gameplay and better visual experience."
        },
        {
          question: "Which processor is best for gaming under ₹20,000?",
          answer: "MediaTek Dimensity and Snapdragon 7-series processors offer excellent gaming performance in this price segment."
        },
        {
          question: "Do these phones have good cooling systems?",
          answer: "Most gaming phones under ₹20,000 feature basic cooling systems or heat dissipation designs to manage thermal performance during gaming."
        },
        {
          question: "Can I play PUBG and COD Mobile smoothly?",
          answer: "Yes, phones under ₹20,000 can run popular games like PUBG Mobile and COD Mobile at medium to high settings smoothly."
        }
      ],
      "camera-phones-under-15k": [
        {
          question: "Which phone has the best camera under ₹15,000?",
          answer: "Camera phones under ₹15,000 typically feature 64MP+ main sensors with additional ultra-wide and macro lenses for versatile photography."
        },
        {
          question: "Do these phones support night mode photography?",
          answer: "Yes, most camera-focused phones under ₹15,000 include night mode or low-light photography features for better shots in dark conditions."
        },
        {
          question: "Can I record 4K videos with these phones?",
          answer: "Many phones under ₹15,000 support 4K video recording, though some may be limited to 1080p depending on the specific model and processor."
        },
        {
          question: "Are the selfie cameras good on these phones?",
          answer: "Yes, camera phones under ₹15,000 typically feature high-resolution front cameras (16MP+) with beauty modes and portrait features."
        },
        {
          question: "Do they have optical image stabilization (OIS)?",
          answer: "OIS is rare in phones under ₹15,000, but many offer electronic image stabilization (EIS) for stable video recording."
        }
      ]
    };

    return categoryFAQs[category || "phones-under-10k"] || categoryFAQs["phones-under-10k"];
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
      category: "gaming-phones-under-20k",
      gradient: "from-purple-600 via-blue-600 to-cyan-500"
    },
    {
      title: "Best Camera Phones",
      description: "Photography-focused smartphones",
      highlight: "64MP+ Camera",
      category: "camera-phones-under-15k",
      gradient: "from-emerald-600 via-teal-600 to-cyan-500"
    },
    {
      title: "5G Phones Under ₹15K",
      description: "Future-ready connectivity",
      highlight: "5G Ready",
      category: "5g-phones-under-15k",
      gradient: "from-amber-600 via-orange-600 to-red-500"
    },
    {
      title: "Long Battery Phones",
      description: "All-day battery life champions",
      highlight: "5000mAh+",
      category: "long-battery-phones",
      gradient: "from-green-600 via-emerald-600 to-teal-500"
    },
    {
      title: "Fast Charging Phones",
      description: "Quick charging technology",
      highlight: "33W+ Charging",
      category: "fast-charging-phones",
      gradient: "from-blue-600 via-indigo-600 to-purple-500"
    },
    {
      title: "Lightweight Phones",
      description: "Comfortable and portable designs",
      highlight: "Under 180g",
      category: "lightweight-phones",
      gradient: "from-pink-600 via-rose-600 to-red-500"
    }
  ];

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
                        <Link to={`/compare?category=${category}&from=product-landing`}>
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
                                <span className="text-muted-foreground">{value}</span>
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
            {getFAQData(category).map((faq, index) => (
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
              "mainEntity": getFAQData(category).map((faq) => ({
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
              <Link to={`/products/${categoryItem.category}`} key={index}>
                <CategoryCard
                  title={categoryItem.title}
                  description={categoryItem.description}
                  highlight={categoryItem.highlight}
                  category={categoryItem.category}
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