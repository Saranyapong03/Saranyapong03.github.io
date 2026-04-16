"use client"

import { useState } from "react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Thank you for your message. We will respond within 24 hours.")
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/lounge.jpg"
            alt="Hotel lounge"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">Get in Touch</p>
          <h1 className="text-4xl md:text-6xl font-light text-balance">
            Contact Us
          </h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-light mb-8">We&apos;d Love to Hear From You</h2>
              <p className="text-muted-foreground leading-relaxed mb-12">
                Whether you have a question about reservations, special requests, 
                or simply want to learn more about Altitude, our concierge team 
                is here to assist you.
              </p>

              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-light mb-1">Location</h3>
                    <p className="text-muted-foreground text-sm">
                      1 Runway Boulevard<br />
                      International Airport Terminal 3<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-light mb-1">Phone</h3>
                    <p className="text-muted-foreground text-sm">
                      Reservations: +1 (555) 890-1234<br />
                      Concierge: +1 (555) 890-1235
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-light mb-1">Email</h3>
                    <p className="text-muted-foreground text-sm">
                      reservations@altitude.com<br />
                      concierge@altitude.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-light mb-1">Hours</h3>
                    <p className="text-muted-foreground text-sm">
                      24/7 Concierge Service<br />
                      Check-in: 3:00 PM | Check-out: 12:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="border border-border p-8 md:p-10">
              <h3 className="text-2xl font-light mb-8">Send a Message</h3>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm tracking-[0.15em] uppercase text-muted-foreground mb-3">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-4 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm tracking-[0.15em] uppercase text-muted-foreground mb-3">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-4 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm tracking-[0.15em] uppercase text-muted-foreground mb-3">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-4 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm tracking-[0.15em] uppercase text-muted-foreground mb-3">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      className="w-full px-4 py-4 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select a topic</option>
                      <option value="reservation">Reservation Inquiry</option>
                      <option value="special">Special Requests</option>
                      <option value="dining">Restaurant Booking</option>
                      <option value="events">Events & Meetings</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm tracking-[0.15em] uppercase text-muted-foreground mb-3">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-4 bg-input border border-border text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                    placeholder="How can we assist you?"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-secondary relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground">
              Located at International Airport Terminal 3
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Direct access from arrivals and departures
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">Support</p>
            <h2 className="text-3xl md:text-4xl font-light">Frequently Asked</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {[
              {
                q: "What is the check-in and check-out time?",
                a: "Check-in begins at 3:00 PM and check-out is at 12:00 PM. Early check-in and late check-out may be arranged based on availability."
              },
              {
                q: "Is airport transfer included?",
                a: "Yes, complimentary luxury airport transfers are included with all suite bookings. Simply provide your flight details."
              },
              {
                q: "Do all rooms have runway views?",
                a: "Yes, every suite at Altitude features floor-to-ceiling windows with direct views of the runway and aircraft operations."
              },
              {
                q: "Is there soundproofing in the rooms?",
                a: "Absolutely. Our suites feature triple-glazed windows and advanced soundproofing, allowing you to enjoy the views in complete tranquility."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-border py-6">
                <h3 className="text-lg font-light mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
