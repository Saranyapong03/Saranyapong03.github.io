"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-light tracking-[0.3em] uppercase">
          Altitude
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          <Link 
            href="/" 
            className="text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            Home
          </Link>
          <Link 
            href="/booking" 
            className="text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            Book
          </Link>
          <Link 
            href="/contact" 
            className="text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </Link>
        </div>

        <Link 
          href="/booking" 
          className="hidden md:block px-6 py-2 border border-primary text-primary text-sm tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-all"
        >
          Reserve
        </Link>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
            <Link 
              href="/" 
              onClick={() => setIsOpen(false)}
              className="text-lg tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/booking" 
              onClick={() => setIsOpen(false)}
              className="text-lg tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Book
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setIsOpen(false)}
              className="text-lg tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </Link>
            <Link 
              href="/booking" 
              onClick={() => setIsOpen(false)}
              className="inline-block text-center px-6 py-3 border border-primary text-primary text-sm tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Reserve Now
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
