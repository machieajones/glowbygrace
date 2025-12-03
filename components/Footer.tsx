import { Heart } from "lucide-react";
import logo from "figma:asset/ccf7beadc72e3ffd64a0d9d9cb20ff0c85fa8e9e.png";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img src={logo} alt="Glow by Grace" className="h-12 w-auto mb-4 brightness-0 invert" />
            <p className="text-background/80">
              Experience luxury and relaxation in our tranquil beauty sanctuary.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-secondary">Quick Links</h4>
            <ul className="space-y-2 text-background/80">
              <li>About Us</li>
              <li>Services</li>
              <li>Gift Cards</li>
              <li>Reviews</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-secondary">Connect</h4>
            <ul className="space-y-2 text-background/80">
              <li>Instagram</li>
              <li>Facebook</li>
              <li>Pinterest</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/70">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4" /> for beauty and wellness
          </p>
          <p className="mt-2">© 2025 Glow by Grace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}