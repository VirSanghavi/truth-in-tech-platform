import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { cn } from "@/lib/utils";

const frameworkSteps = [
  {
    letter: "T",
    title: "Truth",
    description: "Promote integrity in AI systems by educating youth on how algorithms are trained and deployed and advocating for evidence-based policies."
  },
  {
    letter: "R",
    title: "Representation",
    description: "Ensure that youth and marginalized communities are included in discussions about AI governance and advisory boards at local and national levels."
  },
  {
    letter: "A",
    title: "Access",
    description: "Develop mechanisms where access to AI tools are provided on an equitable and inclusive basis."
  },
  {
    letter: "N",
    title: "Networks",
    description: "Build a multi-stakeholder community which is mission-aligned to bring together the necessary resources."
  },
  {
    letter: "S",
    title: "Safeguards",
    description: "Encourage the formation of guardrails in the form of governance that ensure civil liberties and privacy are protected in AI deployment."
  },
  {
    letter: "P",
    title: "Precision",
    description: "Create structured, detail-oriented pathways that focus on clearly defined interventions addressing pressing issues of AI-driven surveillance and censorship."
  },
  {
    letter: "A",
    title: "Accountability",
    description: "Push for oversight mechanisms that effectively hold both governments and corporations accountable for misuse and abuse of AI technologies."
  },
  {
    letter: "R",
    title: "Resilience",
    description: "Design governance models that endure and contribute to long-term democratic stability."
  },
  {
    letter: "E",
    title: "Equity",
    description: "Address algorithmic bias and ensure that AI systems serve all communities fairly."
  },
  {
    letter: "N",
    title: "Innovation",
    description: "Advance technological development that combines progress with responsibility and prioritizes public trust."
  },
  {
    letter: "T",
    title: "Trust",
    description: "Harness truth to rebuild public trust by encouraging transparency and dialogue with all partners that allows citizens and youth to understand the systems affecting their lives."
  }
];

export default function FrameworkPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground section-padding relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-navy-light opacity-20 transform skew-x-12 translate-x-1/2" />
        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <p className="text-accent font-bold tracking-widest uppercase text-xs mb-6">
              Policy Framework
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-tight">
              The TRANSPARENT Framework
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed font-light">
              An 11-step structured methodology for examining and advancing ethical AI governance.
              Designed for policymakers, educators, and civil society actors working to ensure
              technology serves democratic values.
            </p>
          </div>
        </div>
      </section>

      {/* Framework Timeline */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Sidebar Context */}
            <div className="lg:col-span-4 sticky top-24 h-fit">
              <h2 className="text-2xl font-bold text-primary mb-6 tracking-tight">Core Principles</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Each step in the TRANSPARENT acronym represents a fundamental pillar of democratic AI governance.
                Together, they form a comprehensive audit tool for legislative and technical oversight.
              </p>

              <div className="rounded-xl bg-secondary p-8 border border-border">
                <h3 className="font-semibold text-primary mb-4">Implementation Guide</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Download our detailed implementation handbook for policymakers and civil society organizations.
                </p>
                <Button variant="default" className="w-full">
                  Download PDF
                </Button>
              </div>
            </div>

            {/* Steps Timeline */}
            <div className="lg:col-span-8 relative">
              <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-border" />

              <div className="space-y-16">
                {frameworkSteps.map((step, index) => (
                  <div key={index} className="relative pl-24 md:pl-32">
                    {/* Number Indicator */}
                    <div className="absolute left-0 w-16 md:w-24 h-16 md:h-24 flex items-center justify-center bg-background border border-accent/20 rounded-full z-10">
                      <span className="text-2xl md:text-3xl font-bold text-accent font-mono">
                        {step.letter}
                      </span>
                    </div>

                    {/* Step Details */}
                    <div className="group">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">
                          Step {(index + 1).toString().padStart(2, '0')}
                        </span>
                        <h3 className="text-2xl font-bold text-primary tracking-tight group-hover:text-accent transition-colors">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Application */}
      <section className="section-padding bg-secondary/30">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4 tracking-tight">
              Actionable Pathways
            </h2>
            <p className="text-lg text-muted-foreground">
              Tailored resources for every stakeholder in the governance ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "For Policymakers",
                items: [
                  "Legislative impact assessments",
                  "Regulatory gap analysis models",
                  "Cross-border coordination",
                  "Oversight mechanisms"
                ]
              },
              {
                title: "For Institutions",
                items: [
                  "Internal audit frameworks",
                  "Compliance checklists",
                  "Ethical deployment guidelines",
                  "Stakeholder engagement"
                ]
              },
              {
                title: "For Civil Society",
                items: [
                  "Advocacy & monitoring tools",
                  "Community dialogue guides",
                  "Digital rights literacy",
                  "Coalition building"
                ]
              }
            ].map((category) => (
              <div key={category.title} className="bg-background border border-border rounded-xl p-8 hover:border-accent/30 transition-colors shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-6">{category.title}</h3>
                <ul className="space-y-4">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground section-padding">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold mb-6 tracking-tight">
            Deploy the Framework
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-10">
            Partner with us to implement these governance standards in your local or national context.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" className="bg-white text-primary hover:bg-white/90 font-semibold h-12 px-8 rounded-full">
              Request Consultation
            </Button>
            <Button variant="outline" className="h-12 px-8 rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white">
              <Link to="/events">Join Upcoming Workshop</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
