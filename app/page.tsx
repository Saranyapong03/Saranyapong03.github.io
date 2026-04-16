import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Plane, Eye, Utensils, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-runway.jpg"
            alt="Luxury hotel room with airport runway view"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-background/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-sm tracking-[0.4em] uppercase text-primary mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Where Aviation Meets Elegance
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 text-balance">
            A View Like
            <br />
            <span className="italic">No Other</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 leading-relaxed">
            Experience unparalleled luxury with breathtaking runway views. 
            Watch the world take flight from the comfort of your suite.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <Link 
              href="/booking" 
              className="px-10 py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-all"
            >
              Book Your Stay
            </Link>
            <Link 
              href="#experience" 
              className="px-10 py-4 border border-foreground/30 text-sm tracking-[0.2em] uppercase hover:border-foreground transition-all"
            >
              Discover More
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-px h-16 bg-foreground/30" />
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">The Experience</p>
            <h2 className="text-4xl md:text-5xl font-light text-balance">
              Luxury Redefined
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Eye,
                title: "Panoramic Views",
                description: "Floor-to-ceiling windows offering uninterrupted runway vistas"
              },
              {
                icon: Plane,
                title: "Aviation Lounge",
                description: "Watch aircraft with a curated cocktail in hand"
              },
              {
                icon: Utensils,
                title: "Sky Dining",
                description: "Michelin-starred cuisine with runway-side seating"
              },
              {
                icon: Sparkles,
                title: "Spa & Wellness",
                description: "Rejuvenate with treatments inspired by the clouds"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group p-8 border border-border hover:border-primary/50 transition-all duration-300"
              >
                <feature.icon className="w-8 h-8 text-primary mb-6" />
                <h3 className="text-xl font-light mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/suite-view.jpg"
                alt="Luxury suite with panoramic airport view"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:pl-12">
              <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">Accommodations</p>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-balance">
                Suites With a Story
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Each of our meticulously designed suites offers an unparalleled vantage point 
                of the runway. From the gentle hum of approaching aircraft to the majestic 
                sight of takeoffs at golden hour, every moment becomes a memory.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="border-l-2 border-primary pl-4">
                  <p className="text-3xl font-light text-primary">48</p>
                  <p className="text-sm text-muted-foreground">Luxury Suites</p>
                </div>
                <div className="border-l-2 border-primary pl-4">
                  <p className="text-3xl font-light text-primary">24/7</p>
                  <p className="text-sm text-muted-foreground">Concierge Service</p>
                </div>
              </div>
              <Link 
                href="/booking" 
                className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-all"
              >
                View Suites
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dining Section */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2 relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/restaurant.jpg"
                alt="Fine dining restaurant with runway view"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:order-1 lg:pr-12">
              <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">Culinary</p>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-balance">
                Dine Above the Clouds
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our signature restaurant, Horizon, offers an extraordinary dining experience 
                where world-class cuisine meets aviation spectacle. Every table enjoys 
                front-row seats to the runway theatre.
              </p>
              <div className="flex flex-col gap-4 mb-10">
                {[
                  "Michelin-starred executive chef",
                  "Locally sourced, globally inspired menu",
                  "Curated wine selection from 200+ labels",
                  "Private dining experiences available"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-primary" />
                    <p className="text-sm text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
              <Link 
                href="/contact" 
                className="inline-block px-10 py-4 border border-primary text-primary text-sm tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Reserve a Table
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lounge Section */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/lounge.jpg"
            alt="Sophisticated lounge with airport view"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">The Lounge</p>
          <h2 className="text-4xl md:text-6xl font-light mb-6 text-balance max-w-3xl mx-auto">
            Where Every Hour is Golden Hour
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Our aviation-themed lounge bar is the perfect setting to unwind. 
            Sip craft cocktails as aircraft paint trails across the twilight sky.
          </p>
          <Link 
            href="/booking" 
            className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-all"
          >
            Plan Your Visit
          </Link>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.4em] uppercase text-primary mb-8">Guest Voices</p>
          <blockquote className="text-2xl md:text-4xl font-light italic max-w-4xl mx-auto mb-8 leading-relaxed text-balance">
            {'"'}The most magical hotel experience of my life. Watching the sunset with planes 
            gracefully landing in the foreground was absolutely surreal.{'"'}
          </blockquote>
          <div>
            <p className="text-foreground">Alexandra Chen</p>
            <p className="text-sm text-muted-foreground">Travel + Leisure</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-light mb-6 text-balance">
            Begin Your Journey
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
            Secure your exclusive experience at Altitude. Limited availability ensures 
            an intimate and unforgettable stay.
          </p>
          <Link 
            href="/booking" 
            className="inline-block px-12 py-5 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-all"
          >
            Check Availability
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
