"use client"

import {
  Newspaper,
  Landmark,
  Building,
  LineChart,
  Cpu,
  Wifi
} from "lucide-react" // import any icons you like from lucide
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import { useEffect, useState } from "react"

const featuredLogos = [
  { name: "CNBC", icon: Newspaper },
  { name: "Forbes", icon: Landmark },
  { name: "Insider", icon: Building },
  { name: "Bloomberg", icon: LineChart },
  { name: "TechCrunch", icon: Cpu },
  { name: "Wired", icon: Wifi },
]

const achievements = [
  {
    title: "SXSW 2024",
    subtitle: "The Great E-migration",
    description:
      "Nacho De Marco, our CEO, was selected as a panelist to discuss 'The Great E-Migration: Tech and the Future of LATAM' during SXSW 2024.",
    logos: ["CNBC", "Forbes", "Insider", "Bloomberg"],
  },
  {
    title: "AI Innovation Award",
    subtitle: "Best ML Platform 2024",
    description:
      "DataLab AI recognized for breakthrough machine learning platform that revolutionized predictive analytics across industries.",
    logos: ["TechCrunch", "Wired", "Forbes", "Bloomberg"],
  },
  {
    title: "Data Science Excellence",
    subtitle: "Industry Leadership",
    description:
      "Featured across major publications for our innovative approach to enterprise AI solutions and data transformation.",
    logos: ["CNBC", "Insider", "TechCrunch", "Wired"],
  },
]

export function FeaturedSection() {
  const [api, setApi] = useState<any>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return

    setCurrent(api.selectedScrollSnap())
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })

    // Auto-play functionality
    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext()
      } else {
        api.scrollTo(0)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [api])

  return (
    <section className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-6">
        <Carousel
          setApi={setApi}
          className="w-full max-w-6xl mx-auto"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent>
            {achievements.map((achievement, index) => (
              <CarouselItem key={index}>
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                  {/* Featured logos bar */}
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-700/50">
                    <p className="text-slate-300 font-medium">As featured in...</p>
                    <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
                      {achievement.logos.map((logoName) => {
                        const logo = featuredLogos.find((l) => l.name === logoName)
                        if (!logo) return null
                        const Icon = logo.icon
                        return (
                          <div
                            key={logoName}
                            className="opacity-80 hover:opacity-100 transition-opacity"
                          >
                            <Icon className="h-3 w-3 sm:w-5 sm:h-5 md:h-6 md:w-6 text-slate-300" />
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Achievement content */}
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                        {achievement.title}
                      </div>
                      <div className="text-xl text-slate-300 mb-4">{achievement.subtitle}</div>
                    </div>
                    <div>
                      <p className="text-slate-300 text-lg leading-relaxed">{achievement.description}</p>
                    </div>
                  </div>

                  {/* Navigation dots */}
                  <div className="flex justify-center mt-8 gap-2">
                    {achievements.map((_, dotIndex) => (
                      <button
                        key={dotIndex}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${dotIndex === current
                            ? "bg-blue-400 w-8"
                            : "bg-slate-600 hover:bg-slate-500"
                          }`}
                        onClick={() => api?.scrollTo(dotIndex)}
                      />
                    ))}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious
            className="hidden md:flex items-center justify-center absolute -left-16 w-12 h-12 
             rounded-full bg-slate-800/80 border border-slate-600 text-white 
             shadow-md backdrop-blur-sm 
             hover:bg-slate-700 hover:scale-105 transition-all duration-300"
          />

          <CarouselNext
            className="hidden md:flex items-center justify-center absolute -right-16 w-12 h-12 
             rounded-full bg-slate-800/80 border border-slate-600 text-white 
             shadow-md backdrop-blur-sm 
             hover:bg-slate-700 hover:scale-105 transition-all duration-300"
          />

        </Carousel>
      </div>
    </section>
  )
}
