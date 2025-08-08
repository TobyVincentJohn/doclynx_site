import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Target, 
  Award, 
  Globe, 
  ArrowRight, 
  Mail,
  MapPin
} from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "Constantly pushing the boundaries of what's possible with AI and knowledge intelligence."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering the highest quality solutions with attention to every detail."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Making knowledge intelligence accessible to organizations worldwide."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About{" "}
              <span className="text-primary">Doclynx</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              We&apos;re on a mission to transform how businesses extract and utilize knowledge from their documents. 
              Our AI-native platform is helping organizations worldwide unlock the hidden value in their data.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 mb-6 text-center">
              At Doclynx, we believe that every document contains valuable knowledge waiting to be discovered. 
              Our mission is to democratize knowledge intelligence, making it accessible to organizations 
              of all sizes through cutting-edge AI technology.
            </p>
            <p className="text-lg text-gray-600 mb-8 text-center">
              We&apos;re committed to helping businesses save time, reduce costs, and make better decisions 
              by transforming how they process and analyze their documents into ready-to-use insights.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Ready to transform your knowledge intelligence? Let&apos;s talk.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8 place-items-center">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="h-6 w-6 text-primary" />
                <span className="text-gray-600">toby@doclynx.tech</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <MapPin className="h-6 w-6 text-primary" />
                <span className="text-gray-600">Chennai, India</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-3">
                  Request Early Access
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 