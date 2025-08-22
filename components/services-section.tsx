"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Brain, Cloud, Smartphone, Users, Cog } from "lucide-react"
import { useEffect, useRef, ReactNode } from "react"
import { useInView } from "framer-motion"

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description:
      "Tailored software solutions built with cutting-edge technologies to meet your unique business requirements.",
  },
  {
    icon: Brain,
    title: "AI & Data Solutions",
    description:
      "Harness the power of artificial intelligence and machine learning to unlock insights and automate processes.",
  },
  {
    icon: Cloud,
    title: "Cloud Engineering",
    description: "Scalable cloud infrastructure and migration services to optimize performance and reduce costs.",
  },
  {
    icon: Smartphone,
    title: "Web & Mobile Apps",
    description: "Responsive web applications and native mobile apps that deliver exceptional user experiences.",
  },
  {
    icon: Users,
    title: "IT Consulting",
    description: "Strategic technology consulting to align your IT infrastructure with business objectives.",
  },
  {
    icon: Cog,
    title: "DevOps & Automation",
    description: "Streamline development workflows with automated CI/CD pipelines and infrastructure as code.",
  },
]
type AnimatedCardProps = {
  children: ReactNode
  index: number
}
function AnimatedCard({ children, index }: AnimatedCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" })

  return (
    <div
      ref={ref}
      style={{
        transform: isInView ? "none" : "translateY(50px)",
        opacity: isInView ? 1 : 0,
        transition: `all 0.6s cubic-bezier(0.17, 0.55, 0.55, 1) ${0.1 * index}s`,
      }}
    >
      {children}
    </div>
  )
}

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Our Services</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary/60 to-blue-500 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Comprehensive technology solutions designed to accelerate your digital transformation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedCard key={index} index={index}>
              <Card className="group hover:shadow-xl transition-all duration-300 border-slate-200/70 hover:border-blue-500/30 bg-white h-full relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-slate-600 to-secondary"></div>
                <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-blue-50/40 group-hover:bg-blue-100/50 transition-all duration-500 group-hover:scale-110"></div>
                
                <CardHeader className="text-center pb-4 pt-8 relative z-10">
                  <div className="mx-auto w-20 h-20 bg-gradient-to-br from-slate-600 to-secondary rounded-2xl flex items-center justify-center mb-4 group-hover:from-blue-700 group-hover:to-slate-900 transition-all duration-500 shadow-lg group-hover:shadow-blue-500/20 group-hover:-translate-y-1">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-slate-800 group-hover:text-blue-700 transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <CardDescription className="text-center text-slate-600 leading-relaxed">
                    {service.description}
                  </CardDescription>
                  
                  <div className="text-center mt-6">
                    <button className="inline-flex items-center text-sm font-medium text-blue-600 group-hover:text-blue-700 transition-colors">
                      Learn more
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </CardContent>
              </Card>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  )
}