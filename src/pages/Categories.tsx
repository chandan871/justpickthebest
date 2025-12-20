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
  RefreshCw,
  Camera,
  Recycle,
  ShoppingCart
} from "lucide-react";

import { useState, useEffect } from 'react';

interface CategoryItem {
  title: string;
  description: string;
  highlight: string;
  url: string;
}

interface Category {
  title: string;
  items: CategoryItem[];
  gradient: string;
}

interface CategoriesData {
  [key: string]: Category;
}

const Categories = () => {
  const [categories, setCategories] = useState<CategoriesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://cdn.jsdelivr.net/gh/chandan871/products-api/categories.json');
        if (!response.ok) {
          throw new Error('Failed to fetch categories');
        }
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load categories. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Dynamic SEO for Categories page
  useEffect(() => {
    // Update document title
    document.title = 'All Categories – Top 5 & Top 10 Product Picks (2025) | JustPickTheBest';

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Browse all product categories – phones, laptops, smartwatches, cameras & more. Find top 5 & top 10 picks with best deals on Amazon & Flipkart. Updated for 2025.');
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'All Categories – Top 5 & Top 10 Product Picks (2025) | JustPickTheBest');
    }
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Browse all product categories – phones, laptops, smartwatches, cameras & more. Find top 5 & top 10 picks with best deals on Amazon & Flipkart. Updated for 2025.');
    }

    // Cleanup
    return () => {
      document.title = 'JustPickTheBest – Top 5 & Top 10 Product Picks in India';
    };
  }, []);
  // Icon mapping for categories
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'mobiles':
        return <Smartphone className="h-6 w-6 text-primary" />;
      case 'laptops':
        return <Laptop className="h-6 w-6 text-primary" />;
      case 'headsets':
        return <Headphones className="h-6 w-6 text-primary" />;
      case 'controllers':
        return <Gamepad2 className="h-6 w-6 text-primary" />;
      case 'smartwatches':
        return <Watch className="h-6 w-6 text-primary" />;
      case 'usedphones':
        return <RotateCcw className="h-6 w-6 text-primary" />;
      case 'refurbishedphones':
        return <RefreshCw className="h-6 w-6 text-primary" />;
      case 'cameras':
        return <Camera className="h-6 w-6 text-primary" />;
      default:
        return null;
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
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-500 text-xl">{error}</p>
          </div>
        ) : (
          categories && Object.entries(categories).map(([key, category]) => (
            <section key={key} className="space-y-8">
              {/* Category Header */}
              <div className="flex items-center mb-8">
                <div className="p-3 bg-primary/20 rounded-lg mr-4">
                  {getCategoryIcon(key)}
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
                    url={item.url}
                    icon={getCategoryIcon(key)}
                    gradient={category.gradient}
                  />
                ))}
              </div>
            </section>
          )))}
      </div>

      <Footer />
    </div>
  );
};

export default Categories;