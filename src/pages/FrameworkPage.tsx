import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";

const frameworkSteps = [
  {
    letter: "T",
    title: "Transparency in AI Systems",
    description: "Ensuring that AI decision-making processes are open, explainable, and accessible to public scrutiny. This includes documentation of training data, algorithmic logic, and deployment contexts."
  },
  {
    letter: "R",
    title: "Responsibility and Accountability",
    description: "Establishing clear chains of responsibility for AI outcomes, including mechanisms for redress when systems cause harm or violate rights."
  },
  {
    letter: "A",
    title: "Awareness and Education",
    description: "Building public understanding of AI capabilities, limitations, and implications through comprehensive educational initiatives across all demographics."
  },
  {
    letter: "N",
    title: "Non-discrimination and Fairness",
    description: "Actively identifying and mitigating bias in AI systems to prevent discrimination based on race, gender, socioeconomic status, or other protected characteristics."
  },
  {
    letter: "S",
    title: "Safeguards for Rights",
    description: "Implementing robust protections for civil liberties, privacy, and human dignity in the design, deployment, and governance of AI technologies."
  },
  {
    letter: "P",
    title: "Participation of Stakeholders",
    description: "Ensuring meaningful inclusion of affected communities, civil society, and diverse voices in AI governance discussions and decision-making processes."
  },
  {
    letter: "A",
    title: "Accountability Mechanisms",
    description: "Creating institutional structures, regulatory frameworks, and enforcement mechanisms that hold AI developers and deployers responsible for their systems."
  },
  {
    letter: "R",
    title: "Resilience and Adaptability",
    description: "Building governance frameworks that can evolve with rapidly advancing technology while maintaining core ethical principles and democratic values."
  },
  {
    letter: "E",
    title: "Equity in Access",
    description: "Addressing the global digital divide to ensure that the benefits of AI are distributed fairly and that all communities can participate in the AI-driven economy."
  },
  {
    letter: "N",
    title: "Networked Governance",
    description: "Fostering international cooperation and coordination among governments, institutions, and civil society to address AI challenges that transcend borders."
  },
  {
    letter: "T",
    title: "Trust-building Measures",
    description: "Developing long-term strategies to rebuild and maintain public trust in technology through consistent ethical practice, transparency, and democratic engagement."
  }
];

export default function FrameworkPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground section-padding">
        <div className="section-container">
          <div className="max-w-3xl">
            <p className="text-gold font-medium tracking-wide uppercase text-sm mb-4">
              Policy Framework
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              The TRANSPARENT Framework
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              An 11-step structured methodology for examining and advancing ethical AI governance. 
              Designed for policymakers, educators, and civil society actors working to ensure 
              technology serves democratic values.
            </p>
          </div>
        </div>
      </section>

      {/* Framework Overview */}
      <section className="section-padding bg-cream">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h2 className="font-display text-2xl font-bold mb-4">Framework Principles</h2>
                <p className="text-muted-foreground mb-6">
                  Each step builds upon the previous, creating a comprehensive approach 
                  to AI governance that balances innovation with protection of rights.
                </p>
                <div className="bg-primary text-primary-foreground rounded-lg p-6">
                  <p className="text-gold font-display text-lg mb-2">TRANSPARENT</p>
                  <p className="text-sm text-primary-foreground/70">
                    The acronym encapsulates our core commitment: making AI systems 
                    visible, accountable, and aligned with democratic principles.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="space-y-6">
                {frameworkSteps.map((step, index) => (
                  <div 
                    key={index}
                    className="bg-card rounded-lg border border-border p-6 md:p-8 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4 md:gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 md:w-14 md:h-14 bg-primary rounded-lg flex items-center justify-center">
                          <span className="text-primary-foreground font-display text-xl md:text-2xl font-bold">
                            {step.letter}
                          </span>
                        </div>
                        <div className="text-center mt-2 text-sm text-muted-foreground">
                          Step {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-xl font-semibold mb-3">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Putting the Framework into Practice
            </h2>
            <p className="text-lg text-muted-foreground">
              The TRANSPARENT Framework is designed to be actionable across different 
              contexts and stakeholder groups.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "For Policymakers",
                items: [
                  "Legislative assessment tools",
                  "Regulatory gap analysis",
                  "International coordination guides",
                  "Impact assessment frameworks"
                ]
              },
              {
                title: "For Educators",
                items: [
                  "Curriculum integration guides",
                  "Discussion facilitation tools",
                  "Case study collections",
                  "Youth engagement resources"
                ]
              },
              {
                title: "For Civil Society",
                items: [
                  "Advocacy toolkit",
                  "Community dialogue guides",
                  "Monitoring frameworks",
                  "Coalition-building strategies"
                ]
              }
            ].map((category) => (
              <div key={category.title} className="card-elevated p-8">
                <h3 className="font-display text-xl font-semibold mb-6">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-gold flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary section-padding">
        <div className="section-container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">
            Apply the Framework
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Interested in implementing the TRANSPARENT Framework in your organization 
            or community? We offer workshops, consultations, and educational resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="lg">
              Request a Workshop
            </Button>
            <Button variant="navyOutline" size="lg" asChild>
              <Link to="/events">
                Attend an Event <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
