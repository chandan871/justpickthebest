import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      content: [
        "We may collect:",
        "• Non-personal data like browser type, pages visited, and time spent (via analytics tools).",
        "• Click data from affiliate links to track sales and commissions.",
        "We do not collect any personal data (like name, phone number, or address) directly."
      ]
    },
    {
      title: "2. How We Use Information",
      content: [
        "We use the collected data to:",
        "• Improve website content and user experience.",
        "• Analyze traffic trends and performance.",
        "• Track affiliate sales for commission reporting."
      ]
    },
    {
      title: "3. Cookies",
      content: [
        "We use cookies for analytics and affiliate tracking. You can disable cookies in your browser settings, but some features may not work properly."
      ]
    },
    {
      title: "4. Third-Party Services",
      content: [
        "We may use third-party tools such as Google Analytics and affiliate partner networks (e.g., Amazon Associates, Flipkart Affiliate) that may also collect anonymous usage data."
      ]
    },
    {
      title: "5. Data Security",
      content: [
        "We take reasonable steps to protect your data but cannot guarantee absolute security."
      ]
    },
    {
      title: "6. Contact Us",
      content: [
        "If you have any questions about this Privacy Policy, please contact us at:",
        "📧 support@yourdomain.com"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <title>Privacy Policy - GadgetHub</title>
      <meta 
        name="description" 
        content="Learn how GadgetHub collects, uses, and protects your information. Read our comprehensive privacy policy." 
      />
      
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground">
            Last updated: November 2025
          </p>
        </header>

        <Card className="mb-8">
          <CardContent className="p-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Your privacy matters to us. This Privacy Policy explains how we collect, use, and protect your information when you visit our website.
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

export default PrivacyPolicy;
