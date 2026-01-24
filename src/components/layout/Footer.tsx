import { Link } from "react-router-dom";
import { ArrowRight, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 pt-16 pb-8">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link to="/" className="block mb-6">
              <img src={logo} alt="TruthInTech" className="h-8 w-auto mix-blend-screen" />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Building a future where technology serves democratic values through education, policy, and global dialogue.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link to="/framework" className="hover:text-primary transition-colors">The Framework</Link></li>
              <li><Link to="/events" className="hover:text-primary transition-colors">Global Events</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Our Mission</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Partners</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Policy Briefs</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Press Kit</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Newsletter</h4>
            <p className="text-xs text-muted-foreground mb-4">
              Latest insights on AI governance.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="bg-white/5 border-none text-white text-sm px-4 py-2 rounded-l-md w-full focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary text-black px-4 rounded-r-md font-bold hover:brightness-110">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TruthInTech. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
