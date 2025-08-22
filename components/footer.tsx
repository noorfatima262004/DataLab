import { Facebook, Twitter, Linkedin, Github, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Data Labb</h3>
            <p className="text-blue-100 mb-4 leading-relaxed">
              Global technology solutions provider delivering innovative AI, cloud, and software development services.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 hover:text-blue-200 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-blue-200 cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 hover:text-blue-200 cursor-pointer transition-colors" />
              <Github className="w-5 h-5 hover:text-blue-200 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-blue-100">
              <li className="hover:text-white cursor-pointer transition-colors">Custom Software Development</li>
              <li className="hover:text-white cursor-pointer transition-colors">AI & Data Solutions</li>
              <li className="hover:text-white cursor-pointer transition-colors">Cloud Engineering</li>
              <li className="hover:text-white cursor-pointer transition-colors">Web & Mobile Apps</li>
              <li className="hover:text-white cursor-pointer transition-colors">IT Consulting</li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Industries</h4>
            <ul className="space-y-2 text-blue-100">
              <li className="hover:text-white cursor-pointer transition-colors">Healthcare</li>
              <li className="hover:text-white cursor-pointer transition-colors">Finance</li>
              <li className="hover:text-white cursor-pointer transition-colors">E-commerce</li>
              <li className="hover:text-white cursor-pointer transition-colors">Education</li>
              <li className="hover:text-white cursor-pointer transition-colors">Startups</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-blue-100">
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3" />
                <span>data@dataLabb.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3" />
                <span>+2 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-3" />
                <span>Lahore, Punjab, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-blue-100">
          <p>&copy; 2024 TechSolutions Pro. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  )
}
