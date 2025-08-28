import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Eye, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  title: string;
  description: string;
  highlight: string;
  category: string;
  icon?: React.ReactNode;
  gradient?: string;
}

const CategoryCard = ({ 
  title, 
  description, 
  highlight, 
  category,
  icon,
  gradient = "from-primary/20 to-accent/20"
}: CategoryCardProps) => {
  return (
    <Card className="group relative overflow-hidden bg-gradient-card border-border/50 hover:border-primary/50 transition-all duration-smooth hover:scale-105 hover:shadow-card">
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50 group-hover:opacity-70 transition-opacity duration-smooth`}></div>
      
      <CardContent className="relative p-6 h-full flex flex-col">
        {/* Icon */}
        {icon && (
          <div className="flex items-center mb-4">
            <div className="p-2 bg-primary/20 rounded-lg mr-3">
              {icon}
            </div>
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              Trending
            </Badge>
          </div>
        )}
        
        {/* Content */}
        <div className="flex-grow">
          <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-smooth">
            {title}
          </h3>
          
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {description}
          </p>
          
          <div className="flex items-center mb-6">
            <Eye className="h-4 w-4 text-accent mr-2" />
            <span className="text-sm font-medium text-accent">
              {highlight}
            </span>
          </div>
        </div>
        
        {/* CTA Button */}
        <Button 
          variant="hero" 
          className="w-full group-hover:shadow-button"
          asChild
        >
          <Link to={`/products/${category}`}>
            View Top 5
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-smooth" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default CategoryCard;