"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { supabase, type NewsletterSubscription } from "@/lib/supabase";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setErrorMessage("Email is required");
      setSubmitStatus('error');
      return;
    }
    
    if (!validateEmail(email)) {
      setErrorMessage("Please enter a valid email address");
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage(null);

    try {
      const newsletterData: NewsletterSubscription = {
        email: email.trim(),
      };

      if (process.env.NODE_ENV === 'development') {
        console.log('📧 Attempting to insert newsletter data:', newsletterData);
      }

      const { data, error } = await supabase
        .from('newsletter_subscriptions')
        .insert([newsletterData])
        .select();

      if (error) {
        console.error('❌ Newsletter Supabase error:', {
          error,
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint
        });
        // Check if it's a duplicate email error
        if (error.code === '23505' || error.message?.includes('duplicate') || error.message?.includes('unique')) {
          setErrorMessage("You're already subscribed!");
        } else {
          throw new Error(error.message || 'Newsletter subscription failed');
        }
        setSubmitStatus('error');
      } else {
        if (process.env.NODE_ENV === 'development') {
          console.log("✅ Newsletter subscription successful:", data);
        }
        
        // Clear any previous errors
        setErrorMessage(null);
        
        // Show success state
        setSubmitStatus('success');
        setEmail("");
        
        // Reset success status after 5 seconds
        setTimeout(() => {
          setSubmitStatus('idle');
        }, 5000);
      }
    } catch (error: unknown) {
      if (process.env.NODE_ENV === 'development') {
        console.error("Error subscribing to newsletter:", error);
      }
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      setErrorMessage(`Failed to subscribe: ${errorMessage}. Please try again.`);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 safe-area-padding">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-xs sm:text-sm">D</span>
              </div>
              <span className="text-lg sm:text-xl font-urbanist font-extrabold text-[#1a1a1a]">DocLynx</span>
            </div>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 max-w-md">
              AI-native platform that extracts, links, and transforms 
              enterprise documents into ready-to-use slides, memos, and 
              expert reports. Zero formatting. Maximum insight.
            </p>
            
            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-900">Stay updated</h3>
              <form onSubmit={handleNewsletterSubmit}>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full sm:max-w-xs transition-all duration-200 ${
                      submitStatus === 'error' ? "border-red-500" : 
                      submitStatus === 'success' ? "border-green-500" : ""
                    }`}
                    disabled={isSubmitting}
                  />
                  <Button 
                    type="submit"
                    size="icon" 
                    disabled={isSubmitting || !email.trim()}
                    className="w-full sm:w-auto bg-primary hover:bg-primary/90 shadow-sm transition-all duration-200 touch-target"
                  >
                    {submitStatus === 'success' ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                {submitStatus === 'error' && errorMessage && (
                  <p className="text-red-500 text-xs mt-1 flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errorMessage}</span>
                  </p>
                )}
                {submitStatus === 'success' && (
                  <p className="text-green-600 text-xs mt-1 flex items-center space-x-1">
                    <CheckCircle className="h-3 w-3" />
                    <span>Successfully subscribed!</span>
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/features" className="text-gray-600 hover:text-primary transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-gray-600 hover:text-primary transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-600 hover:text-primary transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            Doclynx
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 