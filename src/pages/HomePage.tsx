import { Link } from "react-router-dom";
import { ArrowRight, Globe, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import heroBg from "@/assets/hero-bg.jpg";

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        
        <div className="relative section-container text-center text-primary-foreground py-20 md:py-32">
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            <p className="text-gold font-medium tracking-wide uppercase text-sm mb-6">
              Presented at UNGA80 & UNESCO Learning Planet 2026
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
              Shaping Ethical AI for <br className="hidden md:block" />
              Democratic Societies
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              A youth-led global initiative advancing transparency, accountability, and 
              civil liberties in artificial intelligence governance across 35+ countries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/events">
                  Attend an Event <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="gold" size="xl" asChild>
                <Link to="/framework">
                  Explore the Framework
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-gold font-medium tracking-wide uppercase text-sm mb-4">
              The Challenge
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              AI Is Outpacing Governance
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Artificial intelligence systems are deployed faster than governments, institutions, 
              and civil society can establish meaningful oversight. This governance gap 
              threatens privacy, amplifies surveillance, and erodes the foundations of 
              democratic participation worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Erosion of Privacy",
                description: "Mass data collection and AI-powered surveillance systems operate without adequate transparency or consent frameworks."
              },
              {
                icon: Users,
                title: "Democratic Accountability Gap",
                description: "Algorithmic decision-making increasingly shapes public discourse and civic institutions with limited public input."
              },
              {
                icon: Globe,
                title: "Global Governance Vacuum",
                description: "International coordination on AI ethics remains fragmented while technology companies operate across borders."
              }
            ].map((item, index) => (
              <div 
                key={item.title}
                className="card-elevated p-8 text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-6">
                  <item.icon className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="section-padding bg-cream">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold font-medium tracking-wide uppercase text-sm mb-4">
                Our Approach
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                The TRANSPARENT Framework
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We employ an 11-step structured methodology to examine and guide ethical AI 
                governance. The TRANSPARENT Framework provides policymakers, educators, and 
                civil society with concrete tools for advancing accountability in technology.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Evidence-based policy recommendations",
                  "Multi-stakeholder dialogue and engagement",
                  "Youth leadership and intergenerational collaboration",
                  "Global perspective with local implementation"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-gold" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="navyOutline" size="lg" asChild>
                <Link to="/framework">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="bg-primary rounded-lg p-8 md:p-12 text-primary-foreground">
              <p className="text-gold font-display text-lg mb-4">TRANSPARENT</p>
              <div className="space-y-3 text-sm md:text-base">
                {[
                  "Transparency in AI systems",
                  "Responsibility and accountability",
                  "Awareness and education",
                  "Non-discrimination and fairness",
                  "Safeguards for rights",
                  "Participation of stakeholders",
                  "Accountability mechanisms",
                  "Resilience and adaptability",
                  "Equity in access",
                  "Networked governance",
                  "Trust-building measures"
                ].map((step, index) => (
                  <div key={step} className="flex items-center gap-3 text-primary-foreground/90">
                    <span className="text-gold font-semibold w-6">{index + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Engagement Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <p className="text-gold font-medium tracking-wide uppercase text-sm mb-4">
              Global Engagement
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Building Bridges Across Borders
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From international summits to virtual dialogues, we convene diverse voices 
              to shape the future of AI governance.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              { value: "35+", label: "Countries Represented" },
              { value: "2,500+", label: "Participants Engaged" },
              { value: "15", label: "Policy Forums" },
              { value: "50+", label: "Partner Organizations" }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-secondary rounded-lg p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-display text-2xl font-bold mb-4">
                  Featured at Major International Forums
                </h3>
                <p className="text-muted-foreground mb-6">
                  TruthInTech has been presented at the United Nations General Assembly 
                  and UNESCO's Learning Planet 2026 conference, engaging world leaders 
                  in critical conversations about AI and democracy.
                </p>
                <Button variant="default" asChild>
                  <Link to="/events">View All Events</Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                <div className="bg-background rounded-lg px-6 py-4 text-center">
                  <p className="font-semibold text-foreground">UNGA80</p>
                  <p className="text-sm text-muted-foreground">New York, 2025</p>
                </div>
                <div className="bg-background rounded-lg px-6 py-4 text-center">
                  <p className="font-semibold text-foreground">UNESCO Learning Planet</p>
                  <p className="text-sm text-muted-foreground">Paris, 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Join the Movement for Ethical AI
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
            Whether you're a policymaker, educator, student, or technologist, 
            your voice matters in shaping the future of AI governance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="xl">
              Get Involved
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/about">Learn About Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
