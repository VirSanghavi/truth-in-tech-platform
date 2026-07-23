import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Framework", href: "/framework" },
  { name: "Action", href: "/action" },
  { name: "Events", href: "/events" },
  { name: "AI Proposal", href: "/proposal" },
  { name: "About", href: "/about" },
  { name: "Curriculum Dev", href: "/curriculum" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-9 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
      scrolled ? "bg-background/80 backdrop-blur-lg border-white/10 py-3 md:py-4" : "bg-transparent py-4 md:py-6"
    )}>
      <nav className="section-container flex items-center gap-5 md:gap-8 overflow-hidden" aria-label="Global">
        <Link to="/" className="flex items-center z-50 shrink-0">
          <img src={logo} alt="TruthInTech" className="h-8 md:h-10 w-auto" />
        </Link>

        {/* Scrollable Nav */}
        <div className="flex items-center gap-5 md:gap-8 overflow-x-auto scrollbar-hide flex-1 justify-start md:justify-end pt-1 pb-1 md:py-0 mask-image-right">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary whitespace-nowrap",
                location.pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Button variant="default" size="sm" className="rounded-full bg-white text-black hover:bg-white/90 whitespace-nowrap shrink-0 hidden md:inline-flex">
            Join Us
          </Button>
        </div>
      </nav>
    </header>
  );
}
