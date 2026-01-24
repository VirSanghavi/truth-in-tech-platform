import { Link } from "react-router-dom";

const footerLinks = {
  initiative: [
    { name: "About", href: "/about" },
    { name: "Framework", href: "/framework" },
    { name: "Events", href: "/events" },
  ],
  resources: [
    { name: "Policy Briefs", href: "#" },
    { name: "Research", href: "#" },
    { name: "Educational Materials", href: "#" },
  ],
  connect: [
    { name: "Contact", href: "#" },
    { name: "Newsletter", href: "#" },
    { name: "Partner With Us", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-foreground rounded-sm flex items-center justify-center">
                <span className="text-primary font-display font-bold text-lg">T</span>
              </div>
              <span className="font-display text-xl font-semibold">TruthInTech</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              A youth-led global initiative advancing ethical AI governance, transparency, 
              and democratic accountability in technology.
            </p>
          </div>

          {/* Initiative Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gold">
              Initiative
            </h3>
            <ul className="space-y-3">
              {footerLinks.initiative.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gold">
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gold">
              Connect
            </h3>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} TruthInTech. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/50">
            <Link to="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="hover:text-primary-foreground transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
