"use client"
import { Link as ScrollLink } from "react-scroll"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Brain, Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#services", label: "Services" },
    { href: "#features", label: "Features" },
    { href: "#industries", label: "Industries" },
    { href: "#case-studies", label: "Case Studies" },
    { href: "/process", label: "Our Process" },
    { href: "/contact", label: "Get in Touch" },
  ]

  return (
    <header className="sticky top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">DataLabb</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) =>
            item.href.startsWith("#") ? (
              pathname === "/" ? (
                // On home page -> smooth scroll
                <ScrollLink
                  key={item.href}
                  to={item.href.replace("#", "")}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="cursor-pointer text-secondary hover:text-blue-400 hover:underline underline-offset-6 transition-colors"
                >
                  {item.label}
                </ScrollLink>
              ) : (
                // On other pages -> navigate back to home with hash
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  className="text-secondary hover:text-blue-400 hover:underline underline-offset-6 transition-colors"
                >
                  {item.label}
                </Link>
              )
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-secondary hover:text-blue-400 hover:underline underline-offset-6 transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <div className="hidden lg:block">
          <Button size="lg" variant="secondary" className="text-lg px-6 py-2 h-auto">
            Get Started
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            {navItems.map((item) =>
              item.href.startsWith("#") ? (
                pathname === "/" ? (
                  <ScrollLink
                    key={item.href}
                    to={item.href.replace("#", "")}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    onClick={() => setIsMenuOpen(false)}
                    className="block cursor-pointer text-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </ScrollLink>
                ) : (
                  <Link
                    key={item.href}
                    href={`/${item.href}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}

            <Button size="xs" variant="secondary" className="text-lg w-full px-8 py-4 h-auto">
              Get Started
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
