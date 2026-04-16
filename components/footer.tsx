import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-light tracking-[0.3em] uppercase mb-4">
              Altitude
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Where the extraordinary view of aviation meets world-class hospitality. 
              Experience luxury redefined with every takeoff and landing.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase mb-6 text-primary">Navigate</h4>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/booking" className="text-muted-foreground hover:text-foreground transition-colors">
                Reservations
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase mb-6 text-primary">Contact</h4>
            <div className="flex flex-col gap-3 text-muted-foreground">
              <p>1 Runway Boulevard</p>
              <p>International Airport</p>
              <p className="mt-2">+1 (555) 890-1234</p>
              <p>reservations@altitude.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Altitude Hotel. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
