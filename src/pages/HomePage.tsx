import { Link } from "react-router-dom";
import { ArrowRight, Globe, Shield, Users, Activity, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { useCountUp } from "@/hooks/useCountUp";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import ungaImage from "@/assets/unga-summit.jpg";
import logo from "@/assets/logo.png";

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

const StatItem = ({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) => {
  const { count, elementRef } = useCountUp(value);

  return (
    <div ref={elementRef} className="text-center p-6 border-r border-white/5 last:border-0 hover:bg-white/5 transition-colors duration-300">
      <div className="text-4xl md:text-5xl font-bold text-gradient mb-2 font-mono">
        {count}{suffix}
      </div>
      <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">{label}</p>
    </div>
  );
};

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section - "Dark & Sleek" */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
        {/* Abstract Gradient Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] opacity-40 animate-pulse" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[80px] opacity-30" />
        </div>

        <div className="relative section-container z-10 pt-20">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <RevealSection>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#00ffc2]" />
                System Integration Active
              </div>
            </RevealSection>

            <RevealSection delay={200}>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1] text-white">
                Truth In <span className="text-gradient">Tech</span>
              </h1>
            </RevealSection>

            <RevealSection delay={400}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light mt-6">
                Promote integrity in AI systems by educating youth on how algorithms are trained and deployed and advocating for evidence-based policies.
              </p>
            </RevealSection>

            <RevealSection delay={600} className="items-center justify-center flex flex-col sm:flex-row gap-6 pt-10">
              <Button size="xl" className="h-16 px-10 rounded-full text-lg bg-primary text-background hover:bg-primary/90 font-bold transition-transform hover:scale-105" asChild>
                <Link to="/framework"> Explore The Framework </Link>
              </Button>
              <Button variant="outline" size="xl" className="h-16 px-10 rounded-full text-lg border-white/20 text-white hover:bg-white/5" asChild>
                <Link to="/events"> Upcoming Summits </Link>
              </Button>
            </RevealSection>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-1 h-16 rounded-full bg-gradient-to-b from-transparent via-primary to-transparent" />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-white/10 bg-black/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            <StatItem value={35} label="Countries" suffix="+" />
            <StatItem value={2500} label="Youth Engaged" suffix="+" />
            <StatItem value={15} label="Policy Forums" />
            <StatItem value={50} label="Partners" suffix="+" />
          </div>
        </div>
      </section>

      {/* TRANSPARENT Framework - Exact Definitions */}
      <section className="section-padding bg-background relative">
        <div className="section-container">
          <RevealSection className="mb-20 text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">The <span className="text-gradient">TRANSPARENT</span> Framework</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our 11-step comprehensive guide for ethical AI governance.
            </p>
          </RevealSection>

          <div className="grid gap-4">
            {[
              { l: "T", t: "Truth", d: "Promote integrity in AI systems by educating youth on how algorithms are trained and deployed and advocating for evidence-based policies" },
              { l: "R", t: "Representation", d: "Ensure that youth and marginalized communities are included in discussions about AI governance and advisory boards at local and national levels" },
              { l: "A", t: "Access", d: "Develop a mechanism where access to such tools are provided on an equitable and inclusive basis" },
              { l: "N", t: "Networks", d: "Build a multi-stakeholder community which are mission-aligned to bring together the necessary resources" },
              { l: "S", t: "Safeguards", d: "Encourage the formation of guardrails in the form of governance that ensure civil liberties and privacy are protected in AI deployment" },
              { l: "P", t: "Precision", d: "Create structured, detail-oriented pathways that focus on clearly defined interventions addressing pressing issues of AI-driven surveillance and censorship." },
              { l: "A", t: "Accountability", d: "Push for oversight mechanisms that effectively hold both governments and corporations accountable for misuse and abuse of AI technologies" },
              { l: "R", t: "Resilience", d: "Design governance models that endure and contribute to long-term democratic stability" },
              { l: "E", t: "Equity", d: "Address algorithmic bias and ensuring that AI systems serve all communities fairly" },
              { l: "N", t: "Innovation", d: "Advance technological development that combines progress with responsibility and prioritizes public trust" },
              { l: "T", t: "Trust", d: "Harness truth to rebuild public trust by encouraging transparency and dialogue with all partners that allows citizens and youth, especially, to understand the systems affecting their lives" }
            ].map((item, i) => (
              <RevealSection key={i} delay={i * 50} className="group flex flex-col md:flex-row gap-6 p-6 md:p-8 rounded-2xl border border-white/5 hover:border-primary/30 hover:bg-white/5 transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-4xl font-bold text-primary font-mono">{item.l}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{item.t}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">{item.d}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Events Only */}
      <section className="section-padding bg-secondary/20 border-t border-white/5">
        <div className="section-container">
          <RevealSection className="mb-16 flex items-end justify-between">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Key <span className="text-primary">Engagements</span></h2>
              <p className="text-muted-foreground">Strategic international interventions.</p>
            </div>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Learning Planet */}
            <RevealSection className="group relative overflow-hidden rounded-2xl bg-card border border-white/10 h-full">
              <div className="aspect-[4/3] overflow-hidden bg-black relative">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
                {/* Fallback pattern if image fails */}
                <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center text-white/10 text-4xl font-bold">LP</div>
              </div>
              <div className="p-8">
                <div className="text-accent text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  Paris, France
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  UNESCO Learning Planet
                </h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  "Tracking the Times: Trust, Technology, and Transparency in Tech." A critical forum on digital governance.
                </p>
                <a href="https://www.learning-planet.org/event/truthintech-presents-tracking-the-times-trust-technology-and-transparency-in-tech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
                  View Event <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </RevealSection>

            {/* UNGA 80 */}
            <RevealSection delay={200} className="group relative overflow-hidden rounded-2xl bg-card border border-white/10 h-full">
              <div className="aspect-[4/3] overflow-hidden bg-black relative">
                <img src={ungaImage} alt="UNGA 80 Summit" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>
              <div className="p-8">
                <div className="text-accent text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  New York, USA
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  UNGA 80 Summit
                </h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  Presenting the youth perspective on AI governance to global leaders at the United Nations General Assembly.
                </p>
                <span className="text-white/40 text-sm font-mono">Coming Sep 2025</span>
              </div>
            </RevealSection>

            {/* EnviroCast Presentation */}
            <RevealSection delay={400} className="group relative overflow-hidden rounded-2xl bg-card border border-white/10 h-full">
              <div className="aspect-[4/3] overflow-hidden bg-black relative flex items-center justify-center">
                <Globe className="w-24 h-24 text-white/10" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
              </div>
              <div className="p-8">
                <div className="text-accent text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  Featured Presentation
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  Geo EnviroCast
                </h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  Showcasing data-driven insights on environmental tech governance.
                </p>
                <a href="https://geo.envirocast.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
                  Visit Platform <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />
        <div className="section-container relative z-10">
          <RevealSection>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Engage?</span></h2>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button size="xl" className="rounded-full h-14 px-10 text-lg">Contact Us</Button>
            </div>
          </RevealSection>
        </div>
      </section>
    </Layout>
  );
}
