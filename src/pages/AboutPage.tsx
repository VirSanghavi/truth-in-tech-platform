import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe, Users, MapPin, Target, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import founderImage from "@/assets/founder-headshot.png";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

const mapLocations = [
  {
    id: "us-east",
    name: "United States (East Coast Hub)",
    coords: { x: 190, y: 140 },
    type: "chapter",
    typeName: "Active Chapter & Policy Advocacy",
    details: "TruthInTech Headquarters. Coordinates youth-led chapters, leads national policy advocacy, and organizes school education programs."
  },
  {
    id: "us-west",
    name: "United States (West Coast Hub)",
    coords: { x: 110, y: 150 },
    type: "policy",
    typeName: "Tech Policy & Academic Partnerships",
    details: "Focuses on tech governance, partnerships with Silicon Valley youth advocacy groups, and AI ethics workshops."
  },
  {
    id: "europe",
    name: "Europe Hub (Paris & Brussels)",
    coords: { x: 430, y: 120 },
    type: "policy",
    typeName: "International Partnerships & Governance",
    details: "Partnership with PM4TheWorld, participation in UNESCO Learning Planet, and engagement with EU AI policy discussions."
  },
  {
    id: "india",
    name: "India Hub (Delhi & Bangalore)",
    coords: { x: 580, y: 200 },
    type: "education",
    typeName: "University Programs & Workshops",
    details: "Partnered with KIET University. Delivered technical and AI auditing workshops, mentoring 2,000+ students."
  },
  {
    id: "kenya",
    name: "Kenya Hub (Nairobi)",
    coords: { x: 480, y: 260 },
    type: "education",
    typeName: "Educational Outreach & Programs",
    details: "Local seminars, high school AI literacy programs, and community workshops advancing civic tech engagement."
  },
  {
    id: "zimbabwe",
    name: "Zimbabwe Hub (Harare)",
    coords: { x: 475, y: 310 },
    type: "chapter",
    typeName: "Youth Chapter & Community Initiatives",
    details: "Youth-led chapters focused on local digital equity, evidence-based AI audits, and technology access."
  }
];

const AnimatedCounter = ({ value, duration = 1500 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useScrollReveal(0.1);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 10);
    const step = Math.ceil(end / (duration / incrementTime));
    
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isVisible, value, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const InteractiveMap = () => {
  const [hoveredLoc, setHoveredLoc] = useState<typeof mapLocations[0] | null>(null);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "chapter":
        return {
          fill: "fill-emerald-400",
          stroke: "stroke-emerald-400",
          glow: "bg-emerald-400/20",
          border: "border-emerald-400/30",
          text: "text-emerald-400"
        };
      case "education":
        return {
          fill: "fill-blue-400",
          stroke: "stroke-blue-400",
          glow: "bg-blue-400/20",
          border: "border-blue-400/30",
          text: "text-blue-400"
        };
      case "policy":
        return {
          fill: "fill-amber-400",
          stroke: "stroke-amber-400",
          glow: "bg-amber-400/20",
          border: "border-amber-400/30",
          text: "text-amber-400"
        };
      default:
        return {
          fill: "fill-primary",
          stroke: "stroke-primary",
          glow: "bg-primary/20",
          border: "border-primary/30",
          text: "text-primary"
        };
    }
  };

  return (
    <div className="relative w-full aspect-[2/1] select-none bg-black/30 rounded-2xl overflow-hidden p-2 md:p-4 border border-white/5">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes mapDash {
          to {
            stroke-dashoffset: -40;
          }
        }
        .map-connection-flow {
          stroke-dasharray: 6 12;
          animation: mapDash 4s linear infinite;
        }
        .map-node-pulse {
          animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}} />

      <svg
        viewBox="0 0 800 400"
        className="w-full h-full object-contain"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
          </linearGradient>
          <pattern id="map-dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.06)" />
          </pattern>
        </defs>

        <line x1="0" y1="200" x2="800" y2="200" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" strokeDasharray="3 6" />
        <line x1="400" y1="0" x2="400" y2="400" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" strokeDasharray="3 6" />

        <g fill="rgba(255, 255, 255, 0.015)" stroke="rgba(255, 255, 255, 0.06)" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" className="transition-colors duration-500 hover:stroke-white/10">
          <path d="M 60,70 L 100,50 L 170,40 L 250,55 L 280,90 L 240,110 L 250,140 L 210,170 L 190,165 L 180,210 L 160,210 L 150,180 L 100,160 L 80,110 Z" />
          <path d="M 180,210 L 210,210 L 230,225 L 260,270 L 280,310 L 250,370 L 220,380 L 200,340 L 190,290 L 175,250 Z" />
          <path d="M 380,90 L 420,70 L 450,70 L 470,100 L 465,130 L 410,150 L 375,130 Z" />
          <path d="M 375,150 L 420,150 L 470,160 L 500,210 L 485,260 L 470,300 L 450,330 L 430,340 L 420,310 L 390,250 L 370,190 Z" />
          <path d="M 470,100 L 520,80 L 600,60 L 680,65 L 750,85 L 760,130 L 730,190 L 680,210 L 640,240 L 580,240 L 565,210 L 520,170 L 470,145 Z" />
          <path d="M 565,210 L 580,210 L 585,230 L 575,240 L 565,225 Z" />
          <path d="M 660,290 L 710,285 L 740,310 L 720,350 L 670,345 L 655,310 Z" />
        </g>

        <g fill="url(#map-dots)" className="pointer-events-none opacity-40">
          <path d="M 60,70 L 100,50 L 170,40 L 250,55 L 280,90 L 240,110 L 250,140 L 210,170 L 190,165 L 180,210 L 160,210 L 150,180 L 100,160 L 80,110 Z" />
          <path d="M 180,210 L 210,210 L 230,225 L 260,270 L 280,310 L 250,370 L 220,380 L 200,340 L 190,290 L 175,250 Z" />
          <path d="M 380,90 L 420,70 L 450,70 L 470,100 L 465,130 L 410,150 L 375,130 Z" />
          <path d="M 375,150 L 420,150 L 470,160 L 500,210 L 485,260 L 470,300 L 450,330 L 430,340 L 420,310 L 390,250 L 370,190 Z" />
          <path d="M 470,100 L 520,80 L 600,60 L 680,65 L 750,85 L 760,130 L 730,190 L 680,210 L 640,240 L 580,240 L 565,210 L 520,170 L 470,145 Z" />
          <path d="M 565,210 L 580,210 L 585,230 L 575,240 L 565,225 Z" />
          <path d="M 660,290 L 710,285 L 740,310 L 720,350 L 670,345 L 655,310 Z" />
        </g>

        <g fill="none" strokeWidth="1">
          <path d="M 190,140 Q 310,90 430,120" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <path d="M 190,140 Q 150,125 110,150" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <path d="M 430,120 Q 505,140 580,200" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <path d="M 430,120 Q 420,190 480,260" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
          <path d="M 480,260 Q 460,285 475,310" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

          <path d="M 190,140 Q 310,90 430,120" stroke="url(#arc-grad)" strokeWidth="1.5" className="map-connection-flow" />
          <path d="M 190,140 Q 150,125 110,150" stroke="url(#arc-grad)" strokeWidth="1.5" className="map-connection-flow" />
          <path d="M 430,120 Q 505,140 580,200" stroke="url(#arc-grad)" strokeWidth="1.5" className="map-connection-flow" />
          <path d="M 430,120 Q 420,190 480,260" stroke="url(#arc-grad)" strokeWidth="1.5" className="map-connection-flow" />
          <path d="M 480,260 Q 460,285 475,310" stroke="url(#arc-grad)" strokeWidth="1.5" className="map-connection-flow" />
        </g>

        <g>
          {mapLocations.map((loc) => {
            const colors = getTypeColor(loc.type);
            const isHovered = hoveredLoc?.id === loc.id;
            return (
              <g
                key={loc.id}
                onMouseEnter={() => setHoveredLoc(loc)}
                onMouseLeave={() => setHoveredLoc(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={loc.coords.x}
                  cy={loc.coords.y}
                  r={isHovered ? 16 : 10}
                  className={cn("map-node-pulse opacity-30 transition-all duration-300", colors.fill)}
                />

                <circle
                  cx={loc.coords.x}
                  cy={loc.coords.y}
                  r={isHovered ? 6 : 4}
                  className={cn("transition-all duration-300 border border-black/40", colors.fill)}
                />

                <circle
                  cx={loc.coords.x}
                  cy={loc.coords.y}
                  r="24"
                  fill="transparent"
                />
              </g>
            );
          })}
        </g>
      </svg>

      {hoveredLoc && (() => {
        const colors = getTypeColor(hoveredLoc.type);
        const xPos = (hoveredLoc.coords.x / 800) * 100;
        const yPos = (hoveredLoc.coords.y / 400) * 100;
        return (
          <div
            style={{
              left: `${xPos}%`,
              top: `${yPos - 4}%`,
            }}
            className="absolute transform -translate-x-1/2 -translate-y-full mb-2 w-64 md:w-72 bg-[#09090b]/95 border border-white/10 backdrop-blur-xl rounded-xl p-4 shadow-[0_10px_30px_rgba(0,0,0,0.8)] text-left pointer-events-none transition-all duration-300 z-30"
          >
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white/10" />
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-[5px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-[#09090b]" />

            <div className="flex flex-col gap-1.5">
              <span className={cn("text-[9px] uppercase tracking-[0.2em] font-extrabold font-mono", colors.text)}>
                {hoveredLoc.typeName}
              </span>
              <h4 className="text-sm font-bold text-white leading-tight">
                {hoveredLoc.name}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed font-light font-sans">
                {hoveredLoc.details}
              </p>
            </div>
          </div>
        );
      })()}

      <div className="absolute bottom-3 left-3 md:bottom-5 md:left-5 flex flex-wrap gap-x-4 gap-y-1.5 p-2 md:p-2.5 rounded-lg border border-white/5 bg-black/40 backdrop-blur-md text-[8px] md:text-[10px] font-mono tracking-wider uppercase text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Active Chapters</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          <span>Events & Education</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span>Policy & Partners</span>
        </div>
      </div>
    </div>
  );
};

// Reusable animated section component similar to HomePage
const RevealSection = ({
  children,
  className,
  delay = 0,
  animation = "up" // 'up' | 'left' | 'right'
}: {
  children: React.ReactNode,
  className?: string,
  delay?: number,
  animation?: "up" | "left" | "right"
}) => {
  const { ref, isVisible } = useScrollReveal(0.1);

  let hiddenClass = "reveal-hidden";
  let visibleClass = "reveal-visible";

  if (animation === "left") {
    hiddenClass = "reveal-hidden-left";
    visibleClass = "reveal-visible-left";
  } else if (animation === "right") {
    hiddenClass = "reveal-hidden-right";
    visibleClass = "reveal-visible-right";
  }

  return (
    <div
      ref={ref}
      className={cn(hiddenClass, isVisible && visibleClass, className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground section-padding relative overflow-hidden">
        {/* Abstract pattern */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] border border-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] border border-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />

        <div className="section-container relative z-10">
          <RevealSection className="max-w-3xl">
            <p className="text-white/90 font-bold tracking-widest uppercase text-xs mb-6">
              About TruthInTech
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-tight">
              Building a Future Where <br /> Technology Serves Democracy
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed font-light">
              We are a youth-led, globally oriented initiative working at the
              intersection of AI ethics, public policy, and education to ensure
              that technology advances democratic values.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-start">
            <RevealSection animation="left" className="space-y-6 lg:col-span-4 lg:sticky lg:top-24">
              <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
                Our Mission
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  We believe that artificial intelligence should be developed and governed
                  in ways that respect human rights, promote transparency, and strengthen
                  democratic institutions.
                </p>
                <p>
                  Our mission is to bridge the gap between rapid technological advancement
                  and the governance frameworks needed to ensure AI serves the public good.
                  Through education, dialogue, and policy engagement, we empower communities
                  worldwide to participate meaningfully in decisions about the technologies
                  that shape their lives.
                </p>
              </div>
            </RevealSection>

            {/* Global Impact Visualization Section */}
            <div className="lg:col-span-8 space-y-8">
              <RevealSection animation="right" className="space-y-4">
                <div className="text-primary font-mono text-xs tracking-widest uppercase font-bold">
                  GLOBAL IMPACT
                </div>
                {/* Desktop description */}
                <p className="text-muted-foreground text-base leading-relaxed max-w-3xl font-light hidden lg:block">
                  “From local classrooms to international policy forums, TruthInTech connects young people and institutions across borders to shape a more accountable future for artificial intelligence.”
                </p>
              </RevealSection>

              {/* World Map Card */}
              <RevealSection animation="right" delay={150}>
                <div className="relative border border-white/10 bg-black/40 rounded-3xl p-3 md:p-6 overflow-hidden backdrop-blur-sm group hover:border-primary/20 transition-all duration-500 shadow-2xl">
                  {/* Subtle background glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[80px] opacity-60 pointer-events-none" />
                  
                  <InteractiveMap />
                </div>
              </RevealSection>

              {/* Statistics Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                {/* Stat 1: Students Reached */}
                <RevealSection animation="right" delay={200} className="h-full">
                  <div className="border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:border-emerald-500/20 transition-colors h-full flex flex-col justify-between">
                    <div>
                      <div className="text-4xl font-extrabold text-white mb-2 font-mono flex items-baseline gap-0.5">
                        <AnimatedCounter value={6000} />+
                      </div>
                      <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-3">STUDENTS REACHED</div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light mt-auto">
                      Through in-person events, virtual webinars, interactive sessions, and educational programming with schools and universities around the world.
                    </p>
                  </div>
                </RevealSection>

                {/* Stat 2: Policy Engagement */}
                <RevealSection animation="right" delay={300} className="h-full">
                  <div className="border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:border-blue-500/20 transition-colors h-full flex flex-col justify-between">
                    <div>
                      <div className="text-4xl font-extrabold text-white mb-2 font-mono">
                        GLOBAL
                      </div>
                      <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-3">POLICY ENGAGEMENT</div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light mt-auto">
                      Youth perspectives brought into international conversations on artificial intelligence governance, including engagement with United Nations forums and global policy discussions.
                    </p>
                  </div>
                </RevealSection>

                {/* Stat 3: Chapters & Network */}
                <RevealSection animation="right" delay={400} className="h-full">
                  <div className="border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:border-amber-500/20 transition-colors h-full flex flex-col justify-between">
                    <div>
                      <div className="text-4xl font-extrabold text-white mb-2 font-mono">
                        GROWING
                      </div>
                      <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-3">INTERNATIONAL NETWORK</div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light mt-auto">
                      Youth-led chapters and initiatives developing across the United States, India, Europe, Kenya, and Zimbabwe.
                    </p>
                  </div>
                </RevealSection>
              </div>

              {/* Mobile Description */}
              <RevealSection animation="right" delay={450} className="block lg:hidden">
                <p className="text-muted-foreground text-sm leading-relaxed font-light mt-4">
                  “From local classrooms to international policy forums, TruthInTech connects young people and institutions across borders to shape a more accountable future for artificial intelligence.”
                </p>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary/30">
        <div className="section-container">
          <RevealSection className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 tracking-tight">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground">
              These principles guide everything we do, from our policy recommendations
              to how we convene our community.
            </p>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Transparency",
                description: "We practice what we preach, maintaining openness in our own processes and decision-making."
              },
              {
                title: "Inclusion",
                description: "We actively seek diverse perspectives, especially from communities most affected by AI systems."
              },
              {
                title: "Evidence-Based",
                description: "Our recommendations are grounded in rigorous research and real-world experience."
              },
              {
                title: "Collaboration",
                description: "We believe in the power of multi-stakeholder partnership to create lasting change."
              }
            ].map((value, idx) => (
              <RevealSection key={value.title} delay={idx * 100} className="text-center group">
                <div className="w-16 h-16 bg-white border border-border rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <span className="text-primary font-sans text-2xl font-bold group-hover:text-primary-foreground transition-colors">
                    {value.title[0]}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <RevealSection>
            <div className="max-w-5xl mx-auto bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="grid md:grid-cols-12 gap-0">
                <div className="md:col-span-5 h-64 md:h-auto relative bg-secondary">
                  <img
                    src={founderImage}
                    alt="Long Nguyen"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/10" />
                </div>
                <div className="md:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                  <div className="mb-2 text-accent font-bold tracking-widest uppercase text-xs">
                    Leadership
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-2 tracking-tight">Long Nguyen</h2>
                  <p className="text-muted-foreground font-medium mb-6">Founder & Director</p>

                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Long Nguyen founded TruthInTech to address the critical governance gap
                      in artificial intelligence. As a UN SDSN Forum Youth Delegate, Long has
                      presented at major international forums including UNGA80 and UNESCO's
                      Learning Planet 2026 conference.
                    </p>
                    <p>
                      With a background spanning law, public policy, AI ethics, and global
                      education, Long brings an interdisciplinary perspective to the challenge
                      of ensuring technology serves democratic values.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="section-container text-center">
          <RevealSection className="mb-12">
            <h2 className="text-3xl font-bold mb-4 tracking-tight">Global Collaboration</h2>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">
              TruthInTech works with a diverse network of partners including academic
              institutions, civil society organizations, and international bodies.
            </p>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              "Academic Partners",
              "NGO Partners",
              "Government Bodies",
              "Tech Companies"
            ].map((partner, idx) => (
              <RevealSection key={partner} delay={idx * 100} className="bg-white/5 rounded-lg p-8 text-center border border-white/10 backdrop-blur-sm">
                <p className="font-semibold text-white/90">{partner}</p>
              </RevealSection>
            ))}
          </div>

          <RevealSection className="inline-block">
            <Link to="#" className="text-accent hover:text-white transition-colors border-b border-accent/50 hover:border-white pb-1">
              Become a Partner
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-background section-padding border-t border-border">
        <div className="section-container text-center">
          <RevealSection>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 tracking-tight">
              Join Our Mission
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
              Whether through attending events, contributing to research, or partnering
              with us on initiatives, there are many ways to get involved.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="default" size="lg" className="rounded-full px-8">
                Contact Us
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8" asChild>
                <Link to="/events">
                  View Events <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>
    </Layout>
  );
}
