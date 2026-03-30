import React from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";
import { 
  Download, Search, Target, MessageSquare, FileText, 
  Users, Lightbulb, ShieldCheck,
  BookOpen, Briefcase, Globe, Landmark,
  Activity, CheckCircle
} from "lucide-react";

const frameworkSteps = [
  {
    title: "Map Systems",
    explanation: "Identify where AI or automated decision-making systems are actively used in your environment. Focus on sectors like education, hiring, public services, or digital platforms.",
    example: "A student identifies an algorithm used for course placement or attendance tracking.",
    adaptation: "Systems may be government-run, school-based, or private depending on country.",
    icon: Search
  },
  {
    title: "Evaluate Impact",
    explanation: "Examine how these systems affect individuals and groups in practice. Consider fairness, accessibility, clarity, and outcomes. Use observation, peer input, or small surveys.",
    example: "Identify whether certain students are disproportionately affected by automated decisions.",
    adaptation: null,
    icon: Target
  },
  {
    title: "Clarify Function",
    explanation: "Translate how the system operates into clear, accessible language for non-technical audiences. Focus on inputs, outputs, and decision logic at a basic level.",
    example: "Create a short explainer showing how an algorithm influences grading or recommendations.",
    adaptation: "Format may vary—presentation, document, or discussion depending on context.",
    icon: MessageSquare
  },
  {
    title: "Review Oversight",
    explanation: "Identify what policies, rules, or oversight mechanisms already apply to the system. This may include school policies, organizational guidelines, or national regulations.",
    example: "Reviewing whether a school district has guidelines on automated tools.",
    adaptation: "Key point: This step ensures alignment with existing legal and institutional structures.",
    icon: FileText
  },
  {
    title: "Engage Decision-Makers",
    explanation: "Initiate informed and structured conversations with those responsible for the system. Stakeholders may include administrators, local officials, or organizational leaders.",
    example: "Requesting clarification on how a system is evaluated or monitored.",
    adaptation: "Emphasize professionalism, clarity, and evidence-based dialogue.",
    icon: Users
  },
  {
    title: "Propose Improvements",
    explanation: "Develop targeted, realistic recommendations tailored to the specific system and context.",
    example: "Examples: Clear disclosures when AI is used, defined review or appeal processes, periodic evaluation of outcomes.",
    adaptation: "Recommendations must reflect local feasibility and authority structures.",
    icon: Lightbulb
  },
  {
    title: "Sustain Implementation",
    explanation: "Work toward maintaining and expanding successful changes over time. Focus on continuity, not one-time action.",
    example: "Examples: Establishing ongoing student/community advisory input, documenting outcomes and sharing results.",
    adaptation: null,
    icon: ShieldCheck
  }
];

const crossSector = [
  {
    title: "Education",
    desc: "Evaluating school-based AI tools",
    example: "Assess automated grading, plagiarism detectors, or attendance monitoring systems.",
    icon: BookOpen
  },
  {
    title: "Local Government",
    desc: "Public service algorithms",
    example: "Review how resources are allocated or how predictive models assist in civic planning.",
    icon: Landmark
  },
  {
    title: "Organizations/NGOs",
    desc: "Program decision systems",
    example: "Ensure algorithmic models determining social aid or support services remain transparent.",
    icon: Globe
  },
  {
    title: "Private Sector",
    desc: "Hiring or platform moderation tools",
    example: "Push for clear disclosures on AI-assisted resume screening or content moderation.",
    icon: Briefcase
  }
];

// Reusing RevealSection with correct typing
interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const RevealSection = ({ children, className, delay = 0 }: RevealSectionProps) => {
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

export default function ActionPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-background min-h-screen font-sans">
      {/* PRINT ONLY LAYOUT */}
      <div className="hidden print:block bg-white text-black p-12 max-w-4xl mx-auto" style={{ fontFamily: "Arial, sans-serif" }}>
        
        {/* Header */}
        <div className="border-b-2 border-slate-900 pb-6 mb-8 flex items-end justify-between">
          <img src={logo} alt="TruthInTech" className="h-10 invert opacity-90" />
          <div className="text-sm font-bold tracking-widest text-slate-500 uppercase">
            Official Policy Framework
          </div>
        </div>

        {/* Title & Intro */}
        <h1 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
          The TruthInTech Implementation Framework: A Global Model for Youth-Led AI Accountability
        </h1>

        <div className="text-lg text-slate-800 leading-relaxed mb-10 border-l-4 border-slate-900 pl-6 py-2 bg-slate-50">
          <p className="mb-2">AI governance differs across countries and institutions, creating a gap between rapid AI adoption and public understanding or oversight. Youth are uniquely positioned as bridges between technical systems and the affected communities they live in.</p>
          <p>This framework is designed specifically for localized, practical implementation, providing realistic tools to assess and improve automated systems.</p>
        </div>

        {/* Core Framework */}
        <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-wide uppercase border-b border-slate-200 pb-2">
          Core Framework (7 Steps)
        </h2>
        <div className="space-y-6 mb-12">
          {frameworkSteps.map((step, index) => (
            <div key={index} className="print-break-inside-avoid">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
                <span className="bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">
                  {index + 1}
                </span>
                {step.title}
              </h3>
              <p className="text-slate-700 font-medium mb-2 pl-9">{step.explanation}</p>
              <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1">
                <li><strong>Example:</strong> {step.example}</li>
                {step.adaptation && <li><strong>Adaptation:</strong> {step.adaptation}</li>}
              </ul>
            </div>
          ))}
        </div>

        <div className="print-page-break mt-12" />

        <div className="grid grid-cols-2 gap-12 mb-12 mt-12">
          {/* Why This Matters */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4 tracking-wide uppercase border-b border-slate-200 pb-2">
              Why This Matters
            </h2>
            <ul className="list-disc pl-5 text-sm text-slate-700 space-y-3">
              <li><strong>The growing role:</strong> AI is increasingly essential in decision-making across all life sectors.</li>
              <li><strong>Informed oversight:</strong> Critical to prevent systemic biases and ensure fairness and transparency.</li>
              <li><strong>Youth perspectives:</strong> Essential in shaping responsible, inclusive use of tomorrow's tech.</li>
            </ul>
          </div>
          {/* Cross-Sector */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4 tracking-wide uppercase border-b border-slate-200 pb-2">
              Cross-Sector Application
            </h2>
            <ul className="list-disc pl-5 text-sm text-slate-700 space-y-2">
              {crossSector.map((sector, i) => (
                <li key={i}><strong>{sector.title}</strong>: {sector.desc}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pathway & Start Here */}
        <div className="grid grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4 tracking-wide uppercase border-b border-slate-200 pb-2">
              Implementation Pathway
            </h2>
            <div className="space-y-4 text-sm">
              <div className="border border-slate-300 p-3 rounded bg-slate-50">
                <strong>30 Days:</strong> Identify and evaluate one system
              </div>
              <div className="border border-slate-300 p-3 rounded bg-slate-50">
                <strong>60 Days:</strong> Engage stakeholders and develop recommendations
              </div>
              <div className="border border-slate-300 p-3 rounded bg-slate-50">
                <strong>90 Days:</strong> Pilot and document an initial change
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4 tracking-wide uppercase border-b border-slate-200 pb-2">
              Start Here
            </h2>
            <div className="bg-slate-900 text-white p-5 rounded-md">
              <ol className="list-decimal pl-5 space-y-3 text-sm font-medium">
                <li>Identify one system you regularly interact with</li>
                <li>Explain how it works to another person</li>
                <li>Ask one institution a specific, informed question</li>
              </ol>
            </div>
          </div>
        </div>

      </div>

      {/* WEB LAYOUT */}
      <div className="print-hide">
        <Layout>
          {/* Hero Section */}
          <section className="pt-32 pb-20 relative overflow-hidden flex flex-col justify-center min-h-[50vh] border-b border-white/10">
            <div className="absolute inset-0 bg-grid-white/5 bg-[size:40px_40px] opacity-10" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            
            <div className="section-container relative z-10 max-w-5xl mx-auto">
              <RevealSection>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-emerald-400 mb-6 backdrop-blur-md uppercase tracking-widest">
                  <Activity className="w-4 h-4" /> Official Implementation Model
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
                  The TruthInTech <span className="text-emerald-400 block mt-2">Implementation Framework</span>
                </h1>
                <p className="text-2xl text-muted-foreground font-light mb-10 border-l-4 border-emerald-500 pl-6">
                  A Global Model for Youth-Led AI Accountability
                </p>

                <div className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-md shadow-2xl mb-10">
                  <p className="text-lg text-white/90 leading-relaxed mb-4">
                    AI governance differs across countries and institutions, creating a gap between rapid AI adoption and public understanding or oversight. Youth stand as essential bridges between technical systems and affected communities.
                  </p>
                  <p className="text-lg text-primary font-medium">
                    This framework is explicitly designed for localized, practical implementation.
                  </p>
                </div>

                <Button 
                  onClick={handlePrint}
                  size="lg" 
                  className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-full px-8 py-6 text-lg group transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
                >
                  <Download className="w-5 h-5 mr-3 group-hover:-translate-y-1 transition-transform" />
                  Download as PDF
                </Button>
              </RevealSection>
            </div>
          </section>

          {/* Core Framework Steps */}
          <section className="py-24 relative overflow-hidden bg-background">
            <div className="absolute left-0 top-1/4 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="section-container max-w-5xl mx-auto relative z-10">
              <RevealSection className="mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Core Framework</h2>
                <p className="text-muted-foreground text-lg md:text-xl max-w-2xl border-l-2 border-emerald-500/50 pl-4">
                  A 7-step actionable, adaptable process for youth to evaluate and advocate for responsible AI systems locally.
                </p>
              </RevealSection>

              <div className="space-y-6">
                {frameworkSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <RevealSection key={index} delay={index * 50}>
                      <div className="bg-secondary/40 border border-white/10 hover:border-emerald-500/30 transition-all duration-300 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start backdrop-blur-sm group hover:bg-secondary/60 hover:-translate-y-1">
                        
                        {/* Number & Icon */}
                        <div className="flex flex-col items-center justify-center shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                          <span className="text-xs font-bold opacity-70 mb-0.5">STEP</span>
                          <span className="text-2xl font-black leading-none">{index + 1}</span>
                        </div>

                        {/* Content */}
                        <div className="flex-1 w-full">
                          <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                            {step.title}
                          </h3>
                          <p className="text-white/80 text-lg mb-6 leading-relaxed">
                            {step.explanation}
                          </p>
                          
                          <div className="grid md:grid-cols-2 gap-4 text-sm mt-auto">
                            <div className="border border-white/5 rounded-xl p-4 bg-background/50">
                              <span className="text-emerald-400 font-semibold flex items-center gap-2 mb-2">
                                <Target className="w-4 h-4" /> Example
                              </span>
                              <span className="text-muted-foreground">{step.example}</span>
                            </div>
                            {step.adaptation && (
                              <div className="border border-white/5 rounded-xl p-4 bg-background/50">
                                <span className="text-blue-400 font-semibold flex items-center gap-2 mb-2">
                                  <Globe className="w-4 h-4" /> Adaptation
                                </span>
                                <span className="text-muted-foreground">{step.adaptation}</span>
                              </div>
                            )}
                          </div>
                        </div>

                      </div>
                    </RevealSection>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Context & Sectors */}
          <section className="py-24 relative border-t border-white/10 bg-secondary/20">
            <div className="section-container max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16">
                
                {/* Why This Matters */}
                <RevealSection>
                  <div className="h-full bg-background border border-white/10 p-8 md:p-12 text-left rounded-3xl flex flex-col relative overflow-hidden group shadow-xl">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                     <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 border-l-4 border-emerald-500 pl-5">Why This Matters</h2>
                     <ul className="space-y-8 flex-1">
                       <li className="flex gap-5">
                         <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                           <Activity className="w-6 h-6" />
                         </div>
                         <div>
                           <strong className="block text-white text-lg mb-1">Growing Role of AI</strong>
                           <span className="text-muted-foreground">Automated decision-making is rapidly expanding across all essential societal sectors.</span>
                         </div>
                       </li>
                       <li className="flex gap-5">
                         <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                           <ShieldCheck className="w-6 h-6" />
                         </div>
                         <div>
                           <strong className="block text-white text-lg mb-1">Informed Oversight</strong>
                           <span className="text-muted-foreground">Without structured evaluation, automated systems can perpetuate severe structural harms.</span>
                         </div>
                       </li>
                       <li className="flex gap-5">
                         <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                           <Users className="w-6 h-6" />
                         </div>
                         <div>
                           <strong className="block text-white text-lg mb-1">Youth Leadership</strong>
                           <span className="text-muted-foreground">Youth perspectives are fundamentally essential in shaping responsible, inclusive tech use.</span>
                         </div>
                       </li>
                     </ul>
                  </div>
                </RevealSection>

                {/* Cross-Sector Application */}
                <RevealSection delay={200}>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 border-l-4 border-blue-500 pl-5">Cross-Sector Application</h2>
                  <div className="grid sm:grid-cols-2 gap-4 h-full">
                    {crossSector.map((sector, i) => {
                      const Icon = sector.icon;
                      return (
                        <div key={i} className="bg-background border border-white/10 p-6 rounded-2xl hover:border-blue-500/50 transition-all hover:bg-white/5 flex flex-col group">
                          <Icon className="w-8 h-8 text-blue-400 mb-5 group-hover:scale-110 transition-transform" />
                          <h4 className="text-white text-lg font-bold mb-1">{sector.title}</h4>
                          <p className="text-sm text-blue-200 mb-3 font-medium bg-blue-500/10 inline-block px-3 py-1 rounded-full self-start">{sector.desc}</p>
                          <p className="text-sm text-muted-foreground mt-auto">{sector.example}</p>
                        </div>
                      )
                    })}
                  </div>
                </RevealSection>

              </div>
            </div>
          </section>

          {/* Pathway & Immediate Action */}
          <section className="py-24 relative border-t border-white/10 bg-background">
            <div className="section-container max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-8">
                
                {/* Pathway */}
                <RevealSection className="lg:col-span-8">
                  <div className="border border-white/10 rounded-3xl p-8 md:p-12 h-full bg-secondary/30 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 relative z-10">Implementation Pathway</h2>
                    <div className="grid md:grid-cols-3 gap-6 relative z-10">
                      <div className="bg-background border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full z-0 transition-transform group-hover:scale-150" />
                        <h4 className="text-5xl font-black text-white/5 mb-2 absolute -top-4 -right-2">30</h4>
                        <h4 className="text-emerald-400 font-bold text-xl mb-3 relative z-10">30 Days</h4>
                        <p className="text-white/80 text-sm relative z-10 leading-relaxed">Identify and evaluate one specific AI or automated system.</p>
                      </div>
                      <div className="bg-background border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full z-0 transition-transform group-hover:scale-150" />
                        <h4 className="text-5xl font-black text-white/5 mb-2 absolute -top-4 -right-2">60</h4>
                        <h4 className="text-blue-400 font-bold text-xl mb-3 relative z-10">60 Days</h4>
                        <p className="text-white/80 text-sm relative z-10 leading-relaxed">Engage institutional stakeholders and develop recommendations.</p>
                      </div>
                      <div className="bg-background border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-bl-full z-0 transition-transform group-hover:scale-150" />
                        <h4 className="text-5xl font-black text-white/5 mb-2 absolute -top-4 -right-2">90</h4>
                        <h4 className="text-purple-400 font-bold text-xl mb-3 relative z-10">90 Days</h4>
                        <p className="text-white/80 text-sm relative z-10 leading-relaxed">Pilot and thoroughly document an initial actionable change.</p>
                      </div>
                    </div>
                  </div>
                </RevealSection>

                {/* Start Here */}
                <RevealSection delay={200} className="lg:col-span-4">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-8 md:p-10 h-full flex flex-col justify-center shadow-[0_0_30px_rgba(16,185,129,0.05)]">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-2">
                       Start Here
                    </h2>
                    <ul className="space-y-6">
                      <li className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center shrink-0 mt-0.5 shadow-lg"><span className="text-base font-bold">1</span></div>
                        <span className="text-white/90 font-medium text-lg leading-snug">Identify one system you regularly interact with</span>
                      </li>
                      <li className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center shrink-0 mt-0.5 shadow-lg"><span className="text-base font-bold">2</span></div>
                        <span className="text-white/90 font-medium text-lg leading-snug">Explain how it works to another person</span>
                      </li>
                      <li className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center shrink-0 mt-0.5 shadow-lg"><span className="text-base font-bold">3</span></div>
                        <span className="text-white/90 font-medium text-lg leading-snug">Ask one institution a specific, informed question</span>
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
