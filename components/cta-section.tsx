import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Build Together</h2>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-100 leading-relaxed">
          Ready to transform your business with cutting-edge technology? Let's discuss how we can help you achieve your
          goals.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" className="text-lg px-8 py-4 h-auto">
            Start Your Project <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-4 h-auto border-white text-white hover:bg-white hover:text-primary bg-transparent"
          >
            Schedule Consultation
          </Button>
        </div>
      </div>
    </section>
  )
}
