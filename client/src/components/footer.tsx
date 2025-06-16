import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";

export default function Footer() {
  const footerSections = [
    {
      title: "Shop",
      links: [
        { name: "Women", href: "/products?gender=Women" },
        { name: "Men", href: "/products?gender=Men" },
        { name: "Designers", href: "/products?sortBy=rating" },
        { name: "New Arrivals", href: "/products?isNew=true" },
        { name: "Sale", href: "/products?onSale=true" },
      ],
    },
    {
      title: "Features",
      links: [
        { name: "Price Tracking", href: "#" },
        { name: "Style Recommendations", href: "#" },
        { name: "Brand Discovery", href: "#" },
        { name: "Mobile App", href: "#" },
        { name: "Size Guide", href: "#" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "#" },
        { name: "FAQ", href: "#" },
        { name: "Shipping Info", href: "#" },
        { name: "Returns", href: "#" },
        { name: "Privacy Policy", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-pure-black text-white py-16 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="elegant-heading text-2xl text-white mb-4">FashionSense</h3>
            <p className="premium-text text-gray-300 mb-6">
              Your premium fashion destination. Compare prices across 17,000+ brands
              and discover your perfect style.
            </p>
            <div className="flex space-x-4">
              {["instagram", "twitter", "facebook", "pinterest"].map((social) => (
                <Button
                  key={social}
                  variant="ghost"
                  size="icon"
                  className="text-gray-300 hover:text-white elegant-hover"
                >
                  <div className="h-5 w-5" />
                </Button>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="elegant-heading text-lg text-white mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="premium-text text-gray-300 hover:text-white elegant-hover transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="text-center">
            <h4 className="elegant-heading text-xl text-white mb-4">Stay in Style</h4>
            <p className="premium-text text-gray-300 mb-6">
              Get the latest fashion trends and exclusive deals delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-charcoal border-dark-gray focus:ring-white focus:border-white text-white placeholder-gray-400"
              />
              <Button className="gradient-monochrome text-white hover:bg-charcoal rounded-full px-8 elegant-hover">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="premium-text text-gray-400 text-sm">
            © 2024 FashionSense. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="premium-text text-gray-400 text-sm">We accept:</span>
            <div className="flex space-x-3">
              {["visa", "mastercard", "amex", "paypal"].map((payment) => (
                <div
                  key={payment}
                  className="w-8 h-5 bg-silver rounded flex items-center justify-center text-xs text-charcoal font-medium"
                >
                  {payment.slice(0, 2).toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
