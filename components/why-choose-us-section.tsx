import { Card, CardContent } from "@/components/ui/card"
import { Award, Zap, Globe, TrendingUp } from "lucide-react"

const strengths = [
  {
    icon: Award,
    title: "Top Talent",
    description: "Elite developers and engineers with proven expertise in cutting-edge technologies",
  },
  {
    icon: Zap,
    title: "Agile Methodologies",
    description: "Fast, iterative development cycles that deliver results quickly and efficiently",
  },
  {
    icon: Globe,
    title: "Global Delivery",
    description: "24/7 development cycles with teams across multiple time zones",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description: "Track record of successful projects and long-term client partnerships",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why Choose Data Labb</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            The expertise, methodology, and commitment that sets us apart in the technology landscape
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {strengths.map((strength, index) => (
            <Card
              key={index}
              className="bg-white/10 border-white/20 hover:bg-white/15 transition-all duration-300 text-center"
            >
              <CardContent className="p-6">
                <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <strength.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl text-white font-bold mb-3">{strength.title}</h3>
                <p className="text-blue-100 text-slate-400 leading-relaxed">{strength.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
