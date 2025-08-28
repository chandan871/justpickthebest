import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-glow"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center mb-6">
          <Sparkles className="h-8 w-8 text-accent mr-3 animate-pulse" />
          <span className="text-sm font-medium text-accent uppercase tracking-wider">
            Best Gadget Comparison Platform
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Discover & Compare
          </span>
          <br />
          <span className="text-foreground">the Best Gadgets</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Find the latest phones, laptops, and accessories. Compare specs & prices, 
          and get the best deals.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="hero"
            className="text-lg px-8 py-6 h-auto"
            asChild
          >
            <Link to="/category">
              Explore Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 py-6 h-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            asChild
          >
            <Link to="/compare">
              Start Comparing
            </Link>
          </Button>
        </div>
        
        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">500+</div>
            <div className="text-sm text-muted-foreground">Products</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent">50K+</div>
            <div className="text-sm text-muted-foreground">Comparisons</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary">₹2L+</div>
            <div className="text-sm text-muted-foreground">Saved</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-success">10K+</div>
            <div className="text-sm text-muted-foreground">Happy Users</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;