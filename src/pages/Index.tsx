import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyGadgetGuru from "@/components/WhyGadgetGuru";
import CategoryCard from "@/components/CategoryCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Smartphone, Laptop, Headphones, Gamepad2, Watch, Camera, ShoppingCart, Lightbulb, Recycle, ArrowRight } from "lucide-react";

const Index = () => {
  const categories = [
    {
      title: "Top 5 Phones Under ₹10k – 2025 Picks",
      description: "We compared 30+ budget phones to find the best 5...",
      highlight: "Rank #1 might surprise you 👀",
      category: "phones-under-10k",
      icon: <Smartphone className="h-5 w-5 text-primary" />,
      gradient: "from-primary/20 to-accent/20"
    },
    {
      title: "Best Gaming Laptops Under ₹50k",
      description: "Performance laptops that won't break the bank...",
      highlight: "RTX graphics at budget price ⚡",
      category: "gaming-laptops",
      icon: <Laptop className="h-5 w-5 text-secondary" />,
      gradient: "from-secondary/20 to-primary/20"
    },
    {
      title: "Premium Headphones Under ₹5k",
      description: "Studio-quality sound without the premium price...",
      highlight: "Audiophile approved choices 🎵",
      category: "premium-headphones",
      icon: <Headphones className="h-5 w-5 text-accent" />,
      gradient: "from-accent/20 to-secondary/20"
    },
    {
      title: "Best Gaming Controllers 2025",
      description: "Pro-level controllers for competitive gaming...",
      highlight: "Used by esports pros 🏆",
      category: "gaming-controllers",
      icon: <Gamepad2 className="h-5 w-5 text-warning" />,
      gradient: "from-warning/20 to-primary/20"
    },
    {
      title: "Smartwatches Under ₹15k",
      description: "Health tracking meets style and functionality...",
      highlight: "7-day battery life included ⌚",
      category: "smartwatches",
      icon: <Watch className="h-5 w-5 text-success" />,
      gradient: "from-success/20 to-accent/20"
    },
    {
      title: "DSLR Cameras for Beginners",
      description: "Professional photography starts here...",
      highlight: "Create Instagram-worthy shots 📸",
      category: "dslr-cameras",
      icon: <Camera className="h-5 w-5 text-destructive" />,
      gradient: "from-destructive/20 to-secondary/20"
    },
    {
      title: "Best Camera Phones – 2025",
      description: "Tested low-light, zoom, and portrait shots across 20+ devices...",
      highlight: "See which phone crushed the competition 📸",
      category: "camera-phones",
      icon: <Camera className="h-5 w-5 text-primary" />,
      gradient: "from-primary/20 to-accent/20"
    },
    {
      title: "Top Used Phones Worth Buying",
      description: "We handpicked the best second-hand deals for performance & price...",
      highlight: "Some options are better than new 💡",
      category: "used-phones",
      icon: <ShoppingCart className="h-5 w-5 text-secondary" />,
      gradient: "from-secondary/20 to-warning/20"
    },
    {
      title: "Top 5 Refurbished Phones",
      description: "Incredible value deals that will make you awe...",
      highlight: "The prices will surprise you 💰",
      category: "refurbished-phones",
      icon: <Recycle className="h-5 w-5 text-success" />,
      gradient: "from-success/20 to-primary/20"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Why GadgetGuru Section */}
      <WhyGadgetGuru />
      
      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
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
                category={category.category}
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
