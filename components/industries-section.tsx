"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Heart, DollarSign, ShoppingCart, GraduationCap, Rocket, Building } from "lucide-react"
import { ReactNode, useRef } from "react"
import { useInView } from "framer-motion"

const industries = [
  { icon: Heart, name: "Healthcare", description: "Digital health solutions" },
  { icon: DollarSign, name: "Finance", description: "Fintech innovations" },
  { icon: ShoppingCart, name: "E-commerce", description: "Online retail platforms" },
  { icon: GraduationCap, name: "Education", description: "EdTech solutions" },
  { icon: Rocket, name: "Startups", description: "MVP development" },
  { icon: Building, name: "Enterprise", description: "Large-scale systems" },
]

type AnimatedIndustryCardProps = {
  children: ReactNode
  index: number
}

function AnimatedIndustryCard({ children, index }: AnimatedIndustryCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" })

  return (
    <div
      ref={ref}
      style={{
        transform: isInView ? "none" : "translateY(30px) scale(0.95)",
        opacity: isInView ? 1 : 0,
        transition: `all 0.5s cubic-bezier(0.17, 0.55, 0.55, 1) ${0.05 * index}s`,
      }}
      className="h-full"
    >
      {children}
    </div>
  )
}

export function IndustriesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Industries We Serve</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-slate-700 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Delivering specialized solutions across diverse sectors with deep industry expertise
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((industry, index) => (
            <AnimatedIndustryCard key={index} index={index}>
              <Card className="group hover:shadow-lg transition-all duration-300 text-center border-slate-200/70 hover:border-blue-400/30 bg-white h-full flex flex-col justify-between overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute -left-4 -top-4 w-16 h-16 rounded-full bg-blue-100/30 group-hover:bg-blue-200/40 transition-all duration-700 group-hover:scale-125"></div>

                <CardContent className="p-5 relative z-10">
                  <div className="mx-auto w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-slate-700 to-secondary rounded-xl flex items-center justify-center mb-4 ">
                    <industry.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-800 group-hover:text-secondary transition-colors mb-2 text-sm md:text-base">
                    {industry.name}
                  </h3>
                  <p className="text-xs text-slate-600 group-hover:text-slate-700 transition-colors">
                    {industry.description}
                  </p>
                </CardContent>

                {/* Line always visible now */}
                <div className="px-4 pb-3 relative z-10">
                  <div
                    className="h-1 w-8 bg-gradient-to-r from-blue-500 to-slate-600 mx-auto rounded-full 
               transition-all duration-500 group-hover:w-12"
                  ></div>
                </div>

              </Card>
            </AnimatedIndustryCard>
          ))}
        </div>

      </div>
    </section>
  )
}
