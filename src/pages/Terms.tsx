import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
  const sections = [
    {
      title: "1. Use of the Website",
      content: [
        "• You agree to use this website for lawful purposes only.",
        "• We reserve the right to change or update content without prior notice."
      ]
    },
    {
      title: "2. Affiliate Disclaimer",
      content: [
        "Some links on this site are affiliate links. We may earn a commission when you purchase through these links, at no extra cost to you."
      ]
    },
    {
      title: "3. Accuracy of Information",
      content: [
        "We strive to keep all information, prices, and product details accurate, but they may differ from the retailer's site. Always verify prices and availability before purchase."
      ]
    },
    {
      title: "4. Limitation of Liability",
      content: [
        "We are not responsible for:",
        "• Product defects, shipping issues, or return policies of external sellers.",
        "• Any losses or damages arising from reliance on information on this site."
      ]
    },
    {
      title: "5. External Links",
      content: [
        "We may link to third-party websites (like Amazon, Flipkart, etc.). We are not responsible for their content or policies."
      ]
    },
    {
      title: "6. Governing Law",
      content: [
        "These terms are governed by the laws of India."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <title>Terms of Service - JustPickTheBest</title>
      <meta
        name="description"
        content="Read JustPickTheBest's Terms of Service to understand the rules and guidelines for using our website and services."
      />

      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Terms of Service
          </h1>
          <p className="text-muted-foreground">
            Last updated: November 2025
          </p>
        </header>

        <Card className="mb-8">
          <CardContent className="p-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Welcome to JustPickTheBest. By using our website, you agree to the following terms and conditions.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <Card key={index}>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-foreground">
                  {section.title}
                </h2>
                <div className="space-y-2">
                  {section.content.map((text, idx) => (
                    <p key={idx} className="text-muted-foreground leading-relaxed">
                      {text}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
