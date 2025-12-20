import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const location = useLocation();

  // Handle hash navigation for scrolling to sections
  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash) {
      // Small delay to ensure the page has rendered
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    }
  }, [location.hash]);

  // Dynamic SEO for About page
  useEffect(() => {
    document.title = 'About JustPickTheBest – Your Trusted Product Comparison Platform';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Learn about JustPickTheBest\'s mission to help you find the best products at the best prices. Discover how we simplify your shopping journey with curated product comparisons and deals.');
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'About JustPickTheBest – Your Trusted Product Comparison Platform');
    }
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Learn about JustPickTheBest\'s mission to help you find the best products at the best prices. Discover how we simplify your shopping journey with curated product comparisons and deals.');
    }

    return () => {
      document.title = 'JustPickTheBest – Top 5 & Top 10 Product Picks in India';
    };
  }, []);
  const aboutData = {
    title: "About Us",
    intro: "Helping you find the best product and the best price in one place.",
    sections: [
      {
        heading: "Who We Are",
        content: "We are a team of product enthusiasts building a smarter way to shop online. Instead of browsing hundreds of products, we bring you only the best picks in every category."
      },
      {
        heading: "Our Mission",
        content: "Our goal is to simplify your shopping journey. We help you discover niche categories, pick from the top 5–10 best products, compare prices across trusted retailers, and find the best deal. From choosing the right product to getting the best price, we aim to give you a confident and hassle-free shopping experience."
      },
      {
        heading: "How We Work",
        content: "We research trending categories and niche products, shortlist the top 5–10, compare specs and prices, and link you directly to the best deals from our partner stores."
      },
      {
        heading: "Affiliate Disclosure",
        content: "This website contains affiliate links. As an Amazon Associate, we earn from qualifying purchases. This does not affect the price you pay."
      },
      {
        heading: "Contact Us",
        content: "Have suggestions or spotted an error? Reach us at info@yourdomain.com"
      }
    ],
    cta: {
      label: "Browse Categories",
      link: "/categories"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            {aboutData.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {aboutData.intro}
          </p>
        </header>

        {/* Content Sections */}
        <div className="space-y-12">
          {aboutData.sections.map((section, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-8">
                <h2
                  id={section.heading.toLowerCase().replace(/\s+/g, '-')}
                  className="text-2xl font-bold mb-4 text-foreground scroll-mt-24"
                >
                  {section.heading}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {section.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <section className="text-center mt-16">
          <div className="bg-gradient-subtle rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Ready to Find Your Perfect Product?
            </h3>
            <p className="text-muted-foreground mb-6">
              Explore our curated categories and discover the best deals today.
            </p>
            <Button asChild variant="hero" size="lg">
              <Link to={aboutData.cta.link}>
                {aboutData.cta.label}
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;