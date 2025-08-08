import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, FileText, BarChart3, TrendingUp, Users, Clock } from "lucide-react";

export default function StrategyConsultingPage() {
  const features = [
    {
      icon: FileText,
      title: "Document Processing",
      description: "Process consulting reports, market analyses, and strategic documents in any format."
    },
    {
      icon: BarChart3,
      title: "Insight Extraction",
      description: "Extract key insights, trends, and recommendations from complex documents."
    },
    {
      icon: TrendingUp,
      title: "Market Intelligence",
      description: "Identify market opportunities, competitive threats, and strategic recommendations."
    },
    {
      icon: Users,
      title: "Stakeholder Analysis",
      description: "Analyze stakeholder perspectives and extract key decision points."
    }
  ];

  const deliverables = [
    "Executive summaries with key insights",
    "Market analysis reports",
    "Competitive intelligence briefings",
    "Strategic recommendations",
    "Risk assessment matrices",
    "Implementation roadmaps"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Strategy Consulting{" "}
              <span className="text-primary">Document Intelligence</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Transform consulting reports, market analyses, and strategic documents into 
              actionable insights with AI-powered document intelligence designed specifically 
              for strategy consulting firms.
            </p>
          </div>
        </div>
      </section>

      {/* Input vs Deliverables Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              From Documents to Strategic Insights
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how Doclynx transforms your consulting documents into actionable intelligence
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Input Column */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Input</h3>
                <p className="text-gray-600 mb-8">
                  Upload your consulting documents and let our AI do the heavy lifting
                </p>
              </div>
              
              <Card className="border-2 border-dashed border-gray-300 bg-gray-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <span>Consulting Reports</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Market analysis reports</li>
                    <li>• Strategic planning documents</li>
                    <li>• Competitive intelligence briefings</li>
                    <li>• Client presentations</li>
                    <li>• Research findings</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-dashed border-gray-300 bg-gray-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <span>Data & Analytics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Financial models</li>
                    <li>• Market research data</li>
                    <li>• Industry reports</li>
                    <li>• Survey results</li>
                    <li>• Performance metrics</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Deliverables Column */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Deliverables</h3>
                <p className="text-gray-600 mb-8">
                  Receive structured insights and actionable recommendations
                </p>
              </div>
              
              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span>Strategic Insights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-600">
                    {deliverables.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="bg-primary/10 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <Clock className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Processing Time</h4>
                    <p className="text-gray-600">
                      From hours to minutes - get insights from your documents in under 30 minutes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Call-outs */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Strategy Consulting
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to extract maximum value from your consulting documents
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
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

      {/* Removed testimonial block to avoid referencing specific entities */}
    </div>
  );
} 