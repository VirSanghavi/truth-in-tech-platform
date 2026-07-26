import React, { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import ActionPdfLayout from "./ActionPdfLayout";
import {
  ArrowRight, Target, Activity, CheckCircle2, ChevronDown,
  Search, GitMerge, ShieldAlert, MessageSquare, Lightbulb, Rocket,
  Check, ChevronRight, Eye, FileText, Download, Target as TargetIcon
} from "lucide-react";

const RevealSection = ({ children, className, delay = 0, direction = "up" }: { children: React.ReactNode, className?: string, delay?: number, direction?: "up" | "down" | "left" | "right", key?: React.Key }) => {
  const { ref, isVisible } = useScrollReveal(0.1);
  
  const getTransform = () => {
    switch(direction) {
      case "up": return "translate-y-8";
      case "down": return "-translate-y-8";
      case "left": return "translate-x-8";
      case "right": return "-translate-x-8";
      default: return "translate-y-8";
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-500 ease-out will-change-transform", 
        isVisible ? "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0" : `opacity-0 ${getTransform()} scale-95 blur-sm`,
        className
      )}
      style={{ transitionDelay: `${delay * 0.5}ms` }}
    >
      {children}
    </div>
  );
};

export default function ActionPage() {
  const [activeStepMenu, setActiveStepMenu] = useState(1);
  const [step1Expanded, setStep1Expanded] = useState(false);
  const [step2Checks, setStep2Checks] = useState({ fairness: false, accessibility: false, consistency: false, clarity: false });
  const [step3Expanded, setStep3Expanded] = useState(false);
  const [step5Expanded, setStep5Expanded] = useState(false);
  
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulateSuccess, setSimulateSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const stepElements = [1, 2, 3, 4, 5, 6, 7].map(i => document.getElementById(`step-${i}`));
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      for (let i = stepElements.length - 1; i >= 0; i--) {
        const el = stepElements[i];
        if (el && el.offsetTop <= scrollPosition) {
          setActiveStepMenu(i + 1); break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToStep = (step: number) => {
    const el = document.getElementById(`step-${step}`);
    if (el) window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
  };

  const handlePrint = () => window.print();

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => { setIsSimulating(false); setSimulateSuccess(true); setTimeout(() => setSimulateSuccess(false), 3000); }, 1500);
  };

  const stepsOverview = [
    { num: 1, title: "System Mapping" }, { num: 2, title: "Impact Assessment" },
    { num: 3, title: "System Translation" }, { num: 4, title: "Governance Analysis" },
    { num: 5, title: "Stakeholder Engagement" }, { num: 6, title: "Propose Improvements" },
    { num: 7, title: "Sustain & Scale" }
  ];

  return (
    <div className="bg-[#020817] min-h-screen font-sans text-slate-50 selection:bg-emerald-500/30 overflow-hidden">
      <ActionPdfLayout />

      <div className="print:hidden">
        <Layout>
          {/* HERO SECTION */}
          <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden border-b border-white/10 group perspective-1000">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-[#020817] to-[#020817] scale-105 transition-transform group-hover:scale-110" style={{ transitionDuration: "10000ms" }}></div>
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] animate-[slideDown_60s_linear_infinite]" />
            <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse duration-10000" />
            
            <div className="max-w-6xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
              <RevealSection direction="up" delay={100}>
                <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-emerald-400 mb-8 backdrop-blur-md uppercase tracking-widest cursor-default">
                  <Activity className="w-4 h-4" /> Official Implementation Framework
                </div>
              </RevealSection>
              
              <RevealSection direction="down" delay={300}>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
                  Turn AI Awareness <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Into Action</span>
                </h1>
              </RevealSection>

              <RevealSection direction="up" delay={500}>
                <p className="text-xl md:text-2xl text-slate-300 font-light mb-10 max-w-3xl mx-auto leading-relaxed">
                  Youth are specifically positioned to transition AI accountability from theory to real-world impact. This actionable framework empowers you to map, assess, and tangibly reform local systems.
                </p>
              </RevealSection>
              
              <RevealSection direction="up" delay={700}>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                  <Button onClick={handlePrint} size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold rounded-full px-8 py-6 text-lg group transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(52,211,150,0.5)] flex items-center gap-2">
                    <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" /> Download Action Plan
                  </Button>
                  <Button variant="outline" onClick={() => scrollToStep(1)} size="lg" className="bg-transparent text-white border-white/20 hover:bg-white/5 font-bold rounded-full px-8 py-6 text-lg group transition-all">
                    Explore Framework Online <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </RevealSection>
              
              <div className="mt-24 animate-bounce text-white/30 hidden md:block">
                <ChevronDown className="w-8 h-8" />
              </div>
            </div>
          </section>

          {/* FRAMEWORK OVERVIEW */}
          <section className="py-20 relative bg-slate-950/50 backdrop-blur-sm border-b border-white/5">
            <div className="max-w-5xl mx-auto px-6">
              <div className="grid md:grid-cols-3 gap-8 mb-16">
                <RevealSection direction="left" delay={0}>
                  <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/5 transition-colors duration-500">
                    <h3 className="text-xl font-bold text-white mb-3">The Practical Issue</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">Automated systems are deciding real-world outcomes right now, functioning rapidly while external oversight remains frozen in bureaucracy.</p>
                  </div>
                </RevealSection>
                <RevealSection direction="up" delay={200}>
                  <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/5 transition-colors duration-500">
                    <h3 className="text-xl font-bold text-white mb-3">The Youth Advantage</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">A digitally native generation possesses the intuitive understanding needed to interrogate systems, turning technical failures into human narratives.</p>
                  </div>
                </RevealSection>
                <RevealSection direction="right" delay={400}>
                  <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)] hover:bg-emerald-500/10 transition-colors duration-500">
                    <h3 className="text-xl font-bold text-emerald-400 mb-3">Execution-Focused</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">This framework bypasses slow legislative processes. It focuses entirely on explicitly identifying and reforming deployed singular systems.</p>
                  </div>
                </RevealSection>
              </div>
            </div>

            {/* Sticky Navigation */}
            <div className="sticky top-16 z-50 w-full bg-[#020817]/90 backdrop-blur-md border-y border-white/10 hidden md:block shadow-2xl transition-all duration-300">
              <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                {stepsOverview.map((step) => (
                  <button key={step.num} onClick={() => scrollToStep(step.num)} className={cn("flex flex-col items-center justify-center h-full px-2 lg:px-4 border-b-2 transition-all duration-300 transform", activeStepMenu === step.num ? "border-emerald-400 opacity-100 scale-105" : "border-transparent opacity-50 hover:opacity-100 hover:scale-105")}>
                    <span className={cn("text-xs font-bold transition-colors", activeStepMenu === step.num ? "text-emerald-400" : "text-white")}>STEP {step.num}</span>
                    <span className="text-[10px] lg:text-xs text-slate-400 hidden lg:block tracking-wide uppercase truncate mt-1">{step.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* STEP 1: SYSTEM MAPPING */}
          <section id="step-1" className="py-24 md:py-32 border-b border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-blue-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="max-w-6xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
              <RevealSection direction="left" delay={100}>
                <div className="inline-flex items-center gap-2 text-blue-400 font-bold tracking-widest text-sm mb-4">
                  <Search className="w-5 h-5" /> 01 / SYSTEM MAPPING
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Identify Your Target</h2>
                <div className="text-lg text-slate-300 bg-white/5 p-6 rounded-2xl border-l-4 border-blue-500 mb-8 backdrop-blur-sm">
                  <strong className="block text-white mb-2">Instruction:</strong>
                  Identify one real, influenceable system tracking behavior, filtering applications, or distributing responses in your direct environment.
                </div>
              </RevealSection>
              
              <RevealSection direction="right" delay={300}>
                <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 p-8 rounded-3xl shadow-2xl transform transition-transform duration-700 hover:-translate-y-2">
                  <div className="mb-8 relative group/input">
                    <label className="block text-sm font-semibold text-slate-400 mb-2 uppercase tracking-wide transition-colors group-hover/input:text-blue-400">Identify Your System</label>
                    <div className="relative">
                      <input type="text" placeholder="e.g. Automated Canvas Exam Flags" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none transition-all duration-300 group-hover/input:border-blue-500 group-hover/input:shadow-[0_0_20px_rgba(59,130,246,0.1)]" disabled />
                      <div className="absolute right-3 top-3.5 bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded font-bold animate-pulse">VISUAL EXAMPLE</div>
                    </div>
                  </div>
                  <div>
                    <button onClick={() => setStep1Expanded(!step1Expanded)} className="w-full flex items-center justify-between text-left font-bold text-white bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/5 transition-all outline-none">
                      <span>View Approved System Examples</span>
                      <ChevronDown className={cn("w-5 h-5 transition-transform duration-500", step1Expanded && "rotate-180 text-blue-400")} />
                    </button>
                    <div className={cn("overflow-hidden transition-all duration-500 ease-[transition-timing-function:cubic-bezier(0.25,1,0.5,1)]", step1Expanded ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0")}>
                      <ul className="space-y-2 text-sm text-slate-300 pl-2 border-l-2 border-white/10">
                        <li className="flex gap-3 items-center p-2 hover:bg-white/5 rounded-md transition-colors"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Hiring/Resume applicant filters</li>
                        <li className="flex gap-3 items-center p-2 hover:bg-white/5 rounded-md transition-colors"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Scholarship processing algorithms</li>
                        <li className="flex gap-3 items-center p-2 hover:bg-white/5 rounded-md transition-colors"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Municipal response chatbots</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </RevealSection>
            </div>
          </section>

          {/* STEP 2: IMPACT ASSESSMENT */}
          <section id="step-2" className="py-24 md:py-32 border-b border-white/5 relative overflow-hidden group">
            <div className="absolute left-0 top-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none transition-all duration-1000 opacity-50 group-hover:opacity-100 group-hover:scale-110 group-hover:translate-x-12" />
            <div className="max-w-6xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
              <RevealSection direction="right" delay={300} className="order-2 md:order-1">
                <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 p-8 rounded-3xl shadow-2xl hover:border-purple-500/30 transition-all duration-500">
                  <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wide border-b border-white/10 pb-4">Assessment Matrix</h3>
                  <div className="space-y-3">
                    {Object.entries({ fairness: "Fairness: Are outcomes equitable?", accessibility: "Accessibility: Can all users navigate it?", consistency: "Consistency: Does it perform reliably?", clarity: "Clarity: Are results explainable?" }).map(([key, label], i) => (
                      <div key={key} onClick={() => setStep2Checks(prev => ({ ...prev, [key as keyof typeof step2Checks]: !prev[key as keyof typeof step2Checks] }))} className={cn("flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer transform duration-300 hover:scale-[1.02]", step2Checks[key as keyof typeof step2Checks] ? "bg-purple-500/10 border-purple-500/50 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]" : "bg-black/50 border-white/10 text-slate-400 hover:bg-white/5" )} style={{ transitionDelay: `${i * 50}ms` }}>
                        <div className={cn("w-6 h-6 rounded flex items-center justify-center transition-colors border duration-300", step2Checks[key as keyof typeof step2Checks] ? "bg-purple-500 border-purple-500 text-white" : "border-slate-600 bg-transparent" )}>
                          {step2Checks[key as keyof typeof step2Checks] && <Check className="w-4 h-4 animate-in zoom-in duration-300" />}
                        </div>
                        <span className="font-medium">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealSection>
              
              <RevealSection direction="left" delay={100} className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 text-purple-400 font-bold tracking-widest text-sm mb-4">
                  <TargetIcon className="w-5 h-5" /> 02 / IMPACT ASSESSMENT
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Evaluate Outcomes</h2>
                <div className="text-lg text-slate-300 bg-white/5 p-6 rounded-2xl border-l-4 border-purple-500 mb-6 backdrop-blur-sm">
                  <strong className="block text-white mb-2">Instruction:</strong> Directly extract specific outcome data from impacted user pools to prove systemic disparities structurally exist.
                </div>
                <ul className="space-y-4 pl-4 border-l-2 border-white/10">
                  {["Demand specific anomaly logs", "Compare baseline vs. marginalized outcomes", "Preserve timestamped instances"].map((text, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300 group/list transition-all hover:text-white">
                      <span className="w-2 h-2 rounded-full bg-purple-500 group-hover/list:scale-150 transition-transform duration-300" /> {text}
                    </li>
                  ))}
                </ul>
              </RevealSection>
            </div>
          </section>

          {/* STEP 3: SYSTEM TRANSLATION */}
          <section id="step-3" className="py-24 md:py-32 border-b border-white/5 relative bg-gradient-to-b from-transparent to-cyan-950/20 overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 relative z-10 text-center mb-16">
              <RevealSection direction="down" delay={100}>
                <div className="inline-flex items-center gap-2 text-cyan-400 font-bold tracking-widest text-sm mb-4">
                  <GitMerge className="w-5 h-5" /> 03 / SYSTEM TRANSLATION
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Demystify The Logic</h2>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto border border-white/10 bg-white/5 p-4 rounded-xl backdrop-blur-sm">
                  <strong className="text-white">Instruction:</strong> Eradicate the technical jargon. Translate the physical pathway of the algorithmic decision.
                </p>
              </RevealSection>
            </div>

            <div className="max-w-6xl mx-auto px-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 bg-slate-900/40 p-8 rounded-3xl border border-white/10 mb-8 relative shadow-2xl">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px] rounded-3xl pointer-events-none" />
                
                {[
                  { num: 1, title: "Inputs", sub: "Biometrics, Resumes, Triggers" },
                  { num: 2, title: "Process", sub: "Evaluating logic vs threshold" },
                  { num: 3, title: "Outputs", sub: "Final approval, denial, or flag" }
                ].map((item, i) => (
                  <React.Fragment key={i}>
                    <RevealSection direction="up" delay={200 + (i * 200)} className="w-full md:w-64">
                      <div className="relative z-10 bg-black/80 border border-white/10 p-6 rounded-2xl text-center group hover:border-cyan-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] hover:-translate-y-2">
                        <div className="w-12 h-12 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-4 border border-cyan-500/20 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">{item.num}</div>
                        <h4 className="font-bold text-white mb-2 uppercase tracking-wide">{item.title}</h4>
                        <p className="text-xs text-slate-400">{item.sub}</p>
                      </div>
                    </RevealSection>
                    {i < 2 && (
                      <RevealSection direction="left" delay={400 + (i * 200)} className="hidden md:flex flex-1 items-center justify-center text-cyan-400/50 relative px-4">
                        <div className="h-0.5 w-full bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 overflow-hidden rounded-full">
                          <div className="w-1/2 h-full bg-cyan-400 shadow-[0_0_15px_#22d3ee] animate-[translateX_2s_infinite_ease-in-out]" />
                        </div>
                        <ArrowRight className="absolute right-6 w-6 h-6 text-cyan-400 drop-shadow-[0_0_5px_#22d3ee]" />
                      </RevealSection>
                    )}
                    {i < 2 && (
                      <div className="md:hidden flex space-y-2 flex-col justify-center my-2 text-cyan-400/50 animate-bounce"><ChevronDown className="w-6 h-6" /></div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <RevealSection direction="up" delay={800} className="text-center">
                <Button onClick={() => setStep3Expanded(!step3Expanded)} variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/5 mx-auto rounded-full px-8 py-6 text-lg transition-all duration-300 hover:scale-105">
                  <Eye className="w-5 h-5 mr-3 text-cyan-400" />
                  {step3Expanded ? "Hide Example Breakdown" : "View Example Breakdown"}
                </Button>
                {step3Expanded && (
                  <div className="mt-8 p-8 bg-cyan-950/30 border border-cyan-500/30 text-left rounded-2xl backdrop-blur-md shadow-2xl max-w-3xl mx-auto animate-in fade-in zoom-in duration-500">
                    <h5 className="font-bold text-cyan-400 mb-4 text-xl border-b border-cyan-500/20 pb-4">Example: Video Interview Filter Mechanism</h5>
                    <p className="text-sm md:text-base text-slate-300 leading-relaxed text-left">
                      <strong>Input:</strong> Applicant uploads a 3-minute video response.<br/><br/>
                      <strong>Process:</strong> Vendor software cross-references speech syntax against a corporate "success" dataset.<br/><br/>
                      <strong>Output:</strong> A discrete "pass/fail" boolean routing the applicant instantly.
                    </p>
                  </div>
                )}
              </RevealSection>
            </div>
          </section>

          {/* STEP 4: GOVERNANCE ANALYSIS */}
          <section id="step-4" className="py-24 md:py-32 border-b border-white/5 relative">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              <RevealSection direction="down" delay={100} className="text-center mb-16">
                <div className="inline-flex items-center gap-2 text-rose-400 font-bold tracking-widest text-sm mb-4">
                  <ShieldAlert className="w-5 h-5" /> 04 / GOVERNANCE ANALYSIS
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Examine Oversight</h2>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto">Cross-reference the algorithm's functional capabilities strictly against the institution’s current codified regulations.</p>
              </RevealSection>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { icon: FileText, title: "Rules", desc: "Extract policies explicitly mandating human review, equal accessibility, or absolute due process.", delay: 200 },
                  { icon: GitMerge, title: "Gaps", desc: "Map technical outputs confirming precisely where software routinely bypasses promised human procedure.", delay: 400 },
                  { icon: Search, title: "Decision-Makers", desc: "Pinpoint the specific institutional administrative officer whose jurisdiction was technically overridden.", delay: 600 }
                ].map((col, i) => (
                  <RevealSection key={i} direction="up" delay={col.delay}>
                    <div className="bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 rounded-3xl p-8 hover:-translate-y-3 hover:shadow-[0_20px_40px_-20px_rgba(244,63,94,0.15)] transition-all duration-500 h-full flex flex-col group">
                      <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:text-rose-400 transition-all duration-500">
                        <col.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-rose-400 transition-colors">{col.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">{col.desc}</p>
                      <div className="h-1.5 w-12 bg-rose-500/50 rounded-full group-hover:w-full transition-all duration-700 ease-out" />
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          </section>

          {/* STEP 5: STAKEHOLDER ENGAGEMENT */}
          <section id="step-5" className="py-24 md:py-32 border-b border-white/5 relative">
            <div className="max-w-6xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-start">
              <RevealSection direction="right" delay={100} className="sticky top-32">
                <div className="inline-flex items-center gap-2 text-amber-400 font-bold tracking-widest text-sm mb-4">
                  <MessageSquare className="w-5 h-5" /> 05 / STAKEHOLDER ENGAGEMENT
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Initiate Direct Outreach</h2>
                <div className="text-lg text-slate-300 bg-white/5 p-6 rounded-2xl border-l-4 border-amber-500 mb-8 backdrop-blur-sm">
                  <strong className="block text-white mb-2">Instruction:</strong> Formally compel institutional decision-makers to publicly respond to the structural discrepancy.
                </div>
                
                <h4 className="font-bold text-white mb-4 uppercase tracking-wide text-sm">Escalation Triggers:</h4>
                <ul className="space-y-4">
                  {[
                    "Demand public vendor disparate impact audit reports.",
                    "Demand defined contestation pathway for automated denials.",
                    "Elevate inquiry deliberately past standard IT support channels."
                  ].map((text, i) => (
                    <li key={i} className="flex gap-4 p-4 rounded-xl bg-black/40 border border-white/10 hover:border-amber-500/30 hover:bg-white/5 transition-colors group">
                      <div className="text-amber-400 shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform"><ChevronRight className="w-5 h-5"/></div>
                      <p className="text-sm text-slate-300">{text}</p>
                    </li>
                  ))}
                </ul>
              </RevealSection>

              {/* Outreach Template Card */}
              <RevealSection direction="left" delay={300}>
                <div className="bg-slate-900/80 border border-white/10 rounded-3xl overflow-hidden shadow-2xl mt-8 md:mt-0 hover:shadow-[0_0_40px_rgba(245,158,11,0.08)] transition-shadow duration-500">
                  <div className="bg-white/5 border-b border-white/10 p-6 flex justify-between items-center cursor-pointer hover:bg-white/10 transition-colors" onClick={() => setStep5Expanded(!step5Expanded)}>
                    <div className="flex items-center gap-3 font-bold text-white text-lg">
                      <FileText className="w-6 h-6 text-amber-400" /> Executive Inquiry Draft
                    </div>
                    <ChevronDown className={cn("text-slate-400 transition-transform duration-500", step5Expanded && "rotate-180 text-amber-400")} />
                  </div>
                  <div className={cn("bg-black/80 transition-all duration-700 ease-in-out overflow-hidden text-sm text-slate-300 font-mono leading-relaxed", step5Expanded ? "max-h-[1000px] opacity-100 p-8" : "max-h-0 opacity-0 p-0 m-0 border-0")}>
                    SUBJECT: Formal Request for Procedural Clarification Regarding [System Name] Integration<br/><br/>
                    Dear [Decision-Maker Executive],<br/><br/>
                    Our team recently concluded an initial, systematic review evaluating the tangible outcomes produced by this localized deployment. We explicitly identify significant procedural anomalies originating directly from the system’s processing logic affecting [Impacted Group].<br/><br/>
                    In alignment with this institution's formalized policy guaranteeing [Manual Review], we formally compel documentation detailing the vendor-supplied disparate impact assessments validating this software's threshold operation.<br/><br/>
                    We request the scheduling of a brief, structured engagement meeting with your office.<br/><br/>
                    Respectfully,<br/>
                    [Your Organization]
                  </div>
                </div>
              </RevealSection>
            </div>
          </section>

          {/* STEP 6: PROPOSE IMPROVEMENTS */}
          <section id="step-6" className="py-24 md:py-32 border-b border-white/5 relative group perspective-1000">
            <div className="absolute inset-0 bg-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="max-w-6xl mx-auto px-6 relative z-10 text-center mb-16">
              <RevealSection direction="up" delay={100}>
                <div className="inline-flex items-center gap-2 text-emerald-400 font-bold tracking-widest text-sm mb-4">
                  <Lightbulb className="w-5 h-5" /> 06 / PROPOSE IMPROVEMENTS
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Develop Specific Recommendations</h2>
              </RevealSection>
            </div>

            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
              <div className="space-y-4 perspective-1000">
                {[
                  "Mandatory disclosures regarding automated processing",
                  "Clear, public explanation of output generation logic",
                  "Accessible, human-led review and appeal processes over automation",
                  "Periodic, third-party fairness evaluations enforcing compliance"
                ].map((text, i) => (
                  <RevealSection key={i} direction="left" delay={i * 150}>
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border-l-4 border-emerald-500 text-white font-medium shadow-lg backdrop-blur-sm transform hover:translate-x-4 transition-transform duration-500 cursor-default">
                      {text}
                    </div>
                  </RevealSection>
                ))}
              </div>

              <RevealSection direction="right" delay={400} className="w-full">
                <div className="bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl hover:border-emerald-500/30 transition-colors duration-500 h-full flex flex-col">
                  <label className="text-sm font-bold text-white mb-4 uppercase tracking-wide flex items-center gap-2"><Rocket className="w-4 h-4 text-emerald-400"/> Draft Your Proposal</label>
                  <textarea rows={6} placeholder="Outline your realistic recommendation here..." className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none mb-4 flex-1 focus:bg-white/10"></textarea>
                  <Button onClick={handleSimulate} className={cn("w-full font-bold transition-all disabled:opacity-80 py-6 text-lg tracking-wide rounded-xl", simulateSuccess ? "bg-emerald-500 text-black hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]" : "bg-emerald-500 hover:bg-emerald-400 text-black", isSimulating && "opacity-80 cursor-wait animate-pulse" )} disabled={isSimulating || simulateSuccess}>
                    {isSimulating ? "Simulating Submission..." : simulateSuccess ? "Proposal Documented!" : "Simulate Submission"}
                  </Button>
                </div>
              </RevealSection>
            </div>
          </section>

          {/* STEP 7: SUSTAIN & SCALE */}
          <section id="step-7" className="py-24 md:py-32 border-b border-white/5 relative overflow-hidden group">
            <div className="max-w-6xl mx-auto px-6 relative z-10">
              <RevealSection direction="down" delay={100} className="text-center mb-16">
                <div className="inline-flex items-center gap-2 text-blue-400 font-bold tracking-widest text-sm mb-4">
                  <Activity className="w-5 h-5" /> 07 / SUSTAIN & SCALE
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ensure Continuity</h2>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto">Focus on long-term continuity: track outcomes, share your results publicly, and expand community involvement.</p>
              </RevealSection>

              <div className="relative mt-20 perspective-1000">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 rounded-full overflow-hidden hidden md:block group-hover:bg-white/20 transition-colors duration-1000">
                  <div className="w-full h-full bg-blue-500 shadow-[0_0_20px_#3b82f6] transform -translate-x-full animate-[slideRight_4s_ease-in-out_infinite]" />
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 relative z-10">
                  <RevealSection direction="up" delay={200}>
                    <div className="bg-[#020817] border border-white/10 p-6 rounded-2xl text-center shadow-xl group/card hover:-translate-y-4 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-500 cursor-default">
                      <div className="w-8 h-8 rounded-full bg-blue-500 mx-auto -mt-10 mb-6 border-4 border-[#020817] shadow-[0_0_15px_#3b82f6] group-hover/card:scale-125 transition-transform duration-500" />
                      <h4 className="font-bold text-white mb-2">Track Outcomes</h4>
                      <p className="text-sm text-slate-400">Establish recurring metrics and verify compliance.</p>
                    </div>
                  </RevealSection>
                  <RevealSection direction="up" delay={400}>
                    <div className="bg-[#020817] border border-white/10 p-6 rounded-2xl text-center shadow-xl group/card hover:-translate-y-4 hover:shadow-[0_0_30px_rgba(96,165,250,0.15)] transition-all duration-500 cursor-default">
                      <div className="w-8 h-8 rounded-full bg-blue-400 mx-auto -mt-10 mb-6 border-4 border-[#020817] shadow-[0_0_15px_#60a5fa] group-hover/card:scale-125 transition-transform duration-500" />
                      <h4 className="font-bold text-white mb-2">Share Results</h4>
                      <p className="text-sm text-slate-400">Publish your process to create a replicable operational blueprint.</p>
                    </div>
                  </RevealSection>
                  <RevealSection direction="up" delay={600}>
                    <div className="bg-[#020817] border border-white/10 p-6 rounded-2xl text-center shadow-xl group/card hover:-translate-y-4 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-500 cursor-default">
                      <div className="w-8 h-8 rounded-full bg-cyan-400 mx-auto -mt-10 mb-6 border-4 border-[#020817] shadow-[0_0_15px_#22d3ee] group-hover/card:scale-125 transition-transform duration-500" />
                      <h4 className="font-bold text-white mb-2">Expand Involvement</h4>
                      <p className="text-sm text-slate-400">Embed oversight permanently within established student or union bodies.</p>
                    </div>
                  </RevealSection>
                </div>
              </div>
            </div>
          </section>

          {/* IMPLEMENTATION ROADMAP */}
          <section className="py-32 relative bg-slate-900/30 overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
              <RevealSection direction="up" delay={100}>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-16 text-center">Implementation Timeline</h2>
              </RevealSection>
              
              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <RevealSection direction="left" delay={200}>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 group/time hover:bg-emerald-950/40 hover:border-emerald-500/50 transition-all flex flex-col hover:-translate-y-3 shadow-xl duration-500 cursor-default">
                    <div className="mb-6 flex items-baseline gap-2 border-b border-white/10 pb-4 group-hover/time:border-emerald-500/30 transition-colors">
                      <h3 className="text-6xl font-black text-white/20 group-hover/time:text-emerald-400 transition-colors duration-500">30</h3>
                      <div className="font-bold text-slate-400 uppercase tracking-widest">Days</div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_5px_#34d399] group-hover/time:scale-150 transition-transform duration-500"/>Identify & Assess</h4>
                      <p className="text-slate-400 text-sm leading-relaxed group-hover/time:text-slate-300 transition-colors">Isolate your target system, identify the physical vendor/decision-makers, and conduct your initial disparate impact assessment. Compile the "System Brief."</p>
                    </div>
                  </div>
                </RevealSection>
                
                <RevealSection direction="up" delay={400}>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 group/time hover:bg-blue-950/40 hover:border-blue-500/50 transition-all flex flex-col hover:-translate-y-3 shadow-xl duration-500 cursor-default md:translate-y-6">
                    <div className="mb-6 flex items-baseline gap-2 border-b border-white/10 pb-4 group-hover/time:border-blue-500/30 transition-colors">
                      <h3 className="text-6xl font-black text-white/20 group-hover/time:text-blue-400 transition-colors duration-500">60</h3>
                      <div className="font-bold text-slate-400 uppercase tracking-widest">Days</div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_5px_#60a5fa] group-hover/time:scale-150 transition-transform duration-500"/>Engage & Propose</h4>
                      <p className="text-slate-400 text-sm leading-relaxed group-hover/time:text-slate-300 transition-colors">Map the localized oversight gaps and deploy formal structural inquiries. Present your findings alongside specific, implementable procedural modifications.</p>
                    </div>
                  </div>
                </RevealSection>
                
                <RevealSection direction="right" delay={600}>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 group/time hover:bg-cyan-950/40 hover:border-cyan-500/50 transition-all flex flex-col hover:-translate-y-3 shadow-xl duration-500 cursor-default md:translate-y-12">
                    <div className="mb-6 flex items-baseline gap-2 border-b border-white/10 pb-4 group-hover/time:border-cyan-500/30 transition-colors">
                      <h3 className="text-6xl font-black text-white/20 group-hover/time:text-cyan-400 transition-colors duration-500">90</h3>
                      <div className="font-bold text-slate-400 uppercase tracking-widest">Days</div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee] group-hover/time:scale-150 transition-transform duration-500"/>Scale & Entrench</h4>
                      <p className="text-slate-400 text-sm leading-relaxed group-hover/time:text-slate-300 transition-colors">Secure agreement on physical pilot modifications. Rigorously document the negotiation limits to institutionalize community-led oversight indefinitely.</p>
                    </div>
                  </div>
                </RevealSection>
              </div>
            </div>
          </section>
          
          <section className="py-32 relative overflow-hidden bg-emerald-950/20 text-center">
            <RevealSection direction="up" delay={100}>
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8">Ready to Transition to Execution?</h2>
              <Button onClick={() => scrollToStep(1)} size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold rounded-full px-12 py-8 text-xl group transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:scale-105">
                 Re-enter Framework <TargetIcon className="w-6 h-6 ml-3 group-hover:rotate-90 transition-transform duration-500" />
              </Button>
            </RevealSection>
          </section>

          {/* Global Animations via style */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes slideDown { 0% { background-position: 0 0; } 100% { background-position: 0 500px; } }
            .perspective-1000 { perspective: 1000px; }
          `}} />
        </Layout>
      </div>
    </div>
  );
}
