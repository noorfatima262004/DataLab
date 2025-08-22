import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const caseStudies = [
  {
    title: "FinTech Platform Transformation",
    client: "Global Banking Corp",
    description:
      "Modernized legacy banking systems with cloud-native architecture, reducing processing time by 75% and improving customer satisfaction.",
    image: "/finTech.webp",
    results: ["75% faster processing", "99.9% uptime", "2M+ users"],
  },
  {
    title: "AI-Powered Healthcare Solution",
    client: "MedTech Innovations",
    description:
      "Developed machine learning algorithms for medical diagnosis, helping doctors make faster and more accurate decisions.",
    image: "/medical-ai-dashboard.png",
    results: ["40% faster diagnosis", "95% accuracy rate", "500+ hospitals"],
  },
  {
    title: "E-commerce Platform Scale-up",
    client: "RetailMax Solutions",
    description:
      "Built scalable microservices architecture handling millions of transactions during peak shopping seasons.",
    image: "/ecommerce-analytics-dashboard.png",
    results: ["10M+ transactions", "99.99% availability", "300% growth"],
  },
]

export function CaseStudiesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Success Stories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results from our partnerships with industry leaders worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-border/50 hover:border-accent/50"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={study.image || "/placeholder.svg"}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <div className="text-sm text-accent font-medium mb-2">{study.client}</div>
                <h3 className="text-xl font-bold text-card-foreground mb-3">{study.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{study.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {study.results.map((result, idx) => (
                    <span key={idx} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full">
                      {result}
                    </span>
                  ))}
                </div>

                <Button variant="ghost" className="p-0 h-auto text-accent inline-flex items-center space-x-2">
                  Read Case Study <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
