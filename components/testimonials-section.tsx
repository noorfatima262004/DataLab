import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "TechSolutions Pro transformed our entire digital infrastructure. Their expertise in cloud migration saved us 40% in operational costs while improving performance dramatically.",
    author: "Sarah Chen",
    position: "CTO",
    company: "InnovateCorp",
    rating: 5,
  },
  {
    quote:
      "The AI solution they developed for our healthcare platform has revolutionized how we serve patients. The team's technical depth and industry knowledge are exceptional.",
    author: "Dr. Michael Rodriguez",
    position: "Chief Medical Officer",
    company: "HealthTech Solutions",
    rating: 5,
  },
  {
    quote:
      "Working with TechSolutions Pro was a game-changer. They delivered our e-commerce platform ahead of schedule and it's been handling millions of transactions flawlessly.",
    author: "Emma Thompson",
    position: "Founder & CEO",
    company: "RetailMax",
    rating: 5,
  },
]

const clientLogos = [
  { name: "Microsoft", logo: "/microsoft-logo.png" },
  { name: "Google", logo: "/google-logo.png" },
  { name: "Amazon", logo: "/amazon-logo.png" },
  { name: "IBM", logo: "/ibm-logo.png" },
  { name: "Oracle", logo: "/oracle-logo.png" },
  { name: "Salesforce", logo: "/salesforce-logo.png" },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Testimonials */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by industry leaders worldwide for delivering exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50 hover:shadow-md transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.quote}"</blockquote>
                <div>
                  <div className="font-semibold text-card-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.position}, {testimonial.company}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client Logos */}
<div className="text-center">
  <h3 className="text-4xl md:text-4xl font-bold text-slate-800 mb-4">
    Trusted by Industry Leaders
  </h3>
  <div className="w-24 h-1 bg-gradient-to-r from-primary/60 to-blue-500 mx-auto mb-6"></div>

  {/* Auto-scrolling container */}
  <div className="relative overflow-hidden">
    <div className="flex animate-scroll whitespace-nowrap">
      {clientLogos.concat(clientLogos).map((client, index) => (
        <div
          key={index}
          className="flex items-center justify-center px-6"
        >
          <img
            src={client.logo || "/placeholder.svg"}
            alt={client.name}
            className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300"
          />
        </div>
      ))}
    </div>
  </div>
</div>
        
      </div>
    </section>
  )
}
