import { Link } from "wouter";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">
              Ananta Furniture
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Your Space, Our Signature. Crafting premium PVC & UPVC furniture with excellence and elegance.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 1234567890</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@anantafurniture.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-accent text-sm font-semibold uppercase tracking-wider mb-4 text-foreground">
              Quick Links
            </h3>
            <div className="space-y-2">
              <Link href="/about" data-testid="footer-link-about">
                <span className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </span>
              </Link>
              <Link href="/services" data-testid="footer-link-services">
                <span className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Our Services
                </span>
              </Link>
              <Link href="/catalog" data-testid="footer-link-catalog">
                <span className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Product Catalog
                </span>
              </Link>
              <Link href="/gallery" data-testid="footer-link-gallery">
                <span className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Gallery
                </span>
              </Link>
              <Link href="/contact" data-testid="footer-link-contact">
                <span className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </span>
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-accent text-sm font-semibold uppercase tracking-wider mb-4 text-foreground">
              Stay Updated
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to our newsletter for latest designs and offers.
            </p>
            <div className="flex gap-2 mb-6">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
                data-testid="input-newsletter-email"
              />
              <Button className="bg-primary text-primary-foreground" data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="button-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="button-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="button-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Ananta Furniture & Interiors. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <span className="hover:text-primary transition-colors cursor-pointer">
                Privacy Policy
              </span>
              <span className="hover:text-primary transition-colors cursor-pointer">
                Terms of Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
