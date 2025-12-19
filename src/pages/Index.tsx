import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyJustPickTheBest from "@/components/WhyJustPickTheBest";
import CategoryCard from "@/components/CategoryCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Smartphone, Laptop, Headphones, Gamepad2, Watch, Camera, ShoppingCart, Lightbulb, Recycle, ArrowRight, RefreshCw, RotateCcw } from "lucide-react";
import { useEffect } from "react";

const Index = () => {
  const location = useLocation();

  // Handle hash scrolling
  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const categories = [
    // {
    //   title: "Top 5 Best Phones Under ₹10k – 2025 Picks",
    //   description: "We compared 30+ budget phones to find the best 5...",
    //   highlight: "Rank #1 might surprise you 👀",
    //   category: "phones-under-10k",
    //   icon: <Smartphone className="h-5 w-5 text-primary" />,
    //   gradient: "from-primary/20 to-accent/20"
    // },
    // {
    //   title: "Top 5 5G Phones Under ₹10k",
    //   description: "Performance laptops that won't break the bank...",
    //   highlight: "RTX graphics at budget price ⚡",
    //   category: "gaming-laptops",
    //   icon: <Laptop className="h-5 w-5 text-secondary" />,
    //   gradient: "from-secondary/20 to-primary/20"
    // },
    // {
    //   title: "Top 5 Gaming Phone Under ₹10k",
    //   description: "Studio-quality sound without the premium price...",
    //   highlight: "Audiophile approved choices 🎵",
    //   category: "premium-headphones",
    //   icon: <Headphones className="h-5 w-5 text-accent" />,
    //   gradient: "from-accent/20 to-secondary/20"
    // },
    // {
    //   title: "Top 5 Phones for Best Camera Quality",
    //   description: "Pro-level controllers for competitive gaming...",
    //   highlight: "Used by esports pros 🏆",
    //   category: "gaming-controllers",
    //   icon: <Gamepad2 className="h-5 w-5 text-warning" />,
    //   gradient: "from-warning/20 to-primary/20"
    // },
    // {
    //   title: "TOP 5 Phone with Great Battery Backup under 10k",
    //   description: "Health tracking meets style and functionality...",
    //   highlight: "7-day battery life included ⌚",
    //   category: "smartwatches",
    //   icon: <Watch className="h-5 w-5 text-success" />,
    //   gradient: "from-success/20 to-accent/20"
    // },
    {
      title: "Top 5 Camera Phones Under ₹15,000 – 2025 Picks",
      description: "Crystal-clear photos, ultra-wide shots, and pro-level cameras under ₹15,000.",
      highlight: "Rank #1 might surprise you 👀",
      category: "phones",
      subcategory: "Best Phones Under 15K",
      url: "best-phones-under-15000",
      icon: <Smartphone className="h-5 w-5 text-primary" />,
      gradient: "from-primary/20 to-accent/20"
    },
    {
      title: "Top 5 Gaming Phones Under ₹20,000 – 2025 Picks",
      description: "Smooth performance, high refresh rates, and the best gaming experience under ₹20,000.",
      highlight: "Lag-free gaming ⚡",
      category: "phones",
      subcategory: "Best Phones Under 20k",
      url: "best-gaming-phones-under-20000",
      icon: <Smartphone className="h-5 w-5 text-secondary" />,
      gradient: "from-secondary/20 to-primary/20"
    },
    {
      title: "Top 5 Battery Life Phones Under ₹10,000 – 2025 Picks",
      description: "All-day power with massive batteries and efficient processors under ₹10,000.",
      highlight: "Charge once, last all day 🔋",
      category: "phones",
      subcategory: "Best Phones Under 10k",
      url: "top-battery-phones-under-10000",
      icon: <Smartphone className="h-5 w-5 text-accent" />,
      gradient: "from-accent/20 to-secondary/20"
    },
    // Laptops
    {
      title: "Top 5 Laptops Under ₹50,000 – 2025 Picks",
      description: "Powerful performance, slim design, and great battery life under ₹50,000.",
      highlight: "Best value for students & professionals 💻",
      category: "laptops",
      subcategory: "laptops-under-50k",
      url: "top-laptops-under-50000",
      icon: <Laptop className="h-5 w-5 text-primary" />,
      gradient: "from-primary/20 to-secondary/20"
    },

    // Smartwatches
    {
      title: "Top 5 Smartwatches Under ₹5,000 – 2025 Picks",
      description: "Track fitness, monitor health, and stay connected on a budget.",
      highlight: "Feature-packed at budget price ⌚",
      category: "smartwatches",
      subcategory: "smartwatches-under-5k",
      url: "top-smartwatches-under-5000",
      icon: <Watch className="h-5 w-5 text-secondary" />,
      gradient: "from-secondary/20 to-accent/20"
    },

    // Cameras
    {
      title: "Top 5 DSLR & Mirrorless Cameras for Beginners – 2025 Picks",
      description: "Capture stunning photos and videos with entry-level DSLRs and mirrorless options.",
      highlight: "Perfect for creators 📸",
      category: "cameras",
      subcategory: "dslr-mirrorless-beginners",
      url: "best-dslr-mirrorless-cameras",
      icon: <Camera className="h-5 w-5 text-accent" />,
      gradient: "from-accent/20 to-primary/20"
    },

    // Refurbished Phones
    {
      title: "Best Refurbished iPhones in 2025",
      description: "Save big on premium Apple devices with warranty-backed refurbished iPhones.",
      highlight: "Premium feel, lower price 🍏",
      category: "refurbished-phones",
      subcategory: "refurbished-iphones",
      url: "best-refurbished-iphones",
      icon: <RefreshCw className="h-5 w-5 text-primary" />,
      gradient: "from-primary/20 to-accent/20"
    },

    // Used Phones
    {
      title: "Best Used Phones Under ₹10,000 – 2025 Picks",
      description: "Top-selling used smartphones at unbeatable prices with verified quality.",
      highlight: "Value-for-money picks 📱",
      category: "used-phones",
      subcategory: "used-phones-under-10k",
      url: "best-used-phones-under-10000",
      icon: <RotateCcw className="h-5 w-5 text-secondary" />,
      gradient: "from-secondary/20 to-primary/20"
    },

    // Gaming Controllers
    {
      title: "Top 5 Gaming Controllers for PC & Mobile – 2025 Picks",
      description: "Smooth gameplay, responsive controls, and durable designs.",
      highlight: "Best budget & pro picks 🎮",
      category: "controllers",
      subcategory: "gaming-controllers-pc-mobile",
      url: "best-gaming-controllers",
      icon: <Gamepad2 className="h-5 w-5 text-accent" />,
      gradient: "from-accent/20 to-secondary/20"
    },

    // Smart TVs
    {
      title: "Top 5 Smart TVs Under ₹20,000 – 2025 Picks",
      description: "4K HDR displays, OTT apps, and great sound under ₹20,000.",
      highlight: "Cinematic experience at home 📺",
      category: "smart-tvs",
      subcategory: "smart-tvs-under-30k",
      url: "best-smart-tvs-under-20000",
      icon: <ShoppingCart className="h-5 w-5 text-primary" />, // maybe replace with TV icon if you add one
      gradient: "from-primary/20 to-secondary/20"
    },

    // Bluetooth Speakers
    {
      title: "Top 5 Bluetooth Speakers Under ₹5,000 – 2025 Picks",
      description: "Powerful sound, portability, and deep bass under ₹5,000.",
      highlight: "Party-ready sound 🔊",
      category: "bluetooth-speakers",
      subcategory: "bluetooth-speakers-under-5k",
      url: "best-bluetooth-speakers-under-5000",
      icon: <Headphones className="h-5 w-5 text-secondary" />, // can replace with Speaker icon if added
      gradient: "from-secondary/20 to-accent/20"
    },

    // Home Theater
    {
      title: "Best Home Theaters Under ₹20,000 – 2025 Picks",
      description: "Surround sound systems for the ultimate movie & music experience.",
      highlight: "Turn your living room into a cinema 🎶",
      category: "home-theaters",
      subcategory: "home-theaters-under-20k",
      url: "best-home-theaters-under-20000",
      icon: <Headphones className="h-5 w-5 text-accent" />, // can replace with Speaker/Home icon
      gradient: "from-accent/20 to-primary/20"
    }

    // {
    //   title: "DSLR Cameras for Beginners",
    //   description: "Professional photography starts here...",
    //   highlight: "Create Instagram-worthy shots 📸",
    //   category: "dslr-cameras",
    //   icon: <Camera className="h-5 w-5 text-destructive" />,
    //   gradient: "from-destructive/20 to-secondary/20"
    // },
    // {
    //   title: "Best Camera Phones – 2025",
    //   description: "Tested low-light, zoom, and portrait shots across 20+ devices...",
    //   highlight: "See which phone crushed the competition 📸",
    //   category: "camera-phones",
    //   icon: <Camera className="h-5 w-5 text-primary" />,
    //   gradient: "from-primary/20 to-accent/20"
    // },
    // {
    //   title: "Top Used Phones Worth Buying",
    //   description: "We handpicked the best second-hand deals for performance & price...",
    //   highlight: "Some options are better than new 💡",
    //   category: "used-phones",
    //   icon: <ShoppingCart className="h-5 w-5 text-secondary" />,
    //   gradient: "from-secondary/20 to-warning/20"
    // },
    // {
    //   title: "Top 5 Refurbished Phones",
    //   description: "Incredible value deals that will make you awe...",
    //   highlight: "The prices will surprise you 💰",
    //   category: "refurbished-phones",
    //   icon: <Recycle className="h-5 w-5 text-success" />,
    //   gradient: "from-success/20 to-primary/20"
    // }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Why JustPickTheBest Section */}
      <WhyJustPickTheBest />

      {/* Categories Section */}
      <section id="popular-categories" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Popular Categories
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover curated lists of the best gadgets in every category,
              handpicked by our expert reviewers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden">
            {categories.map((category, index) => (
              <CategoryCard
                key={index}
                title={category.title}
                description={category.description}
                highlight={category.highlight}
                url={category.url}
                icon={category.icon}
                gradient={category.gradient}
              />
            ))}
          </div>

          {/* Explore All Categories CTA */}
          <div className="text-center mt-16">
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 h-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground group"
              asChild
            >
              <Link to="/categories">
                Checkout All Categories - One might suit your needs
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
