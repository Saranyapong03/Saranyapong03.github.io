"use client"

import { useState } from "react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Calendar, Users, Plane, Check } from "lucide-react"

const suites = [
  {
    name: "Runway View Suite",
    description: "Elegant suite with direct runway views and modern amenities",
    size: "45 m²",
    price: 450,
    features: ["King bed", "Runway view", "Rain shower", "Mini bar"]
  },
  {
    name: "Aviation Suite",
    description: "Spacious accommodation with panoramic airport vistas",
    size: "65 m²",
    price: 650,
    features: ["King bed", "Living area", "Bathtub & shower", "Premium minibar", "Lounge access"]
  },
  {
    name: "Penthouse Sky Suite",
    description: "The pinnacle of luxury with 270-degree runway panorama",
    size: "120 m²",
    price: 1200,
    features: ["Master bedroom", "Private terrace", "Butler service", "Jacuzzi", "Private dining"]
  }
]

export default function BookingPage() {
  const [selectedSuite, setSelectedSuite] = useState(1)
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/suite-view.jpg"
            alt="Luxury suite"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">Reservations</p>
          <h1 className="text-4xl md:text-6xl font-light text-balance">
            Book Your Escape
          </h1>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Date Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="relative">
                <label className="block text-sm tracking-[0.15em] uppercase text-muted-foreground mb-3">
                  Check In
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="relative">
                <label className="block text-sm tracking-[0.15em] uppercase text-muted-foreground mb-3">
                  Check Out
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="relative">
                <label className="block text-sm tracking-[0.15em] uppercase text-muted-foreground mb-3">
                  Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Suite Selection */}
            <div className="mb-12">
              <h2 className="text-2xl font-light mb-8 text-center">Select Your Suite</h2>
              <div className="grid grid-cols-1 gap-6">
                {suites.map((suite, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedSuite(index)}
                    className={`p-6 md:p-8 border cursor-pointer transition-all ${
                      selectedSuite === index 
                        ? "border-primary bg-primary/5" 
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Plane className="w-5 h-5 text-primary" />
                          <h3 className="text-xl font-light">{suite.name}</h3>
                        </div>
                        <p className="text-muted-foreground text-sm mb-4">{suite.description}</p>
                        <div className="flex flex-wrap gap-3">
                          {suite.features.map((feature, i) => (
                            <span 
                              key={i}
                              className="flex items-center gap-1.5 text-xs text-muted-foreground"
                            >
                              <Check className="w-3 h-3 text-primary" />
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground mb-1">{suite.size}</p>
                        <p className="text-3xl font-light text-primary">${suite.price}</p>
                        <p className="text-xs text-muted-foreground">per night</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary & Book */}
            <div className="border border-border p-8">
              <h3 className="text-xl font-light mb-6">Reservation Summary</h3>
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Suite</span>
                  <span>{suites[selectedSuite].name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Guests</span>
                  <span>{guests} Guest{parseInt(guests) > 1 ? "s" : ""}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Check In</span>
                  <span>{checkIn || "Select date"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Check Out</span>
                  <span>{checkOut || "Select date"}</span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between">
                  <span className="text-muted-foreground">Estimated Total</span>
                  <span className="text-xl text-primary">${suites[selectedSuite].price}/night</span>
                </div>
              </div>
              <button className="w-full py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-all">
                Complete Reservation
              </button>
              <p className="text-center text-xs text-muted-foreground mt-4">
                Free cancellation up to 48 hours before check-in
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">Included</p>
            <h2 className="text-3xl md:text-4xl font-light">Every Stay Includes</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              "Complimentary breakfast",
              "Airport transfers",
              "High-speed WiFi",
              "Fitness center access",
              "Concierge service",
              "Welcome amenities",
              "Evening turndown",
              "24/7 room service"
            ].map((amenity, index) => (
              <div key={index} className="flex items-center gap-3 text-sm">
                <Check className="w-4 h-4 text-primary shrink-0" />
                <span className="text-muted-foreground">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
