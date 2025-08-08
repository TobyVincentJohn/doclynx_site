import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FileText, 
  Search, 
  BarChart3, 
  Zap, 
  Shield, 
  Users, 
  Globe, 
  CheckCircle,
  Clock,
  Lock,
  Download
} from "lucide-react";

export default function FeaturesPage() {
  const mainFeatures = [
    {
      icon: FileText,
      title: "Multi-Format Document Processing",
      description: "Support for PDFs, Word documents, PowerPoint presentations, images, and more.",
      details: [
        "OCR technology for scanned documents",
        "Table and chart extraction",
        "Multi-language support",
        "Batch processing capabilities"
      ]
    },
    {
      icon: Search,
      title: "Advanced AI Analysis",
      description: "State-of-the-art AI models that understand context and extract meaningful insights.",
      details: [
        "Natural language processing",
        "Context-aware extraction",
        "Semantic understanding",
        "Pattern recognition"
      ]
    },
    {
      icon: BarChart3,
      title: "Intelligent Insights",
      description: "Transform raw data into actionable insights with automated analysis and reporting.",
      details: [
        "Automated report generation",
        "Trend identification",
        "Key metric extraction",
        "Custom dashboard creation"
      ]
    },
    {
      icon: Zap,
      title: "Lightning Fast Processing",
      description: "Process thousands of documents in minutes, not hours or days.",
      details: [
        "Parallel processing",
        "Cloud-based infrastructure",
        "Real-time updates",
        "Scalable architecture"
      ]
    }
  ];

  const securityFeatures = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security with end-to-end encryption and compliance certifications."
    },
    {
      icon: Lock,
      title: "Data Privacy",
      description: "GDPR, HIPAA, and SOC 2 compliant with strict data handling policies."
    },
    {
      icon: Users,
      title: "Role-Based Access",
      description: "Granular permissions and access controls for team collaboration."
    },
    {
      icon: Globe,
      title: "Global Compliance",
      description: "Meet regulatory requirements across multiple jurisdictions and industries."
    }
  ];

  const integrations = [
    "Microsoft Office 365",
    "Google Workspace",
    "Salesforce",
    "Slack",
    "Microsoft Teams",
    "Zapier",
    "API Access",
    "Webhooks"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Powerful Features for{" "}
              <span className="text-primary">Document Intelligence</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover the comprehensive suite of features that make Doclynx the leading 
              AI-powered document intelligence platform for businesses worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Core Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to transform your documents into actionable intelligence
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mainFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="text-gray-600 mt-2">
                        {feature.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Enterprise Security & Compliance
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built with security and compliance at the core
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {securityFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Performance That Scales
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built for enterprise-scale document processing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-3xl font-bold text-primary">30x</CardTitle>
                <CardDescription className="text-lg">Faster Processing</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Process documents 30x faster than manual review
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-3xl font-bold text-primary">99.9%</CardTitle>
                <CardDescription className="text-lg">Accuracy Rate</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Industry-leading accuracy in document analysis
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-3xl font-bold text-primary">24/7</CardTitle>
                <CardDescription className="text-lg">Global Availability</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Process documents anytime, anywhere with cloud infrastructure
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connect with your existing tools and workflows
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {integrations.map((integration, index) => (
                <Card key={index} className="text-center hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="text-gray-600 font-medium">{integration}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section removed per request */}
    </div>
  );
} 