import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CategoryCard from "@/components/CategoryCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
  Gamepad2, 
  Watch,
  RotateCcw,
  RefreshCw
} from "lucide-react";

const Categories = () => {
  const categoryData = {
    mobiles: {
      title: "Mobiles",
      icon: <Smartphone className="h-6 w-6 text-primary" />,
      gradient: "from-blue-500/20 to-cyan-500/20",
      items: [
        {
          title: "Best Camera Phones under ₹10K",
          description: "Tested low-light, zoom, and portrait shots across 20+ devices to find the perfect budget camera phones.",
          highlight: "See which phone crushed the competition 📸",
          category: "phones-under-10k"
        },
        {
          title: "Top 5 Phones with Long-lasting Battery",
          description: "Comprehensive battery tests to find phones that actually last all day with heavy usage.",
          highlight: "Real-world battery champions ⚡",
          category: "long-battery-phones"
        },
        {
          title: "Best 5G Phones under ₹15K",
          description: "Future-ready 5G phones that deliver speed without breaking the bank.",
          highlight: "Lightning-fast connectivity 🚀",
          category: "5g-phones-15k"
        }
      ]
    },
    laptops: {
      title: "Laptops",
      icon: <Laptop className="h-6 w-6 text-primary" />,
      gradient: "from-purple-500/20 to-pink-500/20",
      items: [
        {
          title: "Best Laptop under ₹15K",
          description: "Surprisingly capable laptops for basic computing needs without compromising on quality.",
          highlight: "Budget computing champions 💻",
          category: "laptops-15k"
        },
        {
          title: "Best Laptops for Students under ₹25K",
          description: "Perfect balance of performance, portability, and price for student needs.",
          highlight: "Study-ready powerhouses 📚",
          category: "student-laptops-25k"
        },
        {
          title: "Gaming Laptops under ₹50K",
          description: "Gaming-capable machines that won't empty your wallet completely.",
          highlight: "Game on without breaking bank 🎮",
          category: "gaming-laptops-50k"
        }
      ]
    },
    headsets: {
      title: "Headsets & Audio",
      icon: <Headphones className="h-6 w-6 text-primary" />,
      gradient: "from-green-500/20 to-emerald-500/20",
      items: [
        {
          title: "Best Wireless Earbuds under ₹2K",
          description: "Crystal-clear audio quality without the premium price tag.",
          highlight: "Wireless freedom for less 🎵",
          category: "wireless-earbuds-2k"
        },
        {
          title: "Top 5 Gaming Headsets under ₹5K",
          description: "Immersive gaming audio with clear mic communication for competitive gaming.",
          highlight: "Hear every footstep 🎧",
          category: "gaming-headsets-5k"
        }
      ]
    },
    controllers: {
      title: "Gaming Controllers",
      icon: <Gamepad2 className="h-6 w-6 text-primary" />,
      gradient: "from-orange-500/20 to-red-500/20",
      items: [
        {
          title: "Best Controllers for PC Gamers",
          description: "Precision gaming controllers that enhance your PC gaming experience.",
          highlight: "Level up your gameplay 🕹️",
          category: "pc-gaming-controllers"
        },
        {
          title: "Top Affordable Controllers under ₹2K",
          description: "Budget-friendly controllers that don't compromise on gaming performance.",
          highlight: "Affordable gaming precision 🎯",
          category: "budget-controllers-2k"
        }
      ]
    },
    smartwatches: {
      title: "Smartwatches",
      icon: <Watch className="h-6 w-6 text-primary" />,
      gradient: "from-teal-500/20 to-blue-500/20",
      items: [
        {
          title: "Best Smartwatch for Fitness under ₹3K",
          description: "Track your health and fitness goals without spending a fortune.",
          highlight: "Your fitness companion 💪",
          category: "fitness-smartwatch-3k"
        },
        {
          title: "Long Battery Life Smartwatches",
          description: "Smartwatches that keep going when others need charging.",
          highlight: "Marathon battery life 🔋",
          category: "long-battery-smartwatch"
        }
      ]
    },
    usedPhones: {
      title: "Used Phones",
      icon: <RotateCcw className="h-6 w-6 text-primary" />,
      gradient: "from-amber-500/20 to-yellow-500/20",
      items: [
        {
          title: "Top Verified Used Phones under ₹8K",
          description: "Carefully verified second-hand phones that offer incredible value.",
          highlight: "Smart savings, verified quality ✅",
          category: "used-phones-8k"
        },
        {
          title: "Best Value-for-Money Used iPhones",
          description: "Pre-owned iPhones that deliver premium experience at budget prices.",
          highlight: "Apple quality for less 🍎",
          category: "used-iphones"
        }
      ]
    },
    refurbishedPhones: {
      title: "Refurbished Phones",
      icon: <RefreshCw className="h-6 w-6 text-primary" />,
      gradient: "from-indigo-500/20 to-purple-500/20",
      items: [
        {
          title: "Best Refurbished Flagship Phones",
          description: "Premium flagship phones professionally refurbished to like-new condition.",
          highlight: "Flagship features, fraction of cost 💎",
          category: "refurbished-flagship"
        },
        {
          title: "Budget-Friendly Refurbished Phones",
          description: "Reliable refurbished phones that won't break your budget.",
          highlight: "Quality phones, unbeatable prices 💰",
          category: "budget-refurbished"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="bg-gradient-card border-b border-border">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              All Categories
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover the perfect gadget for your needs across all our curated categories
            </p>
          </div>
        </div>
      </section>

      {/* Categories Sections */}
      <div className="container mx-auto px-4 py-16 space-y-16">
        {Object.entries(categoryData).map(([key, category]) => (
          <section key={key} className="space-y-8">
            {/* Category Header */}
            <div className="flex items-center mb-8">
              <div className="p-3 bg-primary/20 rounded-lg mr-4">
                {category.icon}
              </div>
              <h2 className="text-3xl font-bold text-foreground">
                {category.title}
              </h2>
            </div>

            {/* Category Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((item, index) => (
                <CategoryCard
                  key={index}
                  title={item.title}
                  description={item.description}
                  highlight={item.highlight}
                  category={item.category}
                  icon={category.icon}
                  gradient={category.gradient}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Categories;