import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  MessageSquare,
  Search,
  Lightbulb,
  Code,
  TestTube,
  Rocket,
  CheckCircle,
  Clock,
  Users,
  Target,
  Sparkles,
  Network,
  Cpu,
  ChevronRight,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

export default function ProcessPage() {
  const processSteps = [
    {
      step: "01",
      title: "Discovery & Consultation",
      description:
        "We start by understanding your business goals, challenges, and requirements through detailed consultation sessions.",
      icon: <MessageSquare className="h-6 w-6 text-white" />,
      duration: "1-2 weeks",
      deliverables: ["Requirements analysis", "Technical feasibility study", "Project roadmap"],
    },
    {
      step: "02",
      title: "Data Analysis & Research",
      description:
        "Our team analyzes your data landscape and researches the best AI approaches for your specific use case.",
      icon: <Search className="h-6 w-6 text-white" />,
      duration: "1-3 weeks",
      deliverables: ["Data audit report", "AI strategy document", "Technology recommendations"],
    },
    {
      step: "03",
      title: "Solution Design",
      description:
        "We design a custom AI solution architecture tailored to your business needs and technical requirements.",
      icon: <Lightbulb className="h-6 w-6 text-white" />,
      duration: "2-3 weeks",
      deliverables: ["System architecture", "UI/UX designs", "Technical specifications"],
    },
    {
      step: "04",
      title: "Development & Training",
      description:
        "Our expert developers build and train your AI models using industry best practices and cutting-edge technologies.",
      icon: <Code className="h-6 w-6 text-white" />,
      duration: "4-8 weeks",
      deliverables: ["AI model development", "Integration setup", "Performance optimization"],
    },
    {
      step: "05",
      title: "Testing & Validation",
      description: "Rigorous testing ensures your AI solution meets performance standards and business requirements.",
      icon: <TestTube className="h-6 w-6 text-white" />,
      duration: "1-2 weeks",
      deliverables: ["Quality assurance", "Performance testing", "User acceptance testing"],
    },
    {
      step: "06",
      title: "Deployment & Support",
      description:
        "We deploy your solution and provide ongoing support to ensure optimal performance and continuous improvement.",
      icon: <Rocket className="h-6 w-6 text-white" />,
      duration: "Ongoing",
      deliverables: ["Production deployment", "Monitoring setup", "24/7 support"],
    },
  ]

  const processHighlights = [
    {
      icon: <CheckCircle className="h-5 w-5 text-blue-600" />,
      title: "Proven Methodology",
      description: "Battle-tested process refined through 500+ successful AI projects",
    },
    {
      icon: <Clock className="h-5 w-5 text-blue-600" />,
      title: "Fast Delivery",
      description: "Average project completion in 8-12 weeks with agile development",
    },
    {
      icon: <Users className="h-5 w-5 text-blue-600" />,
      title: "Collaborative Approach",
      description: "Close partnership with your team throughout the entire process",
    },
    {
      icon: <Target className="h-5 w-5 text-blue-600" />,
      title: "Results-Focused",
      description: "Every solution designed to deliver measurable business impact",
    },
  ]

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-500/20 rounded-full animate-pulse" />
        <div
          className="absolute top-40 right-20 w-3 h-3 bg-slate-600/20 rounded-full animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-40 left-1/4 w-1.5 h-1.5 bg-blue-500/30 rounded-full animate-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-10 w-2.5 h-2.5 bg-slate-600/25 rounded-full animate-pulse"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      <Navigation />

      {/* Hero Section */}
      <section className="pt-28 pb-24 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-blue-50 rounded-full">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="text-blue-600 font-medium text-sm">Our Process</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Our AI Development Process</h1>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-slate-700 mx-auto mb-6"></div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              We've refined our AI development process through hundreds of successful projects. Our systematic approach
              ensures predictable outcomes, faster delivery, and exceptional results.
            </p>
          </div>

          {/* Process Highlights */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {processHighlights.map((highlight, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 border-slate-200/70 group hover:border-blue-400/30 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-slate-800"></div>
                <CardContent className="pt-8 pb-6 px-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors duration-300">
                    {highlight.icon}
                  </div>
                  <h3 className="font-semibold mb-3 text-slate-800 text-lg">{highlight.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Process Steps */}
          <div className="mb-20">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-slate-100 rounded-full">
                <Network className="h-4 w-4 text-slate-700" />
                <span className="text-slate-700 font-medium text-sm">Methodology</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">How We Work</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-slate-700 to-blue-600 mx-auto"></div>
            </div>
            
            <div className="relative">
              {/* Timeline connector */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-slate-300 to-blue-500 ml-6 hidden lg:block"></div>
              
              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <div key={index} className="relative">
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-8 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg hidden lg:block z-10"></div>
                    
                    <Card className="hover:shadow-lg transition-all duration-300 border-slate-200/70 hover:border-blue-400/30 ml-0 lg:ml-12">
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row gap-6 items-start">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-gradient-to-br from-slate-800 to-blue-800 rounded-xl flex items-center justify-center shadow-md">
                              <span className="text-white font-bold text-lg">{step.step}</span>
                            </div>
                            <div className="lg:hidden">
                              <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-blue-700 rounded-lg flex items-center justify-center">
                                {step.icon}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                              <div>
                                <h3 className="text-xl font-bold text-slate-800 mb-2">{step.title}</h3>
                                <p className="text-slate-600 mb-4 leading-relaxed">{step.description}</p>
                              </div>
                              
                              <div className="flex items-center gap-2 bg-blue-50 rounded-lg px-3 py-2 w-fit">
                                <Clock className="h-4 w-4 text-blue-700" />
                                <span className="text-sm font-semibold text-blue-700">{step.duration}</span>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              {step.deliverables.map((deliverable, deliverableIndex) => (
                                <Badge
                                  key={deliverableIndex}
                                  variant="outline"
                                  className="text-xs border-slate-200 text-slate-700 bg-slate-50 hover:bg-slate-100 hover:text-slate-800 transition-colors duration-300"
                                >
                                  {deliverable}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div className="hidden lg:block">
                            <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                              {step.icon}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>

         

          {/* Call to Action */}
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-blue-50 rounded-full">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="text-blue-600 font-medium text-sm">Get Started</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Ready to Get Started?</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-slate-700 mx-auto"></div>
            <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed text-lg">
              Let's discuss your AI project and show you how our streamlined process can deliver exceptional results for
              your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
             <Link href="/contact">
  <Button 
    size="lg" 
    className="bg-gradient-to-r from-slate-800 to-blue-800 hover:from-slate-900 hover:to-blue-900 text-white shadow-md hover:shadow-lg transition-all duration-300"
  >
    Start Your Project
    <ArrowRight className="ml-2 h-4 w-4" />
  </Button>
</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}