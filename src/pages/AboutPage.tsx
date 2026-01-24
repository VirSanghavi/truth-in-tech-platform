import { Link } from "react-router-dom";
import { ArrowRight, Globe, Users, BookOpen, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import founderImage from "@/assets/founder-profile.png";

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground section-padding">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="text-gold font-medium tracking-wide uppercase text-sm mb-4">
              About TruthInTech
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Building a Future Where Technology Serves Democracy
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              TruthInTech is a youth-led, globally oriented initiative working at the 
              intersection of AI ethics, law, public policy, and education to ensure 
              that technology advances democratic values.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We believe that artificial intelligence should be developed and governed 
                in ways that respect human rights, promote transparency, and strengthen 
                democratic institutions. Our mission is to bridge the gap between rapid 
                technological advancement and the governance frameworks needed to ensure 
                AI serves the public good.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Through education, dialogue, and policy engagement, we empower communities 
                worldwide to participate meaningfully in decisions about the technologies 
                that shape their lives.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Globe, title: "Global Reach", description: "Active in 35+ countries across all continents" },
                { icon: Users, title: "Youth-Led", description: "Centering young voices in AI governance" },
                { icon: BookOpen, title: "Education First", description: "Building understanding through learning" },
                { icon: Target, title: "Policy Impact", description: "Shaping real-world governance outcomes" }
              ].map((item) => (
                <div key={item.title} className="card-elevated p-6 text-center">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-cream">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground">
              These principles guide everything we do, from our policy recommendations 
              to how we convene our community.
            </p>
          </div>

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
            ].map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-primary-foreground font-display text-2xl font-bold">
                    {value.title[0]}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                Leadership
              </h2>
            </div>

            <div className="bg-secondary rounded-lg p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                  <img 
                    src={founderImage} 
                    alt="Long Nguyen" 
                    className="w-48 h-48 rounded-lg mx-auto object-cover object-top"
                  />
                </div>
                <div className="md:col-span-2">
                  <h3 className="font-display text-2xl font-bold mb-2">Long Nguyen</h3>
                  <p className="text-gold font-medium mb-4">Founder & Director</p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Long Nguyen founded TruthInTech to address the critical governance gap 
                    in artificial intelligence. As a UN SDSN Forum Youth Delegate, Long has 
                    presented at major international forums including UNGA80 and UNESCO's 
                    Learning Planet 2026 conference.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    With a background spanning law, public policy, AI ethics, and global 
                    education, Long brings an interdisciplinary perspective to the challenge 
                    of ensuring technology serves democratic values. Through TruthInTech, 
                    Long has built a global network of young leaders, policymakers, and 
                    technologists committed to ethical AI governance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section-padding bg-cream">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">Global Collaboration</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              TruthInTech works with a diverse network of partners including academic 
              institutions, civil society organizations, and international bodies.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Academic Partners",
              "NGO Partners", 
              "Government Bodies",
              "Tech Companies"
            ].map((partner) => (
              <div key={partner} className="bg-card rounded-lg p-8 text-center border border-border">
                <p className="font-semibold text-muted-foreground">{partner}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-muted-foreground mt-8">
            Interested in partnering with TruthInTech? We welcome collaboration opportunities.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
            Whether through attending events, contributing to research, or partnering 
            with us on initiatives, there are many ways to get involved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="xl">
              Contact Us
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/events">
                View Events <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
