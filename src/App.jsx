import React, { useState } from "react";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/ui/accordion";
import { Badge } from "./components/ui/badge";
import { Separator } from "./components/ui/separator";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import ToolsAnimation from "./components/ToolsAnimation";
import heroBackground from "figma:asset/d0219ec2ca23b5d512f207cc29347c043b36eead.png";
import {
  Wrench,
  Car,
  Home,
  Smartphone,
  Zap,
  Shield,
  Clock,
  Star,
  Download,
  Menu,
  X,
  CheckCircle,
  Users,
  MapPin,
} from "lucide-react";
import img1 from "../src/assets/logo.png";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 via-cyan-900 to-slate-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-40 right-1/2 w-80 h-80 bg-sky-500/8 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600/6 rounded-full blur-3xl animate-pulse delay-3000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-600/6 rounded-full blur-3xl animate-pulse delay-4000"></div>

        {/* Floating grid pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/4 via-cyan-500/4 to-transparent bg-[length:100px_100px] bg-[image:radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.08)_1px,_transparent_0)]"></div>
      </div>

      {/* Falling Tools Animation */}
      <ToolsAnimation />

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-blue-500/20 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <img src={img1} alt="logo" width={35} />
                <span className="text-2xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  FixMeGo
                </span>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex space-x-8">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("how-it-works")}
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  How it Works
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Contact Us
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-gray-300 hover:text-blue-400"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
              <div className="md:hidden bg-slate-800/95 backdrop-blur-sm rounded-lg mt-2 p-4 space-y-3">
                <button
                  onClick={() => scrollToSection("home")}
                  className="block text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="block text-gray-300 hover:text-blue-400 transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("how-it-works")}
                  className="block text-gray-300 hover:text-blue-400 transition-colors"
                >
                  How it Works
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="block text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Contact Us
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section
          id="home"
          className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative min-h-screen flex items-center"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-blue-900/75 via-cyan-900/70 to-slate-800/80"></div>

          {/* Additional blue overlay for brand consistency */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-slate-900/30"></div>

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <div className="mb-8">
              <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-2xl">
                FixMeGo
              </h1>
              <p className="text-xl md:text-2xl text-white mb-4 drop-shadow-lg">
                Uber for Mechanics & Artisans
              </p>
              <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-8 drop-shadow-md">
                Get instant access to certified mechanics and skilled artisans
                for your car repairs and home maintenance needs. Smart matching
                for the perfect service provider.
              </p>
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
                <Download className="w-5 h-5 mr-2" />
                Download on the App Store
              </Button>
              <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
                <Download className="w-5 h-5 mr-2" />
                Get it on Google Play
              </Button>
            </div>
          </div>
        </section>

        {/* Services Collage Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/20 via-cyan-900/15 to-slate-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl mb-4 text-white">
                Our Expert Service Providers
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Skilled professionals ready to help with all your automotive and
                home service needs
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {/* Row 1 */}
              <div className="relative group overflow-hidden rounded-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop&auto=format"
                  alt="Auto Mechanic working under car hood"
                  className="w-full h-48 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <h3 className="text-lg">Auto Mechanics</h3>
                    <p className="text-sm text-blue-200">
                      Engine & Transmission
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&auto=format"
                  alt="Electrician working with electrical panel"
                  className="w-full h-48 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <h3 className="text-lg">Electricians</h3>
                    <p className="text-sm text-yellow-200">Wiring & Panels</p>
                  </div>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&h=300&fit=crop&auto=format"
                  alt="Plumber fixing pipes under sink"
                  className="w-full h-48 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <h3 className="text-lg">Plumbers</h3>
                    <p className="text-sm text-cyan-200">Pipes & Fixtures</p>
                  </div>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=300&fit=crop&auto=format"
                  alt="HVAC technician working on air conditioning unit"
                  className="w-full h-48 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <h3 className="text-lg">HVAC Techs</h3>
                    <p className="text-sm text-green-200">Heating & Cooling</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Row 2 */}
              <div className="relative group overflow-hidden rounded-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&h=300&fit=crop&auto=format"
                  alt="Carpenter working with wood and tools"
                  className="w-full h-56 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <h3 className="text-xl">Carpenters</h3>
                    <p className="text-sm text-orange-200">
                      Custom Woodwork & Repairs
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&h=300&fit=crop&auto=format"
                  alt="Appliance repair technician fixing washing machine"
                  className="w-full h-56 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <h3 className="text-xl">Appliance Repair</h3>
                    <p className="text-sm text-blue-200">All Major Brands</p>
                  </div>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&h=300&fit=crop&auto=format"
                  alt="Handyman with tools and toolbox"
                  className="w-full h-56 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <h3 className="text-xl">General Handymen</h3>
                    <p className="text-sm text-slate-200">
                      Home Maintenance & Fixes
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-300 text-lg mb-6">
                All professionals are licensed, insured, and background-checked
                for your safety and peace of mind.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-4 py-2">
                  ✓ Background Checked
                </Badge>
                <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 px-4 py-2">
                  ✓ Licensed & Insured
                </Badge>
                <Badge className="bg-sky-500/20 text-sky-400 border-sky-500/30 px-4 py-2">
                  ✓ 5-Star Rated
                </Badge>
                <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/30 px-4 py-2">
                  ✓ Available 24/7
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Face-to-Face Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Feature 1 - Instant Service */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div className="order-2 lg:order-1">
                <h2 className="text-4xl lg:text-5xl mb-6 text-gray-900">
                  Instant Service at Your Fingertips
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  No more waiting for callbacks or scheduling weeks in advance.
                  Our network of verified professionals is ready to help you
                  immediately. Book a service in seconds and get real-time
                  updates on your repair.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">
                      Average response time: 30 minutes
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">
                      Real-time tracking and updates
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">
                      Emergency services available 24/7
                    </span>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&auto=format"
                    alt="Professional using mobile app to track service requests"
                    className="w-full h-96 object-cover rounded-3xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 rounded-2xl shadow-xl">
                    <div className="text-white text-center">
                      <div className="text-3xl mb-2">⚡</div>
                      <div className="text-sm">Instant Booking</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 - Trusted Professionals */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div className="order-1">
                <div className="relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&auto=format"
                    alt="Smiling professional service provider with tools"
                    className="w-full h-96 object-cover rounded-3xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-cyan-600 to-blue-600 p-6 rounded-2xl shadow-xl">
                    <div className="text-white text-center">
                      <div className="text-3xl mb-2">⭐</div>
                      <div className="text-sm">5-Star Rated</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-2">
                <h2 className="text-4xl lg:text-5xl mb-6 text-gray-900">
                  Trusted by Thousands of Customers
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Every professional on our platform undergoes rigorous
                  background checks and skill verification. We only work with
                  licensed, insured, and highly-rated service providers who
                  share our commitment to excellence.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl text-blue-600 mb-2">10K+</div>
                    <div className="text-gray-600">Happy Customers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-cyan-600 mb-2">500+</div>
                    <div className="text-gray-600">Verified Pros</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-blue-600 mb-2">4.9★</div>
                    <div className="text-gray-600">Average Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-cyan-600 mb-2">50+</div>
                    <div className="text-gray-600">Cities Served</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 3 - Transparent Pricing */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h2 className="text-4xl lg:text-5xl mb-6 text-gray-900">
                  Transparent Pricing, No Surprises
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Know exactly what you'll pay before any work begins. Our
                  upfront pricing model means no hidden fees, no surprise
                  charges, and no haggling. Pay securely through the app when
                  the job is complete.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">
                      Upfront pricing before work starts
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">
                      Secure in-app payment processing
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">
                      Money-back satisfaction guarantee
                    </span>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&auto=format"
                    alt="Mobile app showing transparent pricing and payment options"
                    className="w-full h-96 object-cover rounded-3xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-blue-600 to-sky-600 p-6 rounded-2xl shadow-xl">
                    <div className="text-white text-center">
                      <div className="text-3xl mb-2">💰</div>
                      <div className="text-sm">Fair Pricing</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl mb-4 text-gray-900">About FixMeGo</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're revolutionizing how you access professional repair and
                maintenance services with cutting-edge technology and vetted
                professionals.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <Car className="w-12 h-12 text-blue-600 mb-4" />
                  <CardTitle className="text-gray-900">
                    Automotive Excellence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Certified mechanics for all car brands and models, from
                    routine maintenance to complex repairs.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <Home className="w-12 h-12 text-cyan-600 mb-4" />
                  <CardTitle className="text-gray-900">Home Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Skilled artisans for plumbing, electrical, HVAC, and general
                    home maintenance needs.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <Shield className="w-12 h-12 text-blue-600 mb-4" />
                  <CardTitle className="text-gray-900">
                    Trusted & Insured
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    All service providers are background-checked, licensed, and
                    fully insured for your peace of mind.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl mb-4 text-gray-900">How It Works</h2>
              <p className="text-xl text-gray-600">
                Simple, fast, and reliable service in three easy steps
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white">1</span>
                </div>
                <h3 className="text-xl mb-4 text-gray-900">Book Service</h3>
                <p className="text-gray-600">
                  Describe your issue and get matched with the perfect
                  professional in seconds.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white">2</span>
                </div>
                <h3 className="text-xl mb-4 text-gray-900">Get Service</h3>
                <p className="text-gray-600">
                  Professional arrives at your location with tools and expertise
                  to fix the problem.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white">3</span>
                </div>
                <h3 className="text-xl mb-4 text-gray-900">Pay & Rate</h3>
                <p className="text-gray-600">
                  Secure payment through the app and rate your experience to
                  help others.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl mb-4 text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-300">Quick answers to common questions</p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem
                value="item-1"
                className="bg-slate-800/50 border-blue-500/20 rounded-lg px-6"
              >
                <AccordionTrigger className="text-white hover:text-blue-400 text-left">
                  How quickly can I get a mechanic or artisan?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  Most services can be booked within 2-4 hours. Emergency
                  services are available 24/7 with average response times of
                  30-60 minutes depending on your location.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-2"
                className="bg-slate-800/50 border-blue-500/20 rounded-lg px-6"
              >
                <AccordionTrigger className="text-white hover:text-blue-400 text-left">
                  Are all service providers vetted and insured?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  Yes, absolutely. All mechanics and artisans undergo thorough
                  background checks, license verification, and carry
                  comprehensive insurance coverage for your protection.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-3"
                className="bg-slate-800/50 border-blue-500/20 rounded-lg px-6"
              >
                <AccordionTrigger className="text-white hover:text-blue-400 text-left">
                  What types of services do you offer?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  We offer automotive services (repairs, maintenance,
                  diagnostics) and home services (plumbing, electrical, HVAC,
                  carpentry, appliance repair, and general maintenance).
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-4"
                className="bg-slate-800/50 border-blue-500/20 rounded-lg px-6"
              >
                <AccordionTrigger className="text-white hover:text-blue-400 text-left">
                  How does pricing work?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  You'll receive upfront pricing before confirming any service.
                  Prices are competitive and transparent with no hidden fees.
                  Payment is processed securely through the app.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-5"
                className="bg-slate-800/50 border-blue-500/20 rounded-lg px-6"
              >
                <AccordionTrigger className="text-white hover:text-blue-400 text-left">
                  What if I'm not satisfied with the service?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  We offer a satisfaction guarantee. If you're not happy with
                  the service, contact our support team within 24 hours and
                  we'll work to make it right, including refunds when
                  appropriate.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/20 via-cyan-900/15 to-slate-900/20"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl mb-4 text-white">Contact Us</h2>
              <p className="text-gray-300">Get in touch with our team</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl mb-6 text-white">Get Support</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-blue-400" />
                    <span className="text-gray-300">24/7 Customer Support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Smartphone className="w-5 h-5 text-blue-400" />
                    <span className="text-gray-300">
                      1-800-FIXMEGO (1-800-349-6346)
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-blue-400" />
                    <span className="text-gray-300">support@fixmego.com</span>
                  </div>
                </div>
              </div>

              <Card className="bg-slate-800/50 border-blue-500/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Send Message</CardTitle>
                  <CardDescription className="text-gray-400">
                    We'll get back to you within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Your Name"
                    className="bg-slate-900/50 border-slate-600 text-white placeholder-gray-400"
                  />
                  <Input
                    placeholder="Your Email"
                    type="email"
                    className="bg-slate-900/50 border-slate-600 text-white placeholder-gray-400"
                  />
                  <Textarea
                    placeholder="Your Message"
                    className="bg-slate-900/50 border-slate-600 text-white placeholder-gray-400"
                  />
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-slate-900/80 border-t border-blue-500/20">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
               <img src={img1} alt="logo" width={35} />
              <span className="text-xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                FixMeGo
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              © 2025 FixMeGo. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Your trusted partner for automotive and home services
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
