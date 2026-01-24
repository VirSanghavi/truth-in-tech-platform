import { Link } from "react-router-dom";
import { ArrowRight, Globe, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { useCountUp } from "@/hooks/useCountUp";

const StatItem = ({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) => {
  const { count, elementRef } = useCountUp(value);

  return (
    <div ref={elementRef} className="text-center p-6 border-l border-primary/10 first:border-0 md:border-l-0 md:border-r last:border-0">
      <div className="font-sans text-4xl md:text-5xl font-bold text-primary mb-2 tracking-tight">
        {count}{suffix}
      </div>
      <p className="text-muted-foreground font-medium uppercase tracking-wide text-xs">{label}</p>
    </div>
  );
};

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section - Minimalist & Authoritative */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-background">
        {/* Subtle Background Element */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="relative section-container py-20 md:py-32 z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-primary/80 border border-primary/5 text-xs font-semibold tracking-wide uppercase mb-4">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Presented at UNGA80 & UNESCO Learning Planet 2026
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary tracking-tight leading-[1.1] text-balance">
              Building Trust in the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Age of Intelligence
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
              We provide the framework for democratic societies to govern artificial intelligence with transparency, accountability, and ethical rigor.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button variant="default" size="xl" className="h-14 px-8 text-lg rounded-full" asChild>
                <Link to="/framework">
                  Explore the Framework
                </Link>
              </Button>
              <Button variant="outline" size="xl" className="h-14 px-8 text-lg rounded-full border-primary/20 hover:bg-secondary" asChild>
                <Link to="/events">
                  View Upcoming Forums <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Clean & Numerical */}
      <section className="border-y border-primary/5 bg-secondary/30">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x-0 md:divide-x divide-primary/5">
            <StatItem value={35} label="Countries Represented" suffix="+" />
            <StatItem value={2500} label="Participants Engaged" suffix="+" />
            <StatItem value={15} label="Policy Forums" />
            <StatItem value={50} label="Partner Organizations" suffix="+" />
          </div>
        </div>
      </section>

      {/* The Governance Gap */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-5 sticky top-24">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 tracking-tight">
                The Governance Gap
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                As AI systems scale globally, traditional regulatory mechanisms are failing to keep pace. This disconnect creates systemic risks for privacy, democracy, and human rights.
              </p>
              <Button variant="link" className="p-0 h-auto text-accent hover:text-primary font-semibold text-lg" asChild>
                <Link to="/about">Read our full Position Paper &rarr;</Link>
              </Button>
            </div>

            <div className="lg:col-span-7 grid gap-8">
              {[
                {
                  icon: Shield,
                  title: "Surveillance & Privacy",
                  description: "Mass data collection operates without meaningful consent, challenging the boundaries of personal freedom."
                },
                {
                  icon: Users,
                  title: "Democratic Accountability",
                  description: "Algorithmic decision-making obscures responsibility, making it difficult for citizens to challenge outcomes."
                },
                {
                  icon: Globe,
                  title: "Cross-Border Jurisdiction",
                  description: "Technology companies operate transnationally, while oversight remains fragmented by national borders."
                }
              ].map((item) => (
                <div key={item.title} className="group p-8 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors duration-300 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Framework Preview */}
      <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
        {/* Abstract geometric pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}
        />

        <div className="section-container relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-accent font-bold tracking-widest uppercase text-xs mb-4 block">Our Methodology</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">The TRANSPARENT Framework</h2>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              An 11-step comprehensive guide for policymakers and institutions to audit, govern, and deploy ethical AI systems.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              "Transparency", "Responsibility", "Awareness",
              "Non-discrimination", "Safeguards", "Participation",
              "Accountability", "Resilience", "Equity",
              "Networked Governance", "Trust"
            ].map((step, i) => (
              <div key={step} className="flex items-center p-4 rounded bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <span className="font-mono text-accent text-lg mr-4 opacity-70">{(i + 1).toString().padStart(2, '0')}</span>
                <span className="font-medium text-lg tracking-tight">{step}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" className="rounded-full border-white/30 text-white hover:bg-white hover:text-primary transition-colors h-12 px-8" asChild>
              <Link to="/framework">View the Full Framework</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Latest Events */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2 tracking-tight">Global Dialogue</h2>
              <p className="text-muted-foreground">Recent and upcoming forums.</p>
            </div>
            <Link to="/events" className="hidden md:flex items-center text-primary font-semibold hover:text-accent transition-colors">
              All Events <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group block h-full">
              <div className="overflow-hidden rounded-xl bg-secondary aspect-[16/9] mb-6 relative">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                {/* Placeholder for event image, using a solid color for minimal look if image missing */}
                <div className="w-full h-full bg-navy-light/10" />
              </div>
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-accent mb-3">
                <span>Paris, France</span>
                <span className="w-1 h-1 rounded-full bg-primary/20" />
                <span>Jan 2026</span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">UNESCO Learning Planet 2026</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Presenting the youth perspective on AI governance to global education leaders and policymakers.
              </p>
              <span className="inline-block border-b border-primary/20 pb-0.5 text-primary text-sm font-semibold group-hover:border-accent transition-colors">
                Read Recap
              </span>
            </div>

            <div className="group block h-full">
              <div className="overflow-hidden rounded-xl bg-secondary aspect-[16/9] mb-6 relative">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="w-full h-full bg-navy-light/10" />
              </div>
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-accent mb-3">
                <span>New York, USA</span>
                <span className="w-1 h-1 rounded-full bg-primary/20" />
                <span>Sep 2025</span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">UNGA80 Science Summit</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A landmark intervention at the United Nations General Assembly discussing digital rights and democracy.
              </p>
              <span className="inline-block border-b border-primary/20 pb-0.5 text-primary text-sm font-semibold group-hover:border-accent transition-colors">
                Read Recap
              </span>
            </div>
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/events" className="inline-flex items-center text-primary font-semibold">
              All Events <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter / Join */}
      <section className="py-24 bg-secondary/30">
        <div className="section-container text-center max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 tracking-tight">Stay Informed</h2>
          <p className="text-muted-foreground mb-8">
            Receive our quarterly policy briefs and updates on global AI governance initiatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-4 py-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            <Button size="lg" className="rounded-md">Subscribe</Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
