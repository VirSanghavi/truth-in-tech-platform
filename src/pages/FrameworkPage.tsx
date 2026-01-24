import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

// Exact definitions provided by user
const frameworkSteps = [
  {
    letter: "T",
    title: "Truth",
    description: "Promote integrity in AI systems by educating youth on how algorithms are trained and deployed and advocating for evidence-based policies"
  },
  {
    letter: "R",
    title: "Representation",
    description: "Ensure that youth and marginalized communities are included in discussions about AI governance and advisory boards at local and national levels"
  },
  {
    letter: "A",
    title: "Access",
    description: "Develop a mechanism where access to such tools are provided on an equitable and inclusive basis"
  },
  {
    letter: "N",
    title: "Networks",
    description: "Build a multi-stakeholder community which are mission-aligned to bring together the necessary resources"
  },
  {
    letter: "S",
    title: "Safeguards",
    description: "Encourage the formation of guardrails in the form of governance that ensure civil liberties and privacy are protected in AI deployment"
  },
  {
    letter: "P",
    title: "Precision",
    description: "Create structured, detail-oriented pathways that focus on clearly defined interventions addressing pressing issues of AI-driven surveillance and censorship."
  },
  {
    letter: "A",
    title: "Accountability",
    description: "Push for oversight mechanisms that effectively hold both governments and corporations accountable for misuse and abuse of AI technologies"
  },
  {
    letter: "R",
    title: "Resilience",
    description: "Design governance models that endure and contribute to long-term democratic stability"
  },
  {
    letter: "E",
    title: "Equity",
    description: "Address algorithmic bias and ensuring that AI systems serve all communities fairly"
  },
  {
    letter: "N",
    title: "Innovation",
    description: "Advance technological development that combines progress with responsibility and prioritizes public trust"
  },
  {
    letter: "T",
    title: "Trust",
    description: "Harness truth to rebuild public trust by encouraging transparency and dialogue with all partners that allows citizens and youth, especially, to understand the systems affecting their lives"
  }
];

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

export default function FrameworkPage() {
  return (
    <Layout>
      <section className="section-padding bg-background relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="section-container relative z-10">
          <RevealSection className="text-center max-w-4xl mx-auto mb-20">
            <span className="text-accent font-bold tracking-widest uppercase text-xs mb-6 block">Policy Framework</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8">
              The <span className="text-gradient">TRANSPARENT</span> Standard
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our 11-step structured methodology for examining and advancing ethical AI governance.
            </p>
          </RevealSection>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 to-transparent md:-translate-x-1/2" />

            <div className="space-y-16 md:space-y-24">
              {frameworkSteps.map((step, index) => (
                <RevealSection key={index} delay={index % 2 * 100} className={cn(
                  "flex flex-col md:flex-row gap-8 md:gap-16 items-start relative",
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                )}>
                  {/* Timestamp/Letter indicator */}
                  <div className="absolute left-[20px] md:left-1/2 w-3 h-3 bg-primary rounded-full md:-translate-x-1/2 mt-8 md:mt-10 shadow-[0_0_10px_#00ffc2]" />

                  {/* Content */}
                  <div className={cn(
                    "flex-1 pl-12 md:pl-0",
                    index % 2 === 1 ? "md:text-left" : "md:text-right"
                  )}>
                    <div className={cn(
                      "inline-flex items-center justify-center w-16 h-16 rounded-xl bg-white/5 border border-white/10 mb-6",
                      "text-3xl font-bold text-gradient font-mono"
                    )}>
                      {step.letter}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Empty spacer for opposite side */}
                  <div className="flex-1 hidden md:block" />
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5 bg-secondary/20">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold mb-8">Adopt the Framework</h2>
          <Button variant="default" size="lg" className="rounded-full bg-primary text-black font-bold px-10">
            Download PDF Guide
          </Button>
        </div>
      </section>
    </Layout>
  );
}
