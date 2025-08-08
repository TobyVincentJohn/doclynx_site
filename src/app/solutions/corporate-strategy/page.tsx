import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, FileText, BarChart3, Building2, Target, Clock } from "lucide-react";

export default function CorporateStrategyPage() {
  const features = [
    {
      icon: FileText,
      title: "Corporate Documents",
      description: "Process board presentations, strategic plans, and corporate communications."
    },
    {
      icon: BarChart3,
      title: "Performance Analysis",
      description: "Extract key performance indicators and strategic metrics from reports."
    },
    {
      icon: Building2,
      title: "Organizational Insights",
      description: "Analyze organizational structure and strategic alignment documents."
    },
    {
      icon: Target,
      title: "Goal Tracking",
      description: "Monitor strategic objectives and track progress against corporate goals."
    }
  ];

  const deliverables = [
    "Strategic plan summaries",
    "Board presentation insights",
    "Performance dashboard data",
    "Organizational alignment reports",
    "Goal achievement tracking",
    "Strategic initiative updates"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Corporate Strategy{" "}
              <span className="text-primary">Document Intelligence</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Transform corporate strategic documents, board presentations, and organizational 
              plans into actionable insights with AI-powered document intelligence designed 
              for corporate strategy teams.
            </p>
          </div>
        </div>
      </section>

      {/* Input vs Deliverables Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              From Corporate Documents to Strategic Clarity
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how Doclynx transforms your corporate strategic documents into actionable intelligence
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Input Column */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Input</h3>
                <p className="text-gray-600 mb-8">
                  Upload your corporate strategic documents and let our AI extract key insights
                </p>
              </div>
              
              <Card className="border-2 border-dashed border-gray-300 bg-gray-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <span>Strategic Documents</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Board presentations</li>
                    <li>• Strategic planning documents</li>
                    <li>• Corporate communications</li>
                    <li>• Annual reports</li>
                    <li>• Executive briefings</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-dashed border-gray-300 bg-gray-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <span>Performance Data</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-600">
                    <li>• KPI reports</li>
                    <li>• Financial statements</li>
                    <li>• Operational metrics</li>
                    <li>• Market analysis</li>
                    <li>• Competitive intelligence</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Deliverables Column */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Deliverables</h3>
                <p className="text-gray-600 mb-8">
                  Receive structured insights and strategic recommendations
                </p>
              </div>
              
              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <span>Corporate Insights</span>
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
                      From hours to minutes - get insights from your corporate documents in under 30 minutes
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
              Powerful Features for Corporate Strategy
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to extract maximum value from your corporate strategic documents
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