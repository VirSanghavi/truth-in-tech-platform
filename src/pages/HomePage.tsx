import { Link } from "react-router-dom";
import { ArrowRight, Globe, Users, ExternalLink, AlertTriangle, Play, X, ChevronRight, Activity, ShieldCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { ParallaxSection } from "@/components/ui/ParallaxSection";
import ungaImage from "@/assets/unga-summit.jpg";
import lpWhiteFlyer from "@/assets/lp-white.png";
import founderProfile from "@/assets/founder-headshot.png";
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

// Typing Title Component
const TypingTitle = () => {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [isTypingFirst, setIsTypingFirst] = useState(true);

  useEffect(() => {
    const fullText1 = "Truth";
    const fullText2 = "InTech";
    let timeout: NodeJS.Timeout;

    const typeWriter = (index: number, isFirstPart: boolean) => {
      if (isFirstPart) {
        if (index <= fullText1.length) {
          setText1(fullText1.slice(0, index));
          timeout = setTimeout(() => typeWriter(index + 1, true), 60);
        } else {
          setIsTypingFirst(false);
          timeout = setTimeout(() => typeWriter(1, false), 60);
        }
      } else {
        if (index <= fullText2.length) {
          setText2(fullText2.slice(0, index));
          timeout = setTimeout(() => typeWriter(index + 1, false), 60);
        } else {
          setTimeout(() => setShowCursor(false), 3000);
        }
      }
    };

    timeout = setTimeout(() => typeWriter(1, true), 200);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] text-white min-h-[1.1em]">
      {text1}
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-blue-500">
        {text2}
      </span>
      <span className={cn("inline-block w-2 md:w-3 lg:w-4 h-[0.8em] bg-primary ml-1 align-middle animate-pulse", !showCursor && "opacity-0 transition-opacity duration-1000")}></span>
    </h1>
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
      color: "text-emerald-500",
      content: "US teens believe that lawmakers should address the dangers of AI through legislation, ranking the risk of AI ahead of issues such as climate change and inequality."
    },
    {
      title: "Global Regulation Gap",
      percentage: "43%",
      source: "Statista (2025)",
      icon: Globe,
      color: "text-blue-500",
      content: "Only a minority of countries believe current AI regulation is adequate. Legal frameworks are failing to keep pace with the rapid development of generative technologies."
    },
    {
      title: "Declining Public Trust",
      percentage: "Low",
      source: "Stanford AI Index (2025)",
      icon: AlertTriangle,
      color: "text-amber-500",
      content: "Public concern about the risks of AI has grown tremendously, with trust in AI fairness and freedom from discrimination declining sharply across demographics."
    }
  ];

  return (
    <GlassCard className="w-full max-w-5xl mx-auto backdrop-blur-xl border-white/5">
      <div className="flex border-b border-white/5 overflow-x-auto scrollbar-hide">
        {stats.map((stat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={cn(
              "flex-1 px-8 py-6 text-sm font-bold uppercase tracking-widest transition-all duration-300 whitespace-nowrap",
              activeTab === idx
                ? "bg-white/5 text-white border-b-2 border-primary"
                : "text-muted-foreground hover:bg-white/5 hover:text-white border-b-2 border-transparent"
            )}
          >
            {stat.title}
          </button>
        ))}
      </div>
      <div className="p-10 md:p-14 min-h-[350px] flex flex-col justify-center relative bg-black/20">
        {stats.map((stat, idx) => (
          <div key={idx} className={cn("transition-all duration-700 absolute inset-0 p-10 md:p-14 flex flex-col justify-center", activeTab === idx ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-8 absolute pointer-events-none")}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div className="flex items-center gap-4">
                <div className={cn("p-4 rounded-xl bg-white/5 border border-white/5", stat.color)}>
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="h-12 w-px bg-white/10 hidden md:block" />
                <div className="text-sm font-mono text-muted-foreground tracking-wide uppercase">
                  CONFIDENCE LEVEL: {stat.title === "Declining Public Trust" ? "CRITICAL" : "HIGH"}
                </div>
              </div>
              <div className={cn("text-7xl font-black font-mono tracking-tighter", stat.color)}>
                {stat.percentage}
              </div>
            </div>
            <blockquote className="text-xl md:text-2xl font-light leading-relaxed text-white/90 mb-8 max-w-3xl">
              "{stat.content}"
            </blockquote>
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground tracking-widest uppercase">
              <Activity className="w-4 h-4 text-primary" />
              Source: {stat.source}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};

const FloatingVideoWidget = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in hidden md:block">
      <div className="relative group">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute -top-3 -right-3 bg-black/60 backdrop-blur-md text-white/70 hover:text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/10 z-10"
        >
          <X className="w-3 h-3" />
        </button>
        <GlassCard className="!rounded-full pr-6 pl-2 py-2 hover:bg-white/10 transition-all hover:scale-105 cursor-pointer group">
          <a
            href="https://drive.google.com/file/d/1tQAIGxJ6KrVE7EoQLaVZ43Bfo6ccaj9_/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4"
          >
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/20 group-hover:border-primary/50 transition-colors">
              <Play className="w-4 h-4 text-primary fill-primary/20 ml-0.5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-primary font-bold tracking-widest uppercase mb-0.5">Latest Coverage</p>
              <p className="text-sm font-bold text-white leading-none">UNESCO Summit Recap</p>
            </div>
          </a>
        </GlassCard>
      </div>
    </div>
  );
};

export default function HomePage() {
  return (
    <Layout>
      <FloatingVideoWidget />

      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-background">
        <ParticleBackground />

        {/* Parallax Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <ParallaxSection speed={0.2} className="absolute top-[10%] right-[5%] w-[60vw] h-[60vw] bg-primary/5 rounded-full blur-[150px] opacity-40 mix-blend-screen" />
          <ParallaxSection speed={-0.2} className="absolute bottom-[0%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/5 rounded-full blur-[120px] opacity-40 mix-blend-screen" />
        </div>

        <div className="relative section-container z-10 flex flex-col items-center pt-20">
          <div className="max-w-6xl mx-auto text-center space-y-12">
            <RevealSection>
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                </span>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                  Global Policy Initiative
                </span>
              </div>
            </RevealSection>

            <RevealSection delay={200}>
              <TypingTitle />
            </RevealSection>

            <RevealSection delay={400}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
                Advocating for <span className="text-primary font-medium">integrity in AI systems</span> through youth-led policy frameworks, global education, and evidence-based governance.
              </p>
            </RevealSection>

            <RevealSection delay={500} className="w-full mt-10">
              <div className="flex flex-col items-center gap-6 opacity-80 hover:opacity-100 transition-opacity duration-500">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors text-center w-full">Global Partners</p>
                <div className="w-full max-w-4xl mx-auto overflow-hidden relative flex">
                  {/* Left/Right fading gradients for smooth transition */}
                  <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
                  <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

                  {/* Marquee Track */}
                  <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                    {[1, 2].map((group) => (
                      <div key={group} className="flex gap-16 md:gap-20 items-center shrink-0 pr-16 md:pr-20">
                        <img src={sdsnLogo} alt="UN SDSN" className="h-14 md:h-16 w-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300 object-contain" />
                        <img src="/logo-1.png" alt="Partner Logo" className="h-14 md:h-16 w-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300 object-contain" />
                        <img src="/logo-2.png" alt="Partner Logo" className="h-14 md:h-16 w-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300 object-contain" />
                        <img src="/logo-3.png" alt="Partner Logo" className="h-14 md:h-16 w-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300 object-contain" />
                        <img src="/logo-4.png" alt="Aethereal" className="h-14 md:h-16 w-auto opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300 object-contain" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </RevealSection>

            <RevealSection delay={550} className="w-full flex flex-col items-center mt-12 group px-4">
              <div className="w-full max-w-[75%] md:max-w-3xl overflow-hidden rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] border border-white/5 transition-transform duration-700 hover:scale-[1.02] bg-black/40 relative z-20">
                <div className="aspect-video relative w-full pointer-events-auto">
                  <iframe 
                    src="https://drive.google.com/file/d/1NjRac572gtpQdSa_rBJ4erZfDdkcNfv2/preview" 
                    className="absolute inset-0 w-full h-full border-0"
                    allow="autoplay"
                    title="Inside TruthInTech Video"
                  ></iframe>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-5 font-light tracking-wide">
                Inside TruthInTech: Youth, Policy, and AI Accountability
              </p>
            </RevealSection>

            <RevealSection delay={600} className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
              <Button size="xl" className="h-14 px-10 rounded-full text-base font-bold bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all hover:scale-105" asChild>
                <Link to="/framework">
                  Explore Framework <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" className="h-14 px-10 rounded-full text-base font-bold border-white/10 bg-white/5 text-white hover:bg-white/10 backdrop-blur-sm" asChild>
                <Link to="/events"> Summit Schedule </Link>
              </Button>
            </RevealSection>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-1 h-16 rounded-full bg-gradient-to-b from-white/0 via-white/20 to-white/0" />
        </div>
      </section>

      {/* The Urgency (Statistics) */}
      <section className="section-padding relative overflow-hidden bg-[#0a0a0a]">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />

        <div className="section-container relative z-10">
          <RevealSection className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">The Governance <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Gap</span></h2>
            <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed">
              We stand at a critical juncture. The window for effective, human-centric AI governance is closing as technology outpaces regulation.
            </p>
          </RevealSection>

          <RevealSection delay={200}>
            <StatTabs />
          </RevealSection>
        </div>
      </section>

      {/* Founder / About Section */}
      <section className="section-padding relative overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <RevealSection>
                <div className="inline-block px-4 py-1.5 mb-8 border border-primary/20 rounded-full bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase">
                  From the Founder
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                  Bridging the <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Generation Gap</span>
                </h2>

                <div className="prose prose-invert prose-lg text-muted-foreground/80 mb-10">
                  <p className="mb-6 font-light text-xl text-white">
                    "As a Youth Delegate, I witnessed a critical disconnect: technological acceleration vs. regulatory lethargy."
                  </p>
                  <p>
                    TruthInTech was founded by <span className="text-white font-medium">Long Nguyen</span> to bridge this gap. Our advocacy is informed by direct participation in high-level global forums, bringing the youth perspective to tables where decisions are made.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {[
                    "Columbia University Forums",
                    "Cornell Climate Week",
                    "Deloitte Governance Summits",
                    "UNGA 80 Science Summit"
                  ].map((item, i) => (
                    <GlassCard key={i} className="px-5 py-4 flex items-center gap-3 !bg-white/5 hover:!bg-white/10 md:text-sm">
                      <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-white font-medium">{item}</span>
                    </GlassCard>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" className="h-12 border-white/20 text-white hover:bg-white hover:text-black rounded-lg px-8 transition-colors" asChild>
                    <a href="mailto:blnguyen2918@gmail.com">Contact Long</a>
                  </Button>
                  <Button variant="ghost" className="h-12 text-muted-foreground hover:text-white rounded-lg px-8" asChild>
                    <a href="https://www.linkedin.com/in/long-nguyen4/" target="_blank" rel="noopener noreferrer">
                      LinkedIn Profile <ExternalLink className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </RevealSection>
            </div>

            {/* Profile Picture */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
              <ParallaxSection speed={0.1} className="relative z-10">
                <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] group">
                  {/* Glowing backdrop */}
                  <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-blue-500 rounded-full opacity-20 blur-[50px] group-hover:opacity-40 transition-opacity duration-1000" />

                  <div className="relative h-full w-full rounded-full border border-white/10 p-2 bg-black/40 backdrop-blur-sm">
                    <img
                      src={founderProfile}
                      alt="Long Nguyen"
                      className="w-full h-full object-cover rounded-full transition-all duration-700"
                    />
                  </div>

                  {/* Floating Card */}
                  <ParallaxSection speed={0.05} className="absolute -bottom-6 -left-6 z-20">
                    <GlassCard className="p-6 !bg-black/80 !border-white/10 backdrop-blur-xl">
                      <p className="text-xl font-bold text-white mb-1">Long Nguyen</p>
                      <p className="text-xs text-primary uppercase tracking-widest font-bold">Founder & Youth Delegate</p>
                    </GlassCard>
                  </ParallaxSection>
                </div>
              </ParallaxSection>
            </div>
          </div>
        </div>
      </section>

      {/* Events Preview */}
      <section className="section-padding bg-black border-t border-white/5 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05),transparent_70%)]" />

        <div className="section-container relative z-10">
          <RevealSection className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Engagements</span></h2>
              <p className="text-muted-foreground text-lg">Strategic international interventions and speaking roles.</p>
            </div>
            <Button variant="link" className="text-primary hover:text-primary/80 p-0 text-lg group" asChild>
              <Link to="/events">
                View Full Schedule <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Learning Planet */}
            <RevealSection>
              <GlassCard hoverEffect className="group h-full flex flex-col">
                <div className="aspect-[4/3] overflow-hidden relative border-b border-white/5">
                  <img src={lpWhiteFlyer} alt="Learning Planet Festival" className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border border-primary/20">
                      Paris, France
                    </span>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">UNESCO Learning Planet</h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-1">
                    Presenting "TruthInTech: Trust, Technology & Transparency" to a global audience of educators and policymakers.
                  </p>
                  <a href="https://www.learning-planet.org/event/truthintech-presents-tracking-the-times-trust-technology-and-transparency-in-tech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-white hover:text-primary transition-colors mt-auto">
                    Event Details <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </div>
              </GlassCard>
            </RevealSection>

            {/* UNGA 80 */}
            <RevealSection delay={200}>
              <GlassCard hoverEffect className="group h-full flex flex-col">
                <div className="aspect-[4/3] overflow-hidden relative border-b border-white/5">
                  <img src={ungaImage} alt="UNGA 80 Summit" className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border border-blue-500/20">
                      New York, USA
                    </span>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">UNGA 80 Summit</h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-1">
                    Advocating for the "Pact for the Future" and youth inclusion in AI governance mechanisms at the United Nations.
                  </p>
                  <div className="inline-flex items-center text-sm font-bold text-muted-foreground mt-auto">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" /> Completed
                  </div>
                </div>
              </GlassCard>
            </RevealSection>

            {/* EnviroCast */}
            <RevealSection delay={400}>
              <GlassCard hoverEffect className="group h-full flex flex-col bg-gradient-to-br from-[#0a0a1a] to-black">
                <div className="aspect-[4/3] flex items-center justify-center relative border-b border-white/5 bg-indigo-950/20 group-hover:bg-indigo-950/30 transition-colors">
                  <div className="w-24 h-24 rounded-full bg-indigo-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-indigo-500/20">
                    <Globe className="w-10 h-10 text-indigo-400" />
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Geo EnviroCast</h3>
                  <p className="text-indigo-300/60 text-xs uppercase tracking-widest font-bold mb-4">Partner Platform</p>
                  <p className="text-muted-foreground text-sm mb-6 flex-1">
                    Data-driven insights on environmental tech governance. A key resource for evidence-based policy making.
                  </p>
                  <Button variant="outline" className="w-full rounded-full border-indigo-500/30 text-indigo-300 hover:text-white hover:bg-indigo-500/20 mt-auto" asChild>
                    <a href="https://geo.envirocast.org/" target="_blank" rel="noopener noreferrer">
                      Launch Platform
                    </a>
                  </Button>
                </div>
              </GlassCard>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Join Mission */}
      <section className="py-32 text-center bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
        <RevealSection>
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <h2 className="text-4xl md:text-7xl font-bold mb-8 text-white tracking-tighter">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300">Take Action?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Join the movement for transparent, ethical, and human-centric technology governance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href="mailto:blnguyen2918@gmail.com" className="inline-flex items-center justify-center h-16 px-12 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                Get in Touch
              </a>
            </div>
          </div>
        </RevealSection>
      </section>
    </Layout>
  );
}
