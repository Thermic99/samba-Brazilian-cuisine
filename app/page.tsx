import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Clock, Star } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const favoriteImages = [
    "/1.png",
    "/2.png",
    "/3.png",
    "/4.png",
    "/5.png",
    "/6.png",
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-4 left-4 right-4 md:left-8 md:right-8 z-50 bg-primary/95 backdrop-blur-sm text-primary-foreground shadow-2xl rounded-full max-w-7xl mx-auto border border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Left side - Navigation Links */}
            <nav className="hidden md:flex gap-6">
              <a href="#menu" className="hover:text-secondary transition-colors font-handelson text-xl">
                Menu
              </a>
              <a href="#about" className="hover:text-secondary transition-colors font-handelson text-xl">
                About
              </a>
              <a href="#location" className="hover:text-secondary transition-colors font-handelson text-xl">
                Location
              </a>
            </nav>

            {/* Center - Company Logo */}
            <div className="flex-1 flex justify-center md:pl-20">
              <Image
                src="/company-name-logo.png"
                alt="Samba Brazilian Cuisine"
                width={400}
                height={100}
                className="h-14 w-auto"
                priority
              />
            </div>

            {/* Right side - Order Now Button */}
            <Button
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-handelson text-lg px-6 py-2 h-auto rounded-full"
              asChild
            >
              <a
                href="https://order.online/store/samba-brazilian-cuisine-37994175?hideModal=true&pickup=true&rwg_token=AFd1xnGbnRpLOSF8ABE0clOKm4tBsrg9KUGp3ocrSuEtMqfavpTwAwgi5Nv1nvvqZxuAWCYyWCoPIbvWdtpXdoBGmN29ZC5gKA%3D%3D&utm_source=gfo"
                target="_blank"
                rel="noopener noreferrer"
              >
                Order Now
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-background.jpg"
            alt="Samba Brazilian Cuisine Food"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10 pt-32">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-8">
              <Image
                src="/Brasil Flag.png"
                alt="Brazil Flag"
                width={240}
                height={160}
                className="w-auto h-52 shadow-lg"
              />
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
              {"Taste the Spirit of Brazil"}
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
              >
                View Menu
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-primary hover:bg-white/90 border-2 text-lg px-8 py-6"
              >
                Find Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-primary/20 hover:border-primary transition-all">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">Authentic Recipes</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Traditional Brazilian recipes passed down through generations
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-primary/20 hover:border-primary transition-all">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">Fresh Daily</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Made fresh every day with premium quality ingredients
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-primary/20 hover:border-primary transition-all">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">Local & Mobile</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Find us around town bringing Brazil to your neighborhood
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Meet the Owner Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[3/4] md:aspect-square w-full max-w-[400px] mx-auto overflow-hidden rounded-2xl shadow-xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <Image src="/Rodrigo.png" alt="Rodrigo - Owner of Samba" fill className="object-cover" />
            </div>
            <div className="space-y-6 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-balance">Meet Rodrigo</h2>
              <p className="text-xl font-medium text-primary">Bringing the Spirit of Rio to You</p>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                <p>
                  Born and raised in the vibrant streets of <strong>Rio de Janeiro</strong>, Rodrigo grew up surrounded
                  by the rhythm of samba and the irresistible aromas of his grandmother's kitchen.
                </p>
                <p>
                  From an early age, he learned that food in Brazil isn't just about sustenance—it's about joy,
                  community, and celebration. Watching his family gather around pots of bubbling Feijoada and trays of
                  fresh Pão de Queijo sparked a lifelong passion for culinary storytelling.
                </p>
                <p>
                  Now calling this city his second home, Rodrigo is on a mission to share the warmth of Brazilian
                  hospitality. Every dish served at Samba Brazilian Cuisine carries a piece of his history, crafted to
                  transport you straight to the sunny beaches of Rio with every bite.
                </p>
              </div>
              <div className="pt-4">
                <Image
                  src="/signature.png" // Placeholder or remove if not available, using text for now or just a nice div
                  alt=""
                  width={150}
                  height={50}
                  className="hidden" // Hiding since we don't have a signature image, but structure is there if needed.
                />
                <p className="font-handelson text-3xl text-primary transform -rotate-6 inline-block">Rodrigo Santos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Favorites</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Discover the vibrant flavors of Brazil with our carefully crafted dishes
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favoriteImages.map((image, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow border-2 border-border group">
                <div className="relative h-64 md:h-80 bg-muted">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`Favorite dish ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <Image
                src="/company-name-logo.png"
                alt="Samba Brazilian Cuisine"
                width={150}
                height={150}
                className="mx-auto rounded-full bg-white p-2"
              />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About Samba Brazilian Cuisine</h2>
            <p className="text-xl leading-relaxed mb-6 text-balance">
              We bring the authentic taste of Brazil to your neighborhood with our mobile food truck. Our passion is
              sharing the rich culinary traditions of Brazilian cuisine, from savory picanha to sweet açaí bowls.
            </p>
            <p className="text-xl leading-relaxed text-balance">
              Every dish is prepared with love, using traditional recipes and the freshest ingredients. Join us for a
              taste of Brazil and experience the warmth of Brazilian hospitality!
            </p>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-balance">Find Us</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2 border-primary">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <MapPin className="w-6 h-6 text-primary" />
                    Location
                  </h3>
                  <p className="text-lg mb-4 leading-relaxed">
                    6508 McNeil Dr, <br />
                    Austin, TX 78729
                  </p>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    asChild
                  >
                    <a
                      href="https://www.google.com/maps/place/Samba+Brazilian+Cuisine/@30.4398212,-97.756723,17z/data=!3m1!4b1!4m6!3m5!1s0x8644b5eb190fc0c1:0x47e0826f86b4d9c6!8m2!3d30.4398212!4d-97.7541481!16s%2Fg%2F11vq_2qrx1?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      View on Google Maps
                    </a>
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-2 border-accent">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Clock className="w-6 h-6 text-accent" />
                    Hours
                  </h3>
                  <div className="space-y-3 text-lg">
                    <div className="flex justify-between">
                      <span className="font-medium">Monday:</span>
                      <span>Closed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Tuesday:</span>
                      <span>11am - 9pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Wed - Thu:</span>
                      <span>11am - 10pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Fri - Sat:</span>
                      <span>11am - 11pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Sunday:</span>
                      <span>11am - 5pm</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="mt-8 text-center">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
                <a href="tel:5122039895">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Us: (512) 203-9895
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Samba Brazilian Cuisine</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                Bringing authentic Brazilian flavors to your neighborhood
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="#menu" className="hover:text-secondary transition-colors">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-secondary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#location" className="hover:text-secondary transition-colors">
                    Location
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Follow Us</h3>
              <p className="text-primary-foreground/80 mb-4 leading-relaxed">
                Stay updated on our locations and specials
              </p>
              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="bg-white text-primary hover:bg-white/90">
                  F
                </Button>
                <Button variant="outline" size="icon" className="bg-white text-primary hover:bg-white/90">
                  I
                </Button>
                <Button variant="outline" size="icon" className="bg-white text-primary hover:bg-white/90">
                  T
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/80">
            <p>© 2026 Samba Brazilian Cuisine. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
