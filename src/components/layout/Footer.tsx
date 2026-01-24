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
    <footer className="bg-primary text-primary-foreground border-t border-white/5">
      <div className="section-container pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-white/10 rounded-[2px] flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                <span className="text-white font-sans font-bold text-xl">T</span>
              </div>
              <span className="font-sans text-xl font-bold tracking-tight">TruthInTech</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              A youth-led global initiative advancing ethical AI governance, transparency,
              and democratic accountability in technology.
            </p>
          </div>

          {/* Initiative Links */}
          <div className="lg:pl-8">
            <h3 className="font-bold mb-6 text-xs uppercase tracking-widest text-accent">
              Initiative
            </h3>
            <ul className="space-y-4">
              {footerLinks.initiative.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-bold mb-6 text-xs uppercase tracking-widest text-accent">
              Resources
            </h3>
            <ul className="space-y-4">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div>
            <h3 className="font-bold mb-6 text-xs uppercase tracking-widest text-accent">
              Connect
            </h3>
            <ul className="space-y-4">
              {footerLinks.connect.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} TruthInTech. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-xs text-primary-foreground/40">
            <Link to="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link to="#" className="hover:text-white transition-colors">
              Cookie Preferences
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
