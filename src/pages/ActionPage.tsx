import React, { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import {
  ArrowRight, Target, Activity, CheckCircle2, ChevronDown,
  Search, GitMerge, ShieldAlert, MessageSquare, Lightbulb, Rocket,
  Check, ChevronRight, Eye, FileText, Download, Target as TargetIcon
} from "lucide-react";

// (Add RevealSection component here)
const RevealSection = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref}
      className={cn("transition-all duration-700 ease-out", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12", className)}
      style={{ transitionDelay: `${delay}ms` }}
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

  // Scroll spy for the sticky navigation
  useEffect(() => {
    const handleScroll = () => {
      const stepElements = [1, 2, 3, 4, 5, 6, 7].map(i => document.getElementById(`step-${i}`));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = stepElements.length - 1; i >= 0; i--) {
        const el = stepElements[i];
        if (el && el.offsetTop <= scrollPosition) {
          setActiveStepMenu(i + 1);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToStep = (step: number) => {
    const el = document.getElementById(`step-${step}`);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setSimulateSuccess(true);
      setTimeout(() => setSimulateSuccess(false), 3000);
    }, 1500);
  };

  const stepsOverview = [
    { num: 1, title: "System Mapping", desc: "Identify a system" },
    { num: 2, title: "Impact Assessment", desc: "Evaluate outcomes" },
    { num: 3, title: "System Translation", desc: "Break it down" },
    { num: 4, title: "Governance Analysis", desc: "Review policy" },
    { num: 5, title: "Stakeholder Engagement", desc: "Initiate outreach" },
    { num: 6, title: "Propose Improvements", desc: "Develop recommendations" },
    { num: 7, title: "Sustain & Scale", desc: "Ensure continuity" }
  ];

  return (
    <div className="bg-[#020817] min-h-screen font-sans text-slate-50 selection:bg-emerald-500/30">
      
      {/* =========================================
          PDF / PRINT ONLY LAYOUT (Highly Detailed)
          ========================================= */}
      <div className="hidden print:block bg-white text-black p-12 max-w-4xl mx-auto" style={{ fontFamily: "Arial, sans-serif" }}>
        
        {/* Header */}
        <div className="border-b-2 border-slate-900 pb-6 mb-8 flex items-end justify-between">
          <div className="text-2xl font-black tracking-tighter">TRUTH IN TECH</div>
          <div className="text-sm font-bold tracking-widest text-slate-500 uppercase">
            Official Policy Framework
          </div>
        </div>

        {/* Title & Intro */}
        <h1 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
          The TruthInTech Action Framework: A Youth-Led Model for AI Accountability
        </h1>

        <div className="text-lg text-slate-800 leading-relaxed mb-10 border-l-4 border-slate-900 pl-6 py-2 bg-slate-50">
          <h2 className="font-bold mb-2">Executive Summary</h2>
          <p className="mb-2 text-base">As artificial intelligence and automated systems become deeply embedded in public services, education, and private enterprise, traditional oversight mechanisms are struggling to keep pace. While high-level global policy debates continue, millions of automated decisions are actively shaping outcomes for individuals daily—often without transparency or effective accountability.</p>
          <p className="text-base">This framework is built on a practical premise: macro-level policies take years to establish, but localized, sector-specific oversight can be implemented immediately. TruthInTech is designed not merely to raise awareness, but to provide a structured, actionable playbook.</p>
        </div>

        {/* Expanded Framework */}
        <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-wide uppercase border-b border-slate-200 pb-2">
          Expanded 7-Step Framework
        </h2>
        <div className="space-y-8 mb-12">
          
          <div className="print-break-inside-avoid">
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <span className="bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">1</span>
              System Mapping
            </h3>
            <p className="text-slate-700 font-medium mb-1 pl-9"><strong>Objective:</strong> Identify and isolate a specific, influenceable automated system within your direct environment.</p>
            <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1 mb-2">
              <li>Document the exact name (or described function) of the software or system.</li>
              <li>Identify the institution responsible for its procurement.</li>
            </ul>
            <p className="text-sm pl-9 text-slate-600"><em>Example: A university student investigates "ProctorTrack," an automated exam proctoring software used by their institution.</em></p>
          </div>

          <div className="print-break-inside-avoid">
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <span className="bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">2</span>
              Impact Assessment
            </h3>
            <p className="text-slate-700 font-medium mb-1 pl-9"><strong>Objective:</strong> Evaluate the tangible consequences of the system on diverse populations.</p>
            <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1 mb-2">
              <li>Gather anecdotal and statistical evidence.</li>
              <li>Evaluate against Fairness, Accessibility, Consistency, and Clarity.</li>
            </ul>
            <p className="text-sm pl-9 text-slate-600"><em>Example: Collecting testimonies from students falsely flagged for academic dishonesty by software due to poor lighting or neurodivergent behavior patterns.</em></p>
          </div>

          <div className="print-break-inside-avoid">
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <span className="bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">3</span>
              System Translation
            </h3>
            <p className="text-slate-700 font-medium mb-1 pl-9"><strong>Objective:</strong> Demystify operations to make impact understandable to laypersons.</p>
            <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1 mb-2">
              <li>Diagram the architecture: Inputs, Process, and Outputs.</li>
              <li>Draft a one-page "Plain Language Brief".</li>
            </ul>
          </div>

          <div className="print-break-inside-avoid">
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <span className="bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">4</span>
              Governance Analysis
            </h3>
            <p className="text-slate-700 font-medium mb-1 pl-9"><strong>Objective:</strong> Map the existing regulatory environment governing the system.</p>
            <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1 mb-2">
              <li>Locate institutional policies on data privacy and tech usage.</li>
              <li>Identify gaps and who holds ultimate authority over the system.</li>
            </ul>
          </div>

          <div className="print-break-inside-avoid">
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <span className="bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">5</span>
              Stakeholder Engagement
            </h3>
            <p className="text-slate-700 font-medium mb-1 pl-9"><strong>Objective:</strong> Initiate formal dialogue with decision-makers.</p>
            <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1 mb-2">
              <li>Draft an inquiry letter detailing findings.</li>
              <li>Maintain a professional tone focusing on shared goals (fairness, accuracy).</li>
            </ul>
          </div>

          <div className="print-break-inside-avoid">
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <span className="bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">6</span>
              Propose Improvements
            </h3>
            <p className="text-slate-700 font-medium mb-1 pl-9"><strong>Objective:</strong> Present specific, actionable recommendations.</p>
            <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1 mb-2">
              <li>Align proposals with the institution's constraints (e.g. human-in-the-loop requirements).</li>
            </ul>
          </div>

          <div className="print-break-inside-avoid">
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <span className="bg-slate-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">7</span>
              Sustain & Scale
            </h3>
            <p className="text-slate-700 font-medium mb-1 pl-9"><strong>Objective:</strong> Ensure durable changes and expand the movement.</p>
            <ul className="list-disc pl-14 text-sm text-slate-600 space-y-1 mb-2">
              <li>Establish a recurring review schedule to monitor the system continually.</li>
            </ul>
          </div>
        </div>

        <div className="print-page-break mt-12" />

        {/* Case Scenarios */}
        <div className="mb-12 print-break-inside-avoid">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-wide uppercase border-b border-slate-200 pb-2">
            Case Scenarios
          </h2>
          <div className="mb-6">
            <h4 className="font-bold text-lg">Case A: Evaluating a Hiring Filter</h4>
            <p className="text-sm text-slate-700 mb-2"><strong>Problem:</strong> A retail chain automated resume screening tool disproportionately rejects applicants with employment gaps.</p>
            <p className="text-sm text-slate-700 mb-2"><strong>Process:</strong> Youth map the system, submit diverse sample resumes to test outcomes, translate the logic visually, and engage HR to request an override function.</p>
            <p className="text-sm text-slate-700"><strong>Outcome:</strong> Retailer suspends the tool pending vendor review, reverting conditionally to human screening.</p>
          </div>
          <div className="mb-6">
            <h4 className="font-bold text-lg">Case B: Municipal AI Chatbots</h4>
            <p className="text-sm text-slate-700 mb-2"><strong>Problem:</strong> A city government launches an AI chatbot for housing assistance that fails to parse queries from non-native English speakers.</p>
            <p className="text-sm text-slate-700 mb-2"><strong>Process:</strong> Community advocates map the tool, demonstrate failure loops, and propose adding a clear "Speak to Human Agent" button triggered early in failure patterns.</p>
            <p className="text-sm text-slate-700"><strong>Outcome:</strong> City updates interface, sharply dropping the abandonment rate.</p>
          </div>
        </div>

        {/* Tools & Outreach */}
        <div className="mb-12 print-break-inside-avoid">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-wide uppercase border-b border-slate-200 pb-2">
            Implementation Roadmap & Templates
          </h2>
          <div className="space-y-4 text-sm mb-6">
            <div className="border border-slate-300 p-3 rounded bg-slate-50">
              <strong>Phase 1 (30 Days):</strong> Discovery & Assessment. Produce a system brief.
            </div>
            <div className="border border-slate-300 p-3 rounded bg-slate-50">
              <strong>Phase 2 (60 Days):</strong> Analysis & Strategy. Send formal communications to stakeholders.
            </div>
            <div className="border border-slate-300 p-3 rounded bg-slate-50">
              <strong>Phase 3 (90 Days):</strong> Advocacy. Hold meetings and institutionalize reviews for continuity.
            </div>
          </div>
          
          <h4 className="font-bold text-lg mb-2">Formal Outreach Template</h4>
          <div className="bg-slate-100 p-4 border border-slate-300 rounded font-mono text-xs">
            Subject: Inquiry Regarding [Name of System] Evaluation<br/><br/>
            Dear [Official/Department Head],<br/><br/>
            I am writing on behalf of [Your Group], regarding the recent implementation of [Name of System]. As stakeholders directly impacted by this system, we have studied its outcomes. While we recognize the intended efficiency, our assessment has raised questions regarding [transparency/bias/impact].<br/><br/>
            We have prepared a brief analysis outlining constructive modifications. We would appreciate the opportunity to schedule a brief meeting on [Proposed Date] to discuss how to collaboratively ensure this system aligns with standards of fairness and accountability.<br/><br/>
            Sincerely,<br/>
            [Your Name]
          </div>
        </div>

      </div>


      {/* =========================================
          WEB / INTERACTIVE LAYOUT (print:hidden)
          ========================================= */}
      <div className="print:hidden">
        <Layout>
          {/* HERO SECTION */}
          <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden border-b border-white/10">
            {/* Subtle Parallax / Layered Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-[#020817] to-[#020817]"></div>
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
            <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse duration-10000" />
            
            <div className="max-w-6xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
              <RevealSection>
                <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-emerald-400 mb-8 backdrop-blur-md uppercase tracking-widest cursor-default">
                  <Activity className="w-4 h-4" /> Official Implementation Framework
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
                  Turn AI Awareness <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Into Action</span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-300 font-light mb-10 max-w-3xl mx-auto leading-relaxed">
                  Youth are uniquely positioned to transition AI accountability from theory to real-world impact. This actionable framework empowers you to map, assess, and reform automated systems making decisions in your community.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                  <Button 
                    onClick={handlePrint}
                    size="lg" 
                    className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold rounded-full px-8 py-6 text-lg group transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(52,211,150,0.5)] flex items-center gap-2"
                  >
                    <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                    Download Action Plan
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => scrollToStep(1)}
                    size="lg" 
                    className="bg-transparent text-white border-white/20 hover:bg-white/5 font-bold rounded-full px-8 py-6 text-lg group transition-all"
                  >
                    Explore Framework Online
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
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
              <RevealSection>
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                  <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                    <h3 className="text-xl font-bold text-white mb-3">The Practical Issue</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">AI accountability isn't just a future problem; automated systems are deciding student placements, hiring, and public resource allocation right now, often with little scrutiny.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                    <h3 className="text-xl font-bold text-white mb-3">The Youth Advantage</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">A digitally native generation possesses the intuitive understanding needed to interrogate these systems, turning obscure technical failures into clear, human-centric narratives.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/[0.03] border border-emerald-500/20 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
                    <h3 className="text-xl font-bold text-emerald-400 mb-3">Execution-Focused</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">This framework bypasses slow legislative processes. It focuses on identifying, auditing, and reforming singular, localized systems that affect you directly.</p>
                  </div>
                </div>
              </RevealSection>
            </div>

            {/* Sticky Navigation */}
            <div className="sticky top-16 z-50 w-full bg-[#020817]/80 backdrop-blur-md border-y border-white/10 hidden md:block">
              <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                {stepsOverview.map((step) => (
                  <button
                    key={step.num}
                    onClick={() => scrollToStep(step.num)}
                    className={cn(
                      "flex flex-col items-center justify-center h-full px-2 lg:px-4 border-b-2 transition-all duration-300",
                      activeStepMenu === step.num ? "border-emerald-400 opacity-100" : "border-transparent opacity-50 hover:opacity-100"
                    )}
                  >
                    <span className={cn("text-xs font-bold", activeStepMenu === step.num ? "text-emerald-400" : "text-white")}>
                      STEP {step.num}
                    </span>
                    <span className="text-[10px] lg:text-xs text-slate-400 hidden lg:block tracking-wide uppercase truncate mt-1">
                      {step.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* CORE FRAMEWORK STEPS */}
          <section className="relative bg-[#020817]">
            
            {/* STEP 1: SYSTEM MAPPING */}
            <div id="step-1" className="py-24 md:py-32 border-b border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-blue-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="max-w-5xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 text-blue-400 font-bold tracking-widest text-sm mb-4">
                    <Search className="w-5 h-5" /> 01 / SYSTEM MAPPING
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Identify Your Target</h2>
                  <div className="text-lg text-slate-300 bg-white/5 p-6 rounded-2xl border-l-4 border-blue-500 mb-8">
                    <strong className="block text-white mb-2">Instruction:</strong>
                    Identify one real, influenceable system that uses automation, algorithmic sorting, or AI to make decisions impacting people in your environment.
                  </div>
                </div>
                
                <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 p-8 rounded-3xl shadow-xl">
                  {/* Visual Input Panel */}
                  <div className="mb-8">
                    <label className="block text-sm font-semibold text-slate-400 mb-2 uppercase tracking-wide">Identify Your System</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="e.g. Canvas Automated Grading"
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                        disabled
                      />
                      <div className="absolute right-3 top-3.5 bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded font-bold">VISUAL EXAMPLE</div>
                    </div>
                  </div>

                  {/* Expandable Examples */}
                  <div>
                    <button 
                      onClick={() => setStep1Expanded(!step1Expanded)}
                      className="w-full flex items-center justify-between text-left font-bold text-white bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/5 transition-all"
                    >
                      <span>View Approved System Examples</span>
                      <ChevronDown className={cn("w-5 h-5 transition-transform duration-300", step1Expanded && "rotate-180")} />
                    </button>
                    <div className={cn("overflow-hidden transition-all duration-500", step1Expanded ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0")}>
                      <ul className="space-y-2 text-sm text-slate-300 pl-2 border-l border-white/10">
                        <li className="flex gap-2 items-center p-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Resume filtering tools used by companies</li>
                        <li className="flex gap-2 items-center p-2 bg-white/5 rounded-md"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Social media recommendation systems</li>
                        <li className="flex gap-2 items-center p-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Scholarship/application filtering tools</li>
                        <li className="flex gap-2 items-center p-2 bg-white/5 rounded-md"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Customer service AI systems</li>
                        <li className="flex gap-2 items-center p-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Public-facing digital platforms</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 2: IMPACT ASSESSMENT */}
            <div id="step-2" className="py-24 md:py-32 border-b border-white/5 relative overflow-hidden group">
              <div className="absolute left-0 top-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none transition-opacity duration-1000 opacity-50 group-hover:opacity-100" />
              <div className="max-w-5xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1 bg-slate-900/50 backdrop-blur-sm border border-white/10 p-8 rounded-3xl shadow-xl">
                  <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wide border-b border-white/10 pb-4">Assessment Matrix</h3>
                  <div className="space-y-3">
                    {Object.entries({
                      fairness: "Fairness: Are outcomes equitable?",
                      accessibility: "Accessibility: Can all users navigate it?",
                      consistency: "Consistency: Does it perform reliably?",
                      clarity: "Clarity: Are results explainable?"
                    }).map(([key, label]) => (
                      <div 
                        key={key} 
                        onClick={() => setStep2Checks(prev => ({ ...prev, [key as keyof typeof step2Checks]: !prev[key as keyof typeof step2Checks] }))}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer",
                          step2Checks[key as keyof typeof step2Checks] 
                            ? "bg-purple-500/10 border-purple-500/50 text-white" 
                            : "bg-black/50 border-white/10 text-slate-400 hover:bg-white/5"
                        )}
                      >
                        <div className={cn(
                          "w-6 h-6 rounded flex items-center justify-center transition-colors border",
                          step2Checks[key as keyof typeof step2Checks] ? "bg-purple-500 border-purple-500 text-white" : "border-slate-600 bg-transparent"
                        )}>
                          {step2Checks[key as keyof typeof step2Checks] && <Check className="w-4 h-4" />}
                        </div>
                        <span className="font-medium">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="order-1 md:order-2">
                  <div className="inline-flex items-center gap-2 text-purple-400 font-bold tracking-widest text-sm mb-4">
                    <TargetIcon className="w-5 h-5" /> 02 / IMPACT ASSESSMENT
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Evaluate Outcomes</h2>
                  <div className="text-lg text-slate-300 bg-white/5 p-6 rounded-2xl border-l-4 border-purple-500 mb-6">
                    <strong className="block text-white mb-2">Instruction:</strong>
                    Directly evaluate real outcomes across multiple users. Force specificity in your analysis.
                  </div>
                  <ul className="space-y-4 pl-4 border-l-2 border-white/10">
                    <li className="flex items-center gap-3 text-slate-300"><span className="w-2 h-2 rounded-full bg-purple-500" /> Look for distinct outcome patterns</li>
                    <li className="flex items-center gap-3 text-slate-300"><span className="w-2 h-2 rounded-full bg-purple-500" /> Compare diverse user experiences</li>
                    <li className="flex items-center gap-3 text-slate-300"><span className="w-2 h-2 rounded-full bg-purple-500" /> Identify and document inconsistencies</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* STEP 3: SYSTEM TRANSLATION */}
            <div id="step-3" className="py-24 md:py-32 border-b border-white/5 relative bg-gradient-to-b from-transparent to-white/[0.01]">
              <div className="max-w-5xl mx-auto px-6 relative z-10 text-center mb-16">
                <div className="inline-flex items-center gap-2 text-cyan-400 font-bold tracking-widest text-sm mb-4">
                  <GitMerge className="w-5 h-5" /> 03 / SYSTEM TRANSLATION
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Demystify The Logic</h2>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto border border-white/10 bg-white/5 p-4 rounded-xl">
                  <strong className="text-white">Instruction:</strong> Break the system into Inputs, Process, and Outputs. The goal is to make it actively understandable to anyone natively.
                </p>
              </div>

              <div className="max-w-5xl mx-auto px-6">
                {/* Visual Flow Diagram */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 bg-slate-900/40 p-8 rounded-3xl border border-white/10 mb-8 relative">
                  <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px] rounded-3xl" />
                  
                  {/* Inputs */}
                  <div className="relative z-10 bg-black/60 border border-white/10 p-6 rounded-2xl w-full md:w-64 text-center group hover:border-cyan-500/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-4 border border-cyan-500/20 group-hover:scale-110 transition-transform">1</div>
                    <h4 className="font-bold text-white mb-2 uppercase tracking-wide">Inputs</h4>
                    <p className="text-xs text-slate-400">Data collected (e.g., student location, eye movement)</p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden md:flex flex-1 items-center justify-center text-cyan-400/50 opacity-50 relative">
                    <div className="h-0.5 w-full bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 overflow-hidden">
                      <div className="w-1/2 h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-[translateX_2s_infinite]" />
                    </div>
                    <ArrowRight className="absolute right-4 w-6 h-6" />
                  </div>
                  <div className="md:hidden flex space-y-2 flex-col justify-center my-2 text-cyan-400/50"><ChevronDown className="w-6 h-6" /></div>

                  {/* Process */}
                  <div className="relative z-10 bg-black/60 border border-white/10 p-6 rounded-2xl w-full md:w-64 text-center group hover:border-cyan-500/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-4 border border-cyan-500/20 group-hover:scale-110 transition-transform">2</div>
                    <h4 className="font-bold text-white mb-2 uppercase tracking-wide">Process</h4>
                    <p className="text-xs text-slate-400">Algorithmic evaluation against set thresholds</p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden md:flex flex-1 items-center justify-center text-cyan-400/50 opacity-50 relative">
                    <div className="h-0.5 w-full bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 overflow-hidden">
                      <div className="w-1/2 h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-[translateX_2s_infinite]" />
                    </div>
                    <ArrowRight className="absolute right-4 w-6 h-6" />
                  </div>
                  <div className="md:hidden flex space-y-2 flex-col justify-center my-2 text-cyan-400/50"><ChevronDown className="w-6 h-6" /></div>

                  {/* Outputs */}
                  <div className="relative z-10 bg-black/60 border border-white/10 p-6 rounded-2xl w-full md:w-64 text-center group hover:border-cyan-500/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-4 border border-cyan-500/20 group-hover:scale-110 transition-transform">3</div>
                    <h4 className="font-bold text-white mb-2 uppercase tracking-wide">Outputs</h4>
                    <p className="text-xs text-slate-400">Final decision (e.g., flag for academic dishonesty)</p>
                  </div>
                </div>

                <div className="text-center">
                  <Button 
                    onClick={() => setStep3Expanded(!step3Expanded)}
                    variant="outline" 
                    className="bg-transparent border-white/20 text-white hover:bg-white/5 mx-auto rounded-full px-6"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    {step3Expanded ? "Hide Example Breakdown" : "View Example Breakdown"}
                  </Button>
                  {step3Expanded && (
                    <div className="mt-6 p-6 bg-cyan-950/20 border border-cyan-500/20 text-left rounded-xl backdrop-blur-sm shadow-xl max-w-2xl mx-auto animate-in fade-in slide-in-from-top-4">
                      <h5 className="font-bold text-cyan-400 mb-2">Example: Automated Video Interview Filter</h5>
                      <p className="text-sm text-slate-300 leading-relaxed group-hover:text-white transition-colors">
                        <strong>Input:</strong> Applicant uploads a 3-minute video response.<br/><br/>
                        <strong>Process:</strong> Software analyzes facial micro-expressions, speech patterns, and vocabulary against a database of "successful" employee profiles.<br/><br/>
                        <strong>Output:</strong> A generated "fit score" determining if the applicant moves to human review.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* STEP 4: GOVERNANCE ANALYSIS */}
            <div id="step-4" className="py-24 md:py-32 border-b border-white/5 relative">
              <div className="max-w-6xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                  <div className="inline-flex items-center gap-2 text-rose-400 font-bold tracking-widest text-sm mb-4">
                    <ShieldAlert className="w-5 h-5" /> 04 / GOVERNANCE ANALYSIS
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Examine Oversight</h2>
                  <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                    Identify existing policies, locate the gaps, and establish exactly who holds responsibility.
                  </p>
                </div>

                {/* Structured Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white mb-6">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Rules</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">What written policies currently apply to this space? Assess student handbooks, terms of service, or local law.</p>
                    <div className="h-1 w-12 bg-rose-500/50 rounded-full" />
                  </div>
                  
                  <div className="bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl delay-100">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white mb-6">
                      <GitMerge className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Gaps</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">Where does the technology outpace the policy? Identify instances where human intervention is bypassed.</p>
                    <div className="h-1 w-12 bg-rose-500/50 rounded-full" />
                  </div>

                  <div className="bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl delay-200">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white mb-6">
                      <Search className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Decision-Makers</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">Who actually bought this software? Who can turn it off? Pinpoint the precise administrative role holding authority.</p>
                    <div className="h-1 w-12 bg-rose-500/50 rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 5: STAKEHOLDER ENGAGEMENT */}
            <div id="step-5" className="py-24 md:py-32 border-b border-white/5 relative">
              <div className="max-w-5xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-start">
                <div className="sticky top-32">
                  <div className="inline-flex items-center gap-2 text-amber-400 font-bold tracking-widest text-sm mb-4">
                    <MessageSquare className="w-5 h-5" /> 05 / STAKEHOLDER ENGAGEMENT
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Initiate Direct Outreach</h2>
                  <div className="text-lg text-slate-300 bg-white/5 p-6 rounded-2xl border-l-4 border-amber-500 mb-8">
                    <strong className="block text-white mb-2">Instruction:</strong>
                    Initiate direct, professional outreach using structured, fact-based inquiries to demand transparency. 
                  </div>
                  
                  <h4 className="font-bold text-white mb-4 uppercase tracking-wide text-sm">Key Questions to Ask:</h4>
                  <ul className="space-y-4">
                    <li className="flex gap-4 p-4 rounded-xl bg-black/40 border border-white/10 hover:border-amber-500/30 transition-colors">
                      <div className="text-amber-400 shrink-0 mt-1"><ChevronRight className="w-5 h-5"/></div>
                      <p className="text-sm text-slate-300">How is the system's accuracy audited across different demographic groups?</p>
                    </li>
                    <li className="flex gap-4 p-4 rounded-xl bg-black/40 border border-white/10 hover:border-amber-500/30 transition-colors">
                      <div className="text-amber-400 shrink-0 mt-1"><ChevronRight className="w-5 h-5"/></div>
                      <p className="text-sm text-slate-300">What is the formal procedure for a user to contest an automated decision?</p>
                    </li>
                  </ul>
                </div>

                {/* Outreach Template Card */}
                <div className="bg-slate-900/80 border border-white/10 rounded-3xl overflow-hidden shadow-2xl mt-8 md:mt-0">
                  <div className="bg-white/5 border-b border-white/10 p-6 flex justify-between items-center cursor-pointer" onClick={() => setStep5Expanded(!step5Expanded)}>
                    <div className="flex items-center gap-3 font-bold text-white">
                      <FileText className="w-5 h-5 text-slate-400" />
                      Formal Outreach Template
                    </div>
                    <ChevronDown className={cn("text-slate-400 transition-transform duration-300", step5Expanded && "rotate-180")} />
                  </div>
                  <div className={cn("bg-black/50 p-6 transition-all duration-500 overflow-hidden text-sm text-slate-400 font-mono leading-relaxed", step5Expanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0 p-0 m-0 border-0")}>
                    Subject: Inquiry Regarding [System Name] Implementation<br/><br/>
                    Dear [Name],<br/><br/>
                    I am writing to request documentation on the automated decision-making processes governing [Specific Program/Outcome].<br/><br/>
                    As impacted stakeholders, we have analyzed its outputs and noted potential discrepancies affecting [Vulnerable Group]. We request a formal review of its fairness audits and clarification on how human oversight is maintained.<br/><br/>
                    We look forward to collaborating towards an equitable resolution.<br/><br/>
                    Sincerely,<br/>
                    [Your Name/Group]
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 6: PROPOSE IMPROVEMENTS */}
            <div id="step-6" className="py-24 md:py-32 border-b border-white/5 relative group">
              <div className="absolute inset-0 bg-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="max-w-5xl mx-auto px-6 relative z-10 text-center mb-16">
                <div className="inline-flex items-center gap-2 text-emerald-400 font-bold tracking-widest text-sm mb-4">
                  <Lightbulb className="w-5 h-5" /> 06 / PROPOSE IMPROVEMENTS
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Develop Specific Recommendations</h2>
              </div>

              <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border-l-4 border-emerald-500 text-white font-medium shadow-lg backdrop-blur-sm">
                    Mandatory Disclosures when AI is actively used
                  </div>
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border-l-4 border-emerald-500 text-white font-medium shadow-lg backdrop-blur-sm">
                    Clear, public explanation of output generation
                  </div>
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border-l-4 border-emerald-500 text-white font-medium shadow-lg backdrop-blur-sm">
                    Accessible, human-led review and appeal processes
                  </div>
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border-l-4 border-emerald-500 text-white font-medium shadow-lg backdrop-blur-sm">
                    Periodic, third-party fairness evaluations
                  </div>
                </div>

                <div className="bg-black/60 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
                  <label className="block text-sm font-bold text-white mb-4 uppercase tracking-wide flex items-center gap-2"><Rocket className="w-4 h-4 text-emerald-400"/> Draft Your Proposal</label>
                  <textarea 
                    rows={6}
                    placeholder="Outline your realistic recommendation here..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none mb-4"
                  ></textarea>
                  <Button 
                    onClick={handleSimulate}
                    className={cn(
                      "w-full font-bold transition-all disabled:opacity-80", 
                      simulateSuccess ? "bg-emerald-500 text-black hover:bg-emerald-500" : "bg-emerald-500 hover:bg-emerald-400 text-black",
                      isSimulating && "opacity-80 cursor-wait"
                    )}
                    disabled={isSimulating || simulateSuccess}
                  >
                    {isSimulating ? "Simulating Submission..." : simulateSuccess ? "Proposal Documented!" : "Simulate Submission"}
                  </Button>
                </div>
              </div>
            </div>

            {/* STEP 7: SUSTAIN & SCALE */}
            <div id="step-7" className="py-24 md:py-32 border-b border-white/5 relative overflow-hidden">
              <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                  <div className="inline-flex items-center gap-2 text-blue-400 font-bold tracking-widest text-sm mb-4">
                    <Activity className="w-5 h-5" /> 07 / SUSTAIN & SCALE
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ensure Continuity</h2>
                  <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                    Focus on long-term continuity: track outcomes, share your results publicly, and expand community involvement.
                  </p>
                </div>

                {/* Timeline Visualization */}
                <div className="relative mt-20">
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 rounded-full overflow-hidden hidden md:block">
                    <div className="w-full h-full bg-blue-500 shadow-[0_0_20px_#3b82f6] transform -translate-x-full animate-[slideRight_3s_ease-in-out_infinite]" />
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-8 relative z-10">
                    <div className="bg-[#020817] border border-white/10 p-6 rounded-2xl text-center shadow-xl group hover:-translate-y-2 transition-transform">
                      <div className="w-6 h-6 rounded-full bg-blue-500 mx-auto -mt-10 mb-6 border-4 border-[#020817] shadow-[0_0_15px_#3b82f6]" />
                      <h4 className="font-bold text-white mb-2">Track Outcomes</h4>
                      <p className="text-sm text-slate-400">Establish recurring metrics and follow up on institutional promises.</p>
                    </div>
                    <div className="bg-[#020817] border border-white/10 p-6 rounded-2xl text-center shadow-xl group hover:-translate-y-2 transition-transform delay-100">
                      <div className="w-6 h-6 rounded-full bg-blue-400 mx-auto -mt-10 mb-6 border-4 border-[#020817] shadow-[0_0_15px_#60a5fa]" />
                      <h4 className="font-bold text-white mb-2">Share Results</h4>
                      <p className="text-sm text-slate-400">Publish your process and findings to create a repeatable blueprint.</p>
                    </div>
                    <div className="bg-[#020817] border border-white/10 p-6 rounded-2xl text-center shadow-xl group hover:-translate-y-2 transition-transform delay-200">
                      <div className="w-6 h-6 rounded-full bg-cyan-400 mx-auto -mt-10 mb-6 border-4 border-[#020817] shadow-[0_0_15px_#22d3ee]" />
                      <h4 className="font-bold text-white mb-2">Expand Involvement</h4>
                      <p className="text-sm text-slate-400">Incorporate oversight into permanent bodies like student senate.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* IMPLEMENTATION ROADMAP */}
          <section className="py-24 relative bg-slate-900/30">
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-16 text-center">Implementation Timeline</h2>
              
              <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {/* 30 Days */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 group hover:bg-white/10 transition-colors flex flex-col hover:-translate-y-2 transform duration-300">
                  <div className="mb-6 flex items-baseline gap-2 border-b border-white/10 pb-4">
                    <h3 className="text-6xl font-black text-white/20 group-hover:text-emerald-400 transition-colors">30</h3>
                    <div className="font-bold text-slate-400 uppercase tracking-widest">Days</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-400"/>Identify & Assess</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Select your target system, identify the vendor/decision-makers, and conduct your initial impact assessment across affected user groups. Compile the "System Brief."</p>
                  </div>
                </div>

                {/* 60 Days */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 group hover:bg-white/10 transition-colors flex flex-col hover:-translate-y-2 transform duration-300 md:translate-y-4">
                  <div className="mb-6 flex items-baseline gap-2 border-b border-white/10 pb-4">
                    <h3 className="text-6xl font-black text-white/20 group-hover:text-blue-400 transition-colors">60</h3>
                    <div className="font-bold text-slate-400 uppercase tracking-widest">Days</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-400"/>Engage & Propose</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Map the oversight gaps and initiate formal stakeholder contact. Present your findings alongside specific, implementable policy modifications.</p>
                  </div>
                </div>

                {/* 90 Days */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 group hover:bg-white/10 transition-colors flex flex-col hover:-translate-y-2 transform duration-300 md:translate-y-8">
                  <div className="mb-6 flex items-baseline gap-2 border-b border-white/10 pb-4">
                    <h3 className="text-6xl font-black text-white/20 group-hover:text-purple-400 transition-colors">90</h3>
                    <div className="font-bold text-slate-400 uppercase tracking-widest">Days</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-400"/>Pilot & Document</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Secure agreement on a pilot adjustment. Rigorously document the negotiation process and the outcomes to institutionalize the oversight moving forward.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FINAL CTA */}
          <section className="py-32 relative overflow-hidden bg-emerald-950/20 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent opacity-50 block" />
            <div className="max-w-4xl mx-auto px-6 relative z-10">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8">Start With One System</h2>
              <p className="text-xl text-emerald-100/70 mb-12 font-light">
                Systemic change begins by holding a single localized algorithmic tool accountable.
              </p>
              <Button 
                onClick={() => scrollToStep(1)}
                size="lg" 
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold rounded-full px-12 py-8 text-xl group transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] transform hover:-translate-y-1"
              >
                 Begin Your Analysis
                 <TargetIcon className="w-6 h-6 ml-3 group-hover:rotate-90 transition-transform duration-500" />
              </Button>
            </div>
          </section>

          {/* CSS Animations definition via global index.css or tailored style block if needed */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes slideRight {
              0% { transform: translateX(-100%); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: translateX(100%); opacity: 0; }
            }
          `}} />
        </Layout>
      </div>
    </div>
  );
}
