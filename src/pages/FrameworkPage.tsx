import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";
import { 
  Download, 
  Search, 
  Target, 
  MessageSquare, 
  FileText, 
  Users, 
  Lightbulb, 
  Rocket, 
  ShieldCheck,
  Building2,
  GraduationCap,
  HeartHandshake,
  Briefcase
} from "lucide-react";

const frameworkSteps = [
  {
    title: "Map Systems",
    explanation: "Identify where algorithmic or automated systems are already influencing decisions in your environment.",
    domains: "Focus on specific domains: education, hiring, public services, policing, healthcare access.",
    example: "A student identifies an AI-based attendance or grading tool in their school.",
    adaptation: "In some countries, this may be private-sector tools; in others, state-managed systems.",
    icon: Search
  },
  {
    title: "Define Impact",
    explanation: "Analyze how the system affects individuals and communities in practice—not just in theory.",
    domains: "Look at access, bias, clarity, and outcomes. Impact analysis should rely on observation, surveys, and lived experience, not assumptions.",
    example: "Does an automated admissions or screening system disadvantage certain groups?",
    adaptation: null,
    icon: Target
  },
  {
    title: "Translate Transparency",
    explanation: "Break down how the system works into language that non-technical audiences can understand.",
    domains: "This step is critical—transparency is meaningless without comprehension.",
    example: "Create a one-page explainer or short presentation on how a tool makes decisions.",
    adaptation: "Communication formats may vary (digital, in-person, translated materials).",
    icon: MessageSquare
  },
  {
    title: "Assess Governance",
    explanation: "Determine what rules, policies, or oversight mechanisms already exist.",
    domains: "This includes: School/district policies, local government guidelines, national regulations (if applicable).",
    example: "In the U.S., review district policies; in other countries, assess ministry or institutional guidelines.",
    adaptation: "Key point: This step ensures legal awareness without assuming uniform laws.",
    icon: FileText
  },
  {
    title: "Engage Institutions",
    explanation: "Initiate structured dialogue with decision-makers responsible for the system.",
    domains: "Stakeholders may include: School administrators, local officials, organizational leaders.",
    example: "Request a formal meeting or submit questions regarding system use and oversight.",
    adaptation: "Emphasize professionalism and clarity—not protest, but informed engagement.",
    icon: Users
  },
  {
    title: "Develop Proposals",
    explanation: "Create specific, realistic recommendations tailored to the institution and its constraints.",
    domains: "Examples of proposals: Disclosure policies (“This system uses automated decision-making”), periodic audits or reviews, clear appeal processes.",
    example: "Propose a disclosure policy: “This system uses automated decision-making.”",
    adaptation: "Proposals must align with local authority structures and feasibility.",
    icon: Lightbulb
  },
  {
    title: "Pilot Action",
    explanation: "Test one intervention at a small scale before broader advocacy.",
    domains: "Purpose: Demonstrates feasibility and builds credibility.",
    example: "Run a student-led forum or introduce a transparency disclosure in one classroom.",
    adaptation: null,
    icon: Rocket
  },
  {
    title: "Institutionalize Change",
    explanation: "Work toward embedding successful practices into ongoing systems.",
    domains: "Emphasize sustainability and continuity beyond one initiative.",
    example: "Formal adoption of transparency guidelines, creation of advisory groups, or policy integration.",
    adaptation: null,
    icon: ShieldCheck
  }
];

const crossSector = [
  {
    title: "Education Systems",
    icon: GraduationCap,
    desc: "Applying the framework to uncover algorithmic grading and surveillance in schools.",
  },
  {
    title: "Local Governments",
    icon: Building2,
    desc: "Evaluating public service and resource allocation algorithms for fairness.",
  },
  {
    title: "Nonprofits / NGOs",
    icon: HeartHandshake,
    desc: "Enhancing oversight in community-driven programs and social aid.",
  },
  {
    title: "Private-Sector Environment",
    icon: Briefcase,
    desc: "Pushing for consumer transparency and fair hiring technology in corporations.",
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
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-background min-h-screen">
      {/* 
        PRINT ONLY LAYOUT
        This section is hidden on the web and only appears when downloading/printing the PDF. 
        It yields a clean, structured, UN-style policy brief layout.
      */}
      <div className="hidden print:block bg-white text-black p-10 max-w-4xl mx-auto" style={{ fontFamily: "Arial, sans-serif" }}>
        <div className="border-b-2 border-slate-900 pb-6 mb-8 flex justify-between items-end">
          <img src={logo} alt="TruthInTech Logo" className="h-12 invert opacity-90" />
          <div className="text-right text-sm text-slate-500 font-semibold tracking-wider">
            POLICY TOOLKIT
          </div>
        </div>

        <h1 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
          The TruthInTech Implementation Framework: A Global Model for Youth-Led AI Transparency
        </h1>

        <div className="text-lg text-slate-800 leading-relaxed mb-10 border-l-4 border-slate-900 pl-6 py-2">
          <p className="mb-2">
            AI governance varies significantly by country and legal system, creating a global gap between technological deployment and public accountability. Youth stand as critical intermediaries between these growing systems and their communities.
          </p>
          <p>
            This framework is designed as a localized implementation model that provides a highly adaptable, real-world deployment strategy for youth to drive AI transparency within diverse legal environments.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-wider border-b border-slate-300 pb-2">
          Core Framework Steps
        </h2>

        <div className="space-y-8">
          {frameworkSteps.map((step, index) => (
            <div key={index} className="print-break-inside-avoid">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="bg-slate-900 text-white w-7 h-7 flex items-center justify-center rounded-full text-sm">
                  {index + 1}
                </span>
                {step.title}
              </h3>
              <p className="text-slate-700 font-medium mb-2 pl-9">{step.explanation}</p>
              
              <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1 mb-2">
                <li><strong>Context:</strong> {step.domains}</li>
                <li><strong>Example:</strong> {step.example}</li>
                {step.adaptation && <li><strong>Global Adaptation:</strong> {step.adaptation}</li>}
              </ul>
            </div>
          ))}
        </div>

        <div className="print-page-break mt-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-wider border-b border-slate-300 pb-2">
            Implementation Pathway
          </h2>
          <div className="grid grid-cols-3 gap-6 mb-12">
            <div className="p-4 border border-slate-300 bg-slate-50 rounded-md print-break-inside-avoid">
              <h4 className="font-bold text-slate-900 mb-2 border-b border-slate-200 pb-2">30 Days</h4>
              <p className="text-sm text-slate-700">Identify and analyze one specific AI system in your local environment.</p>
            </div>
            <div className="p-4 border border-slate-300 bg-slate-50 rounded-md print-break-inside-avoid">
              <h4 className="font-bold text-slate-900 mb-2 border-b border-slate-200 pb-2">60 Days</h4>
              <p className="text-sm text-slate-700">Engage institutional stakeholders and develop a custom policy proposal.</p>
            </div>
            <div className="p-4 border border-slate-300 bg-slate-50 rounded-md print-break-inside-avoid">
              <h4 className="font-bold text-slate-900 mb-2 border-b border-slate-200 pb-2">90 Days</h4>
              <p className="text-sm text-slate-700">Pilot the requested action at a small scale and document all results.</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-wider border-b border-slate-300 pb-2 mt-8">
            Why This Framework Works
          </h2>
          <ul className="list-disc pl-6 text-slate-700 space-y-3 mb-10">
            <li><strong>Local Adaptability:</strong> Designed to accommodate wildly different legal parameters and varying oversight bodies without losing momentum.</li>
            <li><strong>Institutional Alignment:</strong> Focused squarely on institutional communication, structured engagement, and feasibility rather than disruption for its own sake.</li>
            <li><strong>Scalability:</strong> Built for peer replication rather than centralized top-down management, scaling seamlessly across borders.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-wider border-b border-slate-300 pb-2 mt-8">
            Immediate Action
          </h2>
          <div className="bg-slate-900 text-white p-6 rounded-md print-break-inside-avoid">
            <ol className="list-decimal pl-5 space-y-2 font-medium">
              <li>Identify one automated system you interact with weekly.</li>
              <li>Explain how that system operates to one other person clearly.</li>
              <li>Ask one local institution a specific question about oversight of that system.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* 
        WEB LAYOUT
        The interactive, beautiful Web Application UI
      */}
      <div className="print-hide">
        <Layout>
          {/* Hero Section */}
          <section className="pt-32 pb-20 relative overflow-hidden flex flex-col justify-center items-center min-h-[650px]">
            <div className="absolute inset-0 bg-grid-white/5 bg-[size:30px_30px] opacity-20" />
            <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
            
            <div className="section-container relative z-10 text-center max-w-5xl">
              <RevealSection>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary mb-8 backdrop-blur-md">
                  <Globe className="w-4 h-4" /> Global Policy Toolkit
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-6 leading-[1.1]">
                  The TruthInTech <span className="text-gradient block mt-2">Implementation Framework</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-light mb-12 max-w-3xl mx-auto">
                  A Global Model for Youth-Led AI Transparency
                </p>

                <div className="text-left bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-md max-w-4xl mx-auto shadow-2xl mb-12">
                  <p className="text-lg text-white/90 leading-relaxed mb-4">
                    AI governance varies by country and legal system, creating a global gap between technological deployment and public accountability. Youth stand as critical intermediaries between institutions and communities.
                  </p>
                  <p className="text-lg text-white/90 leading-relaxed text-primary">
                    This framework is designed for localized implementation within diverse legal environments.
                  </p>
                </div>

                <Button 
                  onClick={handlePrint}
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-lg group transition-all"
                >
                  <Download className="w-5 h-5 mr-3 group-hover:-translate-y-1 transition-transform" />
                  Download Framework
                </Button>
              </RevealSection>
            </div>
          </section>

          {/* Core Framework Steps */}
          <section className="py-24 relative overflow-hidden bg-secondary/30 border-y border-white/5">
            <div className="section-container">
              <RevealSection className="mb-16 text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Structured Transparency Action</h2>
                <p className="text-muted-foreground text-lg">
                  An 8-step methodology designed to bridge the gap between AI understanding and institutional accountability.
                </p>
              </RevealSection>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {frameworkSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <RevealSection key={index} delay={index * 100} className="h-full">
                      <div className="bg-background/40 border border-white/5 hover:border-primary/50 transition-colors rounded-2xl p-6 h-full flex flex-col backdrop-blur-sm group hover:-translate-y-1 duration-300">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="text-2xl font-bold text-white/20 font-mono">
                            0{index + 1}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                        <p className="text-white/80 font-medium mb-4">{step.explanation}</p>
                        
                        <div className="mt-auto space-y-3 pt-4 border-t border-white/10 text-sm">
                          <div>
                            <span className="text-primary font-semibold block mb-1">Focus</span>
                            <span className="text-muted-foreground">{step.domains}</span>
                          </div>
                          <div>
                            <span className="text-accent font-semibold block mb-1">Example</span>
                            <span className="text-muted-foreground">{step.example}</span>
                          </div>
                          {step.adaptation && (
                            <div>
                              <span className="text-emerald-400 font-semibold block mb-1">Global Adaptation</span>
                              <span className="text-muted-foreground">{step.adaptation}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </RevealSection>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Additional Content - Dark Sections */}
          <section className="py-24 relative">
            <div className="section-container">
              
              <div className="grid lg:grid-cols-2 gap-16 mb-24">
                <RevealSection>
                  <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-primary pl-4">Why This Framework Works</h2>
                  <div className="space-y-6">
                    <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                      <h4 className="text-white font-bold text-lg mb-2">Local Adaptability</h4>
                      <p className="text-muted-foreground">Framework mechanics flex cleanly to accommodate disparate legal parameters across varying international and local governance structures.</p>
                    </div>
                    <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                      <h4 className="text-white font-bold text-lg mb-2">Institutional Alignment</h4>
                      <p className="text-muted-foreground">The strategy focuses resolutely on informed dialogue, specific proposals, and practical feasibility, distancing itself from disruption for its own sake.</p>
                    </div>
                    <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                      <h4 className="text-white font-bold text-lg mb-2">Scalable Replication</h4>
                      <p className="text-muted-foreground">Adoption expands through dynamic, decentralized replication rather than slow, centralized management.</p>
                    </div>
                  </div>
                </RevealSection>

                <RevealSection delay={200}>
                  <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-accent pl-4">Cross-Sector Application</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {crossSector.map((sector, i) => {
                      const Icon = sector.icon;
                      return (
                        <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                          <Icon className="w-8 h-8 text-accent mb-4" />
                          <h4 className="text-white font-bold mb-2">{sector.title}</h4>
                          <p className="text-sm text-muted-foreground">{sector.desc}</p>
                        </div>
                      )
                    })}
                  </div>
                </RevealSection>
              </div>

              {/* Pathway & Immediate Action */}
              <div className="grid lg:grid-cols-12 gap-8">
                <RevealSection className="lg:col-span-8">
                  <div className="bg-gradient-to-br from-secondary/80 to-background border border-white/10 rounded-2xl p-8 md:p-12 h-full">
                    <h2 className="text-3xl font-bold text-white mb-8">Implementation Pathway</h2>
                    <div className="relative">
                      {/* Timeline Line */}
                      <div className="absolute left-[20px] top-[10px] bottom-10 w-px bg-gradient-to-b from-primary to-transparent" />
                      
                      <div className="space-y-8 pl-12">
                        <div className="relative">
                          <div className="absolute -left-[54px] w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_#059669]" />
                          <h4 className="text-white font-bold text-xl mb-1">30 Days</h4>
                          <p className="text-muted-foreground">Identify and definitively analyze one specific automated system.</p>
                        </div>
                        <div className="relative">
                          <div className="absolute -left-[54px] w-4 h-4 rounded-full bg-primary/60" />
                          <h4 className="text-white font-bold text-xl mb-1">60 Days</h4>
                          <p className="text-muted-foreground">Engage stakeholders formally and develop a tailored proposal.</p>
                        </div>
                        <div className="relative">
                          <div className="absolute -left-[54px] w-4 h-4 rounded-full bg-primary/30" />
                          <h4 className="text-white font-bold text-xl mb-1">90 Days</h4>
                          <p className="text-muted-foreground">Pilot one actionable recommendation and document results.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </RevealSection>

                <RevealSection delay={200} className="lg:col-span-4">
                  <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8 h-full flex flex-col justify-center">
                    <h2 className="text-2xl font-bold text-white mb-6">Start Here (Immediate Action)</h2>
                    <ul className="space-y-4">
                      <li className="flex gap-3">
                        <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                        <span className="text-white/90">Identify one system you interact with weekly</span>
                      </li>
                      <li className="flex gap-3">
                        <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                        <span className="text-white/90">Explain it to one other person clearly</span>
                      </li>
                      <li className="flex gap-3">
                        <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                        <span className="text-white/90">Ask one institution a specific question about it</span>
                      </li>
                    </ul>
                  </div>
                </RevealSection>
              </div>

            </div>
          </section>

        </Layout>
      </div>
    </div>
  );
}
