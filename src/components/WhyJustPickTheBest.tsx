import { Shield, Search, Gift, TrendingUp } from "lucide-react";

const WhyJustPickTheBest = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Up-to-Date Specs",
      description: "Always updated with the latest gadget specifications."
    },
    {
      icon: <Search className="h-8 w-8 text-secondary" />,
      title: "Price Comparison",
      description: "Find the best deals from Amazon, Flipkart, and more."
    },
    {
      icon: <Gift className="h-8 w-8 text-accent" />,
      title: "Affiliate Deals",
      description: "Earn cashback and discounts from our partner stores."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Why JustPickTheBest?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your trusted companion for smart gadget decisions
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/20 transition-all duration-300 hover:scale-105"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-full bg-gradient-primary/10">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center p-6 rounded-xl bg-card/30 backdrop-blur-sm">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="h-6 w-6 text-primary mr-2" />
              <div className="text-3xl font-bold text-primary">500+</div>
            </div>
            <div className="text-sm text-muted-foreground">Products</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-card/30 backdrop-blur-sm">
            <div className="flex items-center justify-center mb-2">
              <Search className="h-6 w-6 text-accent mr-2" />
              <div className="text-3xl font-bold text-accent">50K+</div>
            </div>
            <div className="text-sm text-muted-foreground">Comparisons</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-card/30 backdrop-blur-sm">
            <div className="flex items-center justify-center mb-2">
              <Gift className="h-6 w-6 text-secondary mr-2" />
              <div className="text-3xl font-bold text-secondary">₹2L+</div>
            </div>
            <div className="text-sm text-muted-foreground">Saved</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-card/30 backdrop-blur-sm">
            <div className="flex items-center justify-center mb-2">
              <Shield className="h-6 w-6 text-success mr-2" />
              <div className="text-3xl font-bold text-success">10K+</div>
            </div>
            <div className="text-sm text-muted-foreground">Happy Users</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyJustPickTheBest;