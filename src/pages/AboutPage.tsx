import { Link } from "react-router-dom";
import { ArrowRight, Globe, Users, BookOpen, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import founderImage from "@/assets/founder-headshot.png";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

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
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <RevealSection animation="left" className="space-y-6">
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

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: Globe, title: "Global Reach", description: "Active in 35+ countries across all continents", color: "text-blue-500 bg-blue-500/10" },
                { icon: Users, title: "Youth-Led", description: "Centering young voices in AI governance", color: "text-orange-500 bg-orange-500/10" },
                { icon: BookOpen, title: "Education First", description: "Building understanding through learning", color: "text-indigo-500 bg-indigo-500/10" },
                { icon: Target, title: "Policy Impact", description: "Shaping real-world governance outcomes", color: "text-red-500 bg-red-500/10" }
              ].map((item, idx) => (
                <RevealSection key={item.title} animation="right" delay={idx * 100}>
                  <div className="p-6 rounded-xl border border-border bg-card hover:border-accent/30 transition-colors shadow-sm h-full">
                    <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mb-4", item.color)}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-bold text-primary mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </RevealSection>
              ))}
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
