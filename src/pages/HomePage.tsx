import { Link } from "react-router-dom";
import { ArrowRight, Globe, Users, ExternalLink, AlertTriangle, Play, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { useCountUp } from "@/hooks/useCountUp";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import ungaImage from "@/assets/unga-summit.jpg";
import lpWhiteFlyer from "@/assets/lp-white.png";
import founderProfile from "@/assets/founder-new.png";
import sdsnLogo from "@/assets/sdsn-logo.png";

// Reusable animated section component
const RevealSection = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref}
      className={cn("reveal-hidden", isVisible && "reveal-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Tabs Component for Statistics
const StatTabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const stats = [
    {
      title: "Youth Demand Action",
      percentage: "80%",
      source: "Time Magazine / Center for Youth and AI (2024)",
      icon: Users,
      color: "text-emerald-400",
      content: "US teens believe that lawmakers should address the dangers of AI through legislation, ranking the risk of AI ahead of issues such as climate change and inequality."
    },
    {
      title: "Global Regulation Gap",
      percentage: "43%",
      source: "Statista (2025)",
      icon: Globe,
      color: "text-blue-400",
      content: "Only a minority of countries believe current AI regulation is adequate. Legal frameworks are failing to keep pace with the rapid development of generative technologies."
    },
    {
      title: "Declining Public Trust",
      percentage: "Low",
      source: "Stanford AI Index (2025)",
      icon: AlertTriangle,
      color: "text-purple-400",
      content: "Public concern about the risks of AI has grown tremendously, with trust in AI fairness and freedom from discrimination declining sharply across demographics."
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto bg-white/5 rounded-2xl border border-white/10 overflow-hidden backdrop-blur-sm">
      <div className="flex border-b border-white/10 overflow-x-auto">
        {stats.map((stat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={cn(
              "flex-1 px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap",
              activeTab === idx ? "bg-white/10 text-white border-b-2 border-primary" : "text-muted-foreground hover:bg-white/5 hover:text-white"
            )}
          >
            {stat.title}
          </button>
        ))}
      </div>
      <div className="p-8 md:p-12 min-h-[300px] flex flex-col justify-center relative">
        {stats.map((stat, idx) => (
          <div key={idx} className={cn("transition-all duration-500 absolute inset-0 p-8 md:p-12 flex flex-col justify-center", activeTab === idx ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-8 absolute pointer-events-none")}>
            <div className="flex items-start justify-between mb-6">
              <div className={cn("p-3 rounded-lg bg-white/5", stat.color)}>
                <stat.icon className="h-8 w-8" />
              </div>
              <div className={cn("text-6xl font-black font-mono", stat.color)}>
                {stat.percentage}
              </div>
            </div>
            <blockquote className="text-xl md:text-2xl font-light leading-relaxed text-white mb-6 border-l-4 border-white/10 pl-6">
              "{stat.content}"
            </blockquote>
            <div className="text-sm font-mono text-muted-foreground tracking-wide uppercase">
              Source: {stat.source}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FloatingVideoWidget = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50 animate-fade-in">
      <div className="relative group">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute -top-2 -right-2 bg-black/80 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity border border-white/20 z-10"
        >
          <X className="w-3 h-3" />
        </button>
        <a
          href="https://drive.google.com/file/d/1tQAIGxJ6KrVE7EoQLaVZ43Bfo6ccaj9_/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 hover:border-emerald-500/50 shadow-2xl transition-all hover:scale-105"
        >
          <div className="h-10 w-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
            <Play className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
          </div>
          <div className="text-left">
            <p className="text-xs text-emerald-400 font-bold tracking-wider uppercase">New Release</p>
            <p className="text-sm font-bold text-white">UNESCO Summit Recap</p>
          </div>
        </a>
      </div>
    </div>
  );
};

export default function HomePage() {
  return (
    <Layout>
      <FloatingVideoWidget />
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
        <ParticleBackground />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle gradient overlays to soften the particles at edges, optional */}
          <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative section-container z-10 flex flex-col items-center">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <RevealSection>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_15px_#34d399]" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                  Global Initiative Active
                </span>
              </div>
            </RevealSection>

            <RevealSection delay={200}>
              <h1 className="text-6xl md:text-7xl lg:text-9xl font-bold tracking-tight leading-[0.9] text-white">
                Truth<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400">InTech</span>
              </h1>
            </RevealSection>

            <RevealSection delay={400}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light mt-8">
                Promote integrity in AI systems by educating youth on how algorithms are trained and deployed, and advocating for <span className="text-emerald-400 font-medium">evidence-based policies</span>.
              </p>
            </RevealSection>

            <RevealSection delay={500}>
              {/* SDSN Logo Integration */}
              <div className="flex flex-col items-center gap-3 mt-8 opacity-80 hover:opacity-100 transition-opacity">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Network Member of</p>
                <img src={sdsnLogo} alt="UN SDSN" className="h-16 md:h-20 w-auto filter grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
            </RevealSection>

            <RevealSection delay={600} className="items-center justify-center flex flex-col sm:flex-row gap-6 pt-12">
              <Button size="xl" className="h-16 px-12 rounded-full text-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold border-0 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all hover:scale-105" asChild>
                <Link to="/framework"> Our Framework </Link>
              </Button>
              <Button variant="outline" size="xl" className="h-16 px-12 rounded-full text-lg border-white/10 text-white hover:bg-white/5 backdrop-blur-sm" asChild>
                <Link to="/events"> Summit Schedule </Link>
              </Button>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* The Urgency (Statistics) */}
      <section className="section-padding bg-gradient-to-b from-background to-secondary/30 border-t border-white/5 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

        <div className="section-container">
          <RevealSection className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Now?</span></h2>
            <p className="text-muted-foreground text-lg">The window for effective governance is closing.</p>
          </RevealSection>

          <RevealSection delay={200}>
            <StatTabs />
          </RevealSection>
        </div>
      </section>

      {/* Founder / About Section - Creative Static */}
      <section className="section-padding relative overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
          <div className="absolute top-0 left-0 w-full h-full animate-[pulse_8s_ease-in-out_infinite] bg-[radial-gradient(circle_800px_at_100%_200px,#3b82f61a,transparent)]" />
        </div>

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block px-3 py-1 mb-6 border border-cyan-500/30 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-bold tracking-widest uppercase shadow-[0_0_10px_rgba(34,211,238,0.2)]">
                Visionary Leadership
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in">Driven by Experience</h2>
              <div className="prose prose-invert prose-lg text-muted-foreground">
                <p className="mb-6">
                  "As a <span className="text-white font-medium">Youth Delegate</span>, I've seen firsthand the disconnect between technological acceleration and regulatory lethargy."
                </p>
                <p className="mb-8">
                  TruthInTech was founded by <span className="text-white font-medium">Long Nguyen</span> to bridge this gap. Our advocacy is informed by direct participation in high-level global forums:
                </p>
                <ul className="space-y-4">
                  {[
                    "High-level forums at Columbia University",
                    "Cornell Climate Week Conference",
                    "Deloitte Governance Summits",
                    "UNGA 80 Science Summit"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 flex gap-4">
                <a href="mailto:blnguyen2918@gmail.com" className="px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors">
                  Contact Long
                </a>
                <a href="https://www.linkedin.com/in/long-nguyen4/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-[#0077b5]/10 hover:bg-[#0077b5]/20 border border-[#0077b5]/30 text-[#0077b5] font-medium transition-colors">
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Profile Picture - using the new glow image */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-in">
              <div className="relative w-80 h-80 md:w-96 md:h-96 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-emerald-500 rounded-full opacity-30 blur-[60px] group-hover:opacity-50 transition-opacity duration-700" />
                <img
                  src={founderProfile}
                  alt="Long Nguyen"
                  className="relative w-full h-full object-cover rounded-full border border-white/20 shadow-2xl"
                />
                <div className="absolute -bottom-4 -left-4 bg-black/80 border border-cyan-500/30 p-4 rounded-xl backdrop-blur-md">
                  <p className="text-white font-bold text-lg">Long Nguyen</p>
                  <p className="text-xs text-cyan-400 uppercase tracking-widest font-bold">Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Preview */}
      <section className="section-padding bg-secondary/10 border-t border-white/5">
        <div className="section-container">
          <RevealSection className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Engagements</span></h2>
              <p className="text-muted-foreground">Strategic international interventions.</p>
            </div>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Learning Planet - White Flyer */}
            <RevealSection className="group relative rounded-2xl bg-white border border-white/10 overflow-hidden hover:border-emerald-500/50 transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img src={lpWhiteFlyer} alt="Learning Planet Festival" className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute bottom-0 left-0 p-6 z-10 w-full bg-gradient-to-t from-black/80 to-transparent pt-20">
                  <div className="text-emerald-400 text-xs font-bold tracking-widest uppercase mb-2">Paris, France</div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">UNESCO Learning Planet</h3>
                  <a href="https://www.learning-planet.org/event/truthintech-presents-tracking-the-times-trust-technology-and-transparency-in-tech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-emerald-400 hover:text-white transition-colors mt-2">
                    Register Now <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </div>
              </div>
            </RevealSection>

            {/* UNGA 80 */}
            <RevealSection delay={200} className="group relative rounded-2xl bg-black border border-white/10 overflow-hidden hover:border-blue-500/50 transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img src={ungaImage} alt="UNGA 80 Summit" className="object-cover w-full h-full opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 z-10 w-full">
                  <div className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-2">New York, USA</div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">UNGA 80 Summit</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3">Presenting youth perspectives on AI governance to global leaders.</p>
                </div>
              </div>
            </RevealSection>

            {/* EnviroCast -  Clean Dark Card (No Overlay Issue) */}
            <RevealSection delay={400} className="group relative rounded-2xl bg-[#0a0a1a] border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all duration-500 flex flex-col">
              <div className="flex-1 p-8 flex flex-col justify-center items-center text-center relative z-10">
                <div className="w-24 h-24 rounded-full bg-indigo-900/30 flex items-center justify-center mb-6 group-hover:bg-indigo-900/50 transition-colors">
                  <Globe className="w-12 h-12 text-indigo-400 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Geo EnviroCast</h3>
                <p className="text-sm text-indigo-200/80 mb-6 font-medium leading-relaxed max-w-[200px]">
                  Data-driven insights on environmental tech governance.
                </p>
                <Button variant="outline" className="rounded-full border-indigo-500/30 text-indigo-300 hover:text-white hover:bg-indigo-500/20" asChild>
                  <a href="https://geo.envirocast.org/" target="_blank" rel="noopener noreferrer">
                    Launch Platform
                  </a>
                </Button>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Join Mission */}
      <section className="py-24 text-center bg-black relative">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <RevealSection>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">Join the <span className="text-emerald-400">Movement</span></h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="mailto:blnguyen2918@gmail.com" className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform">
              Contact Us
            </a>
          </div>
        </RevealSection>
      </section>
    </Layout>
  );
}
