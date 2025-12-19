import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CookiePolicy = () => {
  const sections = [
    {
      title: "1. What Are Cookies?",
      content: [
        "Cookies are small files stored on your device that help websites function properly and remember preferences."
      ]
    },
    {
      title: "2. How We Use Cookies",
      content: [
        "We use cookies to:",
        "• Analyze website traffic and performance (via Google Analytics).",
        "• Track affiliate links to identify product purchases.",
        "• Remember user preferences and improve user experience."
      ]
    },
    {
      title: "3. Managing Cookies",
      content: [
        "You can control or delete cookies from your browser settings. Disabling cookies may limit some website functionality."
      ]
    },
    {
      title: "4. Consent",
      content: [
        "By continuing to use our website, you consent to our use of cookies in accordance with this policy."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <title>Cookie Policy - JustPickTheBest</title>
      <meta
        name="description"
        content="Learn about how JustPickTheBest uses cookies to improve your browsing experience and track affiliate links."
      />

      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Cookie Policy
          </h1>
          <p className="text-muted-foreground">
            Last updated: November 2025
          </p>
        </header>

        <Card className="mb-8">
          <CardContent className="p-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              This Cookie Policy explains how JustPickTheBest uses cookies to improve your browsing experience.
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

export default CookiePolicy;
