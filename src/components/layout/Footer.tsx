import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Mail } from "lucide-react";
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
              <a href="https://www.linkedin.com/in/long-nguyen4/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#0077b5] hover:text-white transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="mailto:truthintech.1@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-emerald-500 hover:text-black transition-colors">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link to="/framework" className="hover:text-emerald-400 transition-colors">The Framework</Link></li>
              <li><Link to="/events" className="hover:text-emerald-400 transition-colors">Global Events</Link></li>
              <li><Link to="/proposal" className="hover:text-emerald-400 transition-colors">Houston AI Proposal</Link></li>
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">Our Mission</Link></li>
              <li><Link to="/curriculum" className="hover:text-emerald-400 transition-colors">Curriculum Dev</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400" />
                <a href="mailto:truthintech.1@gmail.com" className="hover:text-white transition-colors">truthintech.1@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-blue-400" />
                <a href="https://www.linkedin.com/in/long-nguyen4/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn Profile</a>
              </li>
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
                className="bg-white/5 border-none text-white text-sm px-4 py-2 rounded-l-md w-full focus:ring-1 focus:ring-emerald-500"
              />
              <button className="bg-emerald-500 text-black px-4 rounded-r-md font-bold hover:brightness-110">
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
