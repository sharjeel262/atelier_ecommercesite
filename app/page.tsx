import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center bg-secondary">
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 to-background/60" />
        <div className="relative z-10 text-center space-y-6 px-4 max-w-3xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl font-light tracking-tight text-balance">
            Curated essentials for elevated living
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
            Discover thoughtfully designed pieces that bring warmth and sophistication to your space
          </p>
          <Button size="lg" className="gap-2 mt-4">
            Explore Collection
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 lg:px-8 py-16 md:py-24">
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight">Featured Collection</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Each piece is carefully selected for its craftsmanship, materials, and timeless design
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/50 mt-24">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-light">ATELIER</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Bringing timeless design and exceptional craftsmanship to your home
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm uppercase tracking-wider font-light">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Shipping
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Returns
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm uppercase tracking-wider font-light">Newsletter</h4>
              <p className="text-sm text-muted-foreground">Subscribe for updates and exclusive offers</p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Atelier. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
