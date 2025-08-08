import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FileText, 
  BarChart3, 
  Users, 
  Building2, 
  Scale, 
  TrendingUp,
  CheckCircle,
  Link as LinkIcon,
  Zap,
  Clock
} from "lucide-react";

export default function Home() {
  const howItWorks = [
    {
      title: "Upload Documents",
      description: "Upload your enterprise documents in any format - contracts, research, reports, and more.",
      icon: FileText,
    },
    {
      title: "AI Analysis & Linking",
      description: "Our AI extracts insights and links clauses and concepts across all your documents.",
      icon: LinkIcon,
    },
    {
      title: "Generate Reports",
      description: "One-click generation of slides, memos, and expert summaries with zero formatting.",
      icon: BarChart3,
    },
  ];

  const verticals = [
    {
      title: "Strategy Consulting",
      description: "Transform consulting reports and market analyses into ready-to-use presentations.",
      icon: TrendingUp,
      href: "/solutions/strategy-consulting",
    },
    {
      title: "Corporate Strategy",
      description: "Extract strategic insights from corporate documents and board presentations.",
      icon: Building2,
      href: "/solutions/corporate-strategy",
    },
    {
      title: "Legal & Compliance",
      description: "Analyze legal documents and ensure compliance with regulations.",
      icon: Scale,
      href: "/solutions/legal-compliance",
    },
    {
      title: "Market Research",
      description: "Process research reports and extract market intelligence data.",
      icon: Users,
      href: "/solutions/market-research",
    },
  ];

  const keyBenefits = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Process thousands of documents in minutes, not hours."
    },
    {
      icon: Clock,
      title: "Save 80% Time",
      description: "Automate document analysis and report generation workflows."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-12 sm:py-16 md:py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 safe-area-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Knowledge Intelligence.{" "}
              <span className="text-primary">Delivered.</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-3 sm:mb-4 max-w-3xl mx-auto px-4 sm:px-0">
              From documents to decisions — in one click.
            </p>
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4 sm:px-0">
              AI-native platform that extracts, links, and transforms 
              enterprise documents into ready-to-use slides, memos, and 
              expert reports. Zero formatting. Maximum insight.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 sm:mb-12 px-4 sm:px-0">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 border-gray-300 hover:bg-gray-50 transition-all duration-200 touch-target">
                  Request Early Access
                </Button>
              </Link>
            </div>
            
            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto px-4 sm:px-0">
              <div className="flex items-start space-x-3 p-3 sm:p-0">
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-1 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-700">Clause and concept linking across contracts, research & more</span>
              </div>
              <div className="flex items-start space-x-3 p-3 sm:p-0">
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-1 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-700">One-click generation of slides, memos, and expert summaries</span>
              </div>
              <div className="flex items-start space-x-3 p-3 sm:p-0 sm:col-span-2 lg:col-span-1">
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-1 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-700">Streamlined workflows for consultants, analysts & firms</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Doclynx?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built for enterprise teams who need speed, accuracy, and security
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {keyBenefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How it Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Three simple steps to transform your documents into actionable intelligence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verticals Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Solutions for Every Industry
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tailored AI solutions designed for your specific business needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {verticals.map((vertical, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:border-primary/20 cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <vertical.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{vertical.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-600">
                    {vertical.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* Removed per request */}
    </div>
  );
}
