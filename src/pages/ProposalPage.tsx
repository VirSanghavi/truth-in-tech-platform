import React, { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  Download, ChevronRight, ChevronLeft, FileText, CheckCircle2, 
  AlertTriangle, Shield, Scale, Activity, ArrowRight, HelpCircle,
  Menu, Info, Users, Clock, TrendingUp, CheckSquare, HeartHandshake,
  Lock, BookOpen, ShoppingCart, UserCheck, Code
} from "lucide-react";

// Structure of proposal parts
const proposalParts = [
  { id: "why-strategy", title: "1. Why Houston Needs a Strategy", badge: "Section 1 — The Need for AI Governance" },
  { id: "core-proposal", title: "2. Core Proposal", badge: "Section 2 — Core Proposal" },
  { id: "recommended-actions", title: "3. Recommended Actions", badge: "Section 3 — Recommended Areas of Action" },
  { id: "benefits", title: "4. Benefits for Houston", badge: "Section 4 — Benefits for Houston" },
  { id: "conclusion", title: "5. Conclusion", badge: "Section 5 — Conclusion" }
];

export default function ProposalPage() {
  const [activePartIndex, setActivePartIndex] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [calculatorScores, setCalculatorScores] = useState<Record<string, number>>({});
  const [showResultCard, setShowResultCard] = useState(false);

  // Scroll to top of content window when active part changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePartIndex]);

  const handlePrint = () => {
    window.print();
  };

  const handleScoreChange = (dimension: string, score: number) => {
    const updated = { ...calculatorScores, [dimension]: score };
    setCalculatorScores(updated);
    if (Object.keys(updated).length > 0) {
      setShowResultCard(true);
    }
  };

  const calculateTotalScore = () => {
    return Object.values(calculatorScores).reduce((sum, val) => sum + val, 0);
  };

  const getScoreClassification = (score: number) => {
    if (score >= 30) {
      return {
        label: "GREEN (Approved for Deployment)",
        colorClass: "bg-emerald-500/10 border-emerald-500 text-emerald-400",
        desc: "The automated system meets the highest ethical, legal, and transparency benchmarks under the TRANSPARENT standard. Deployment is approved with standard logging and annual audits.",
        tips: [
          "Proceed with deployment under standard logging policies.",
          "Schedule the first annual algorithmic audit for 12 months post-deployment.",
          "Publish the Model Card and completed AIA directly to the Houston Algorithmic Registry."
        ]
      };
    } else if (score >= 20) {
      return {
        label: "YELLOW (Conditional / Active Mitigation Required)",
        colorClass: "bg-amber-500/10 border-amber-500 text-amber-400",
        desc: "The system exhibits moderate risks or compliance gaps under the standard. Deployment is restricted and requires manual override safeguards, active monitoring, and a 6-month review cycle.",
        tips: [
          "Configure mandatory human-in-the-loop validation for all outputs.",
          "Draft a targeted algorithmic mitigation plan addressing lower-scoring dimensions.",
          "Re-evaluate bias metrics (disparate impact ratio) using localized sandboxed datasets before final release.",
          "Schedule a follow-up review with the Chief AI Officer in 6 months."
        ]
      };
    } else {
      return {
        label: "RED (High Risk - Deployment Prohibited)",
        colorClass: "bg-red-500/10 border-red-500 text-red-400",
        desc: "The system presents significant ethical, legal, or fairness issues, violating core standards of civil liberties, public trust, or algorithmic accountability. Procurement and deployment are blocked.",
        tips: [
          "Halt procurement immediately.",
          "Do not deploy or integrate this system into any city departments.",
          "Consult with the vendor to determine if the model can be completely retrained with diverse, verified datasets.",
          "Evaluate alternative vendors or develop a low-risk manual process to replace the automated utility."
        ]
      };
    }
  };

  const totalScore = calculateTotalScore();
  const resultClass = getScoreClassification(totalScore);

  return (
    <Layout>
      <div className="bg-[#020817] min-h-screen font-sans text-slate-100 print:bg-white print:text-black">
        
        {/* Print Header */}
        <div className="hidden print:block bg-white text-black p-6 border-b-2 border-slate-800 mb-8">
          <h1 className="text-3xl font-black uppercase tracking-tight">TruthInTech Policy Institute</h1>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">
            City of Houston Artificial Intelligence Governance Initiative: A Policy Proposal for Responsible Innovation
          </p>
        </div>

        {/* Dynamic App Layout */}
        <div className="flex relative overflow-hidden pt-28 print:pt-0">
          
          {/* SIDEBAR NAVIGATION (Desktop) */}
          <aside className={cn(
            "w-[300px] border-r border-white/10 bg-[#070b13] p-6 h-[calc(100vh-112px)] overflow-y-auto shrink-0 sticky top-[112px] hidden lg:block",
            "scrollbar-thin scrollbar-thumb-white/10 print:hidden"
          )}>
            <div className="mb-8">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">TruthInTech</span>
              <h2 className="text-lg font-extrabold text-white tracking-tight border-none p-0 m-0">AI Governance Proposal</h2>
            </div>
            
            <nav className="space-y-1.5">
              {proposalParts.map((part, index) => (
                <button
                  key={part.id}
                  onClick={() => setActivePartIndex(index)}
                  className={cn(
                    "w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border border-transparent flex items-center gap-3",
                    activePartIndex === index 
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]" 
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <span className="font-mono text-xs opacity-60 min-w-[20px]">{index + 1}</span>
                  <span className="truncate">{part.title}</span>
                </button>
              ))}
            </nav>
            
            <div className="mt-8 pt-6 border-t border-white/5">
              <Button 
                onClick={handlePrint} 
                className="w-full rounded-lg bg-emerald-500 text-black hover:bg-emerald-400 font-semibold text-xs py-5 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Proposal PDF
              </Button>
            </div>
          </aside>

          {/* MOBILE SIDEBAR DRAWSER */}
          {sidebarOpen && (
            <div className="fixed inset-0 bg-black/60 z-50 lg:hidden print:hidden" onClick={() => setSidebarOpen(false)}>
              <div 
                className="w-[280px] bg-[#070b13] h-full p-6 overflow-y-auto flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-6 flex justify-between items-center">
                  <h3 className="text-md font-bold text-white uppercase tracking-wider">Navigation</h3>
                  <button className="text-slate-400 hover:text-white text-sm" onClick={() => setSidebarOpen(false)}>Close</button>
                </div>
                <nav className="space-y-1.5 flex-grow">
                  {proposalParts.map((part, index) => (
                    <button
                      key={part.id}
                      onClick={() => {
                        setActivePartIndex(index);
                        setSidebarOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-3",
                        activePartIndex === index 
                          ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <span className="font-mono text-xs opacity-60 min-w-[15px]">{index + 1}</span>
                      <span>{part.title}</span>
                    </button>
                  ))}
                </nav>
                <div className="mt-6 pt-4 border-t border-white/5">
                  <Button onClick={handlePrint} className="w-full bg-emerald-600 text-white hover:bg-emerald-500 text-xs py-4 flex justify-center items-center gap-2">
                    <Download className="w-4 h-4" /> Export PDF
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 overflow-y-auto px-6 py-8 md:py-12 max-w-4xl mx-auto min-h-[calc(100vh-112px)] print:w-full print:max-w-none print:px-0 print:py-0">
            
            {/* Mobile Navigation Trigger */}
            <div className="lg:hidden flex items-center justify-between mb-8 pb-4 border-b border-white/10 print:hidden">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="flex items-center gap-2 text-sm text-slate-300 hover:text-white bg-white/5 px-3 py-1.5 rounded-lg"
              >
                <Menu className="w-4 h-4 text-emerald-400" />
                <span>Parts Menu</span>
              </button>
              <span className="text-xs font-semibold text-emerald-400 font-mono">
                Section {activePartIndex + 1} of 5
              </span>
            </div>

            {/* Rendered content based on selected section */}
            <article className="prose prose-invert prose-emerald max-w-none print:prose-slate">
              
              {/* Part 1: Why Houston Needs a Strategy */}
              {activePartIndex === 0 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Section 1 — The Need for AI Governance</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">Why Houston Needs an AI Governance Strategy</h1>
                  <p className="text-md text-emerald-400 tracking-wider font-semibold uppercase mb-8">The Local Challenge of Algorithmic Systems</p>
                  
                  <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md mb-8 space-y-4">
                    <p className="text-slate-300 leading-relaxed text-md m-0">
                      As the fourth-largest city in the United States, the City of Houston stands at a critical technological crossroads. Artificial intelligence (AI) and automated decision systems (ADS) are no longer futuristic concepts; they are actively shaping the delivery of municipal services, public safety operations, infrastructure management, and administrative workflows. From predictive traffic routing and automated permit screening to candidate evaluation systems and public safety analytics, algorithmic systems are quietly reforming local government.
                    </p>
                  </div>

                  <h2 className="text-2xl font-bold text-white mt-8 mb-4">Opportunities for Public Service and Efficiency</h2>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    When deployed responsibly, AI offers extraordinary opportunities to improve the lives of Houstonians. It can optimize emergency dispatch routing, predict water main breaks before they occur, analyze complex flood risks, and accelerate the processing of building permits. By automating routine administrative tasks, the City can free up valuable staff time, reduce response times, and ensure that tax dollars are utilized more efficiently.
                  </p>

                  <h2 className="text-2xl font-bold text-white mt-8 mb-4">Risks to Civil Liberties and Public Trust</h2>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    However, the rapid adoption of AI without consistent policy guidelines introduces profound operational, legal, and ethical risks:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="p-5 rounded-xl bg-slate-900/50 border border-white/5">
                      <div className="flex items-center gap-3 mb-2">
                        <Users className="w-5 h-5 text-red-400" />
                        <h3 className="text-sm font-bold text-white m-0">Bias and Discrimination</h3>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed m-0">
                        Algorithmic systems trained on historical data codify past societal disparities. Automated resume screens have systematically downgraded applications from qualified minority candidates, and automated benefits eligibility screening can rely on proxy variables that exclude low-income families.
                      </p>
                    </div>

                    <div className="p-5 rounded-xl bg-slate-900/50 border border-white/5">
                      <div className="flex items-center gap-3 mb-2">
                        <Lock className="w-5 h-5 text-red-400" />
                        <h3 className="text-sm font-bold text-white m-0">Privacy and Security</h3>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed m-0">
                        Massive data processing raises serious concerns about how residents' personal information is collected, stored, and shared. Integrating external AI tools without vetting exposes municipal databases to leaks and cybersecurity vulnerabilities.
                      </p>
                    </div>

                    <div className="p-5 rounded-xl bg-slate-900/50 border border-white/5">
                      <div className="flex items-center gap-3 mb-2">
                        <Info className="w-5 h-5 text-red-400" />
                        <h3 className="text-sm font-bold text-white m-0">The "Black Box" Problem</h3>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed m-0">
                        AI systems frequently operate opacity. When a resident is denied housing assistance or public services by an automated system, they are often left without a clear explanation, undermining constitutional principles of due process.
                      </p>
                    </div>

                    <div className="p-5 rounded-xl bg-slate-900/50 border border-white/5">
                      <div className="flex items-center gap-3 mb-2">
                        <Scale className="w-5 h-5 text-red-400" />
                        <h3 className="text-sm font-bold text-white m-0">Vendor Lock-in and Fiscal Waste</h3>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed m-0">
                        Sourcing proprietary systems without strict standards leaves the City dependent on single vendors, reducing negotiating power, exposing public funds to escalating fees, and restricting data portability.
                      </p>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-white mt-8 mb-4">Why Houston Must Act Today</h2>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Municipalities are the front line of government, delivering the services that residents rely on every day. While federal and state governments are beginning to debate AI regulation, actual deployments are happening now at the local level. Waiting for federal or state frameworks leaves Houston vulnerable to immediate litigation, operational failures, and a breakdown of public trust. By implementing a proactive, citywide AI governance strategy, Houston can protect its residents, safeguard its finances, and ensure that its technological evolution is democratic, equitable, and secure.
                  </p>
                </section>
              )}

              {/* Part 2: Core Proposal */}
              {activePartIndex === 1 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Section 2 — Core Proposal</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">The Houston AI Governance Initiative</h1>
                  <p className="text-md text-emerald-400 tracking-wider font-semibold uppercase mb-8">Establishing a Foundation for Responsible Innovation</p>
                  
                  <div className="p-8 bg-emerald-500/5 rounded-xl border border-emerald-500/20 backdrop-blur-md mb-8">
                    <p className="text-lg text-emerald-300 font-medium leading-relaxed m-0">
                      Houston should establish a citywide AI governance initiative that evaluates how artificial intelligence is currently used, develops consistent standards for future adoption, promotes transparency, protects residents' rights, and encourages responsible innovation across municipal government.
                    </p>
                  </div>

                  <p className="text-slate-300 leading-relaxed mb-6">
                    This initiative is not designed to create burdensome bureaucracy or slow down technological progress. Instead, it serves as a unified policy framework to guide departments in making smart, safe, and fair technology purchases. By establishing clear rules of the road, the initiative aims to:
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-1">
                        <span className="text-sm font-bold text-emerald-400">1</span>
                      </div>
                      <div>
                        <h3 className="text-md font-bold text-white mb-1">Inventory Existing Systems</h3>
                        <p className="text-sm text-slate-400 leading-relaxed m-0">
                          Conduct a comprehensive audit of automated decision systems currently in use across all city departments to understand their impact and security postures.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-1">
                        <span className="text-sm font-bold text-emerald-400">2</span>
                      </div>
                      <div>
                        <h3 className="text-md font-bold text-white mb-1">Standardize Future Procurement</h3>
                        <p className="text-sm text-slate-400 leading-relaxed m-0">
                          Create clear guidelines for software purchases, ensuring that any system affecting public safety or civil rights is vetted for bias, privacy, and security before public funds are spent.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-1">
                        <span className="text-sm font-bold text-emerald-400">3</span>
                      </div>
                      <div>
                        <h3 className="text-md font-bold text-white mb-1">Ensure Human Accountability</h3>
                        <p className="text-sm text-slate-400 leading-relaxed m-0">
                          Mandate that all high-impact automated recommendations are subject to human review and that residents have clear pathways to appeal automated decisions.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-1">
                        <span className="text-sm font-bold text-emerald-400">4</span>
                      </div>
                      <div>
                        <h3 className="text-md font-bold text-white mb-1">Foster Civic Transparency</h3>
                        <p className="text-sm text-slate-400 leading-relaxed m-0">
                          Provide the public with an accessible registry of municipal AI systems, explaining in plain language what data is used and how decisions are made.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-300 leading-relaxed">
                    By focusing on the vision of collaborative, ethical innovation, this initiative will align Houston's technological growth with its core commitment to serving all residents fairly and transparently.
                  </p>
                </section>
              )}

              {/* Part 3: Recommended Actions */}
              {activePartIndex === 2 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Scale className="w-3.5 h-3.5" />
                    <span>Section 3 — Recommended Areas of Action</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">Recommended Areas of Action</h1>
                  <p className="text-slate-300 mb-8">Ten concrete, practical priorities designed to transition Houston into a national benchmark for ethical municipal technology.</p>

                  <div className="space-y-8 mb-12">
                    
                    {/* priority 1 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <Shield className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 1: Responsible AI Governance</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> Siloed technological procurement without central coordination creates operational risks and security vulnerabilities.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Establish a citywide AI governance policy and assign a senior technology official within HITS to coordinate compliance, advise departments, and verify technical standards.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> A unified, secure approach to technology across all city departments, reducing administrative confusion and mitigating legal liability.</p>
                      </div>
                    </div>

                    {/* priority 2 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <Info className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 2: Transparency</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> Residents have a right to know when and how automated systems are making decisions that affect their lives or eligibility.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Create a public-facing, searchable online registry listing all automated decision systems utilized by the City, describing their purpose, variables, and parameters in plain language.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> Increased public awareness, allowing residents and advocates to verify technology is used responsibly.</p>
                      </div>
                    </div>

                    {/* priority 3 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <UserCheck className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 3: Public Accountability</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> Fully automated denials of benefits or services bypass fundamental human rights of explanation and review.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Mandate that all high-impact automated recommendations undergo review by a city employee, and establish a formal appeal process to a human officer.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> Safeguarded resident rights, preventing algorithmic errors from locking residents out of services.</p>
                      </div>
                    </div>

                    {/* priority 4 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <Lock className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 4: Data Privacy</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> Personal information processed by municipal systems belongs to residents and must be secured against commercial exploitation.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Implement strict encryption standards for databases feeding automated models, limit data collection to the minimum required, and verify vendor adherence to local privacy policies.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> Secure resident data, preventing unauthorized surveillance and data breaches.</p>
                      </div>
                    </div>

                    {/* priority 5 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <BookOpen className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 5: AI Literacy and Workforce Education</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> City workers must understand the limitations of automated outputs, and residents must be equipped to engage with modern platforms.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Provide training for city staff on the limits and risks of automated systems. Additionally, partner with local community organizations for digital literacy workshops.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> A highly skilled municipal workforce and a digitally literate public that can confidently use city systems.</p>
                      </div>
                    </div>

                    {/* priority 6 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <ShoppingCart className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 6: Ethical Procurement</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> Software acquisitions introduce significant security and liability risks. Contracts must safeguard municipal interests.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Require vendors to submit standard disclosures (like Model Cards) and include terms for open data portability and vendor liability indemnification.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> Prevented vendor lock-in, reduced long-term licensing costs, and shielded public funds from vendor litigation.</p>
                      </div>
                    </div>

                    {/* priority 7 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <Users className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 7: Community Engagement</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> High-impact technologies should not be deployed in neighborhoods without consulting residents.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Host periodic public forums rotated through Houston’s Super Neighborhoods to gather resident feedback before high-impact systems are deployed.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> Collaborative public policy that addresses localized resident concerns directly.</p>
                      </div>
                    </div>

                    {/* priority 8 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <HeartHandshake className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 8: Youth Participation</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> Young residents are digital natives who will live with the long-term consequences of today’s technology policy.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Establish youth seats on technology advisory boards and involve students in digital equity evaluations.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> Increased youth civic engagement and the integration of tech-savvy viewpoints into governance.</p>
                      </div>
                    </div>

                    {/* priority 9 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <Code className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 9: Innovation Partnerships</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> Local governments benefit from external research and validation capabilities to audit complex tools.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Coordinate with local universities (University of Houston, Rice University, Texas Southern University) to perform pro-bono validations and evaluations.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> Scientific validation of municipal tools, saving money on external consultants while supporting research.</p>
                      </div>
                    </div>

                    {/* priority 10 */}
                    <div className="p-6 bg-slate-900/30 rounded-xl border border-white/5">
                      <div className="flex gap-3 items-center mb-3">
                        <Activity className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white m-0">Priority 10: Periodic Evaluation and Oversight</h3>
                      </div>
                      <div className="space-y-4 text-sm">
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Why it Matters:</strong> Algorithmic performance degrades over time ("model drift") as real-world data patterns shift. Ongoing monitoring is essential.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Practical Actions:</strong> Conduct annual compliance checks using a standardized evaluation framework. For Houston, we recommend the <strong>TRANSPARENT Standard</strong>, a seven-step score-based rubric.</p>
                        <p className="text-slate-300 m-0"><strong className="text-emerald-400">Expected Outcomes:</strong> A continuous feedback loop that identifies and fixes degrading system performance, keeping technologies safe, fair, and reliable.</p>
                        
                        <div className="mt-6 border-t border-white/10 pt-4">
                          <h4 className="text-md font-bold text-white mb-2">The TRANSPARENT Standard Evaluator</h4>
                          <p className="text-xs text-slate-400 mb-4">Use the interactive rubric below to evaluate the safety and governance readiness of a proposed municipal automated system:</p>
                          
                          {/* EMBEDDED CALCULATOR */}
                          <div className="p-5 bg-black/40 rounded-xl border border-white/5">
                            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                              {[
                                { dim: "truth", label: "T — Truth (Accuracy)", desc: "Is the model's accuracy verified independently on representative local datasets?" },
                                { dim: "rep", label: "R — Representation", desc: "Were youth and local neighborhood groups consulted in the design and review?" },
                                { dim: "access", label: "A — Access", desc: "Are the tool's benefits distributed equitably without introducing digital barriers?" },
                                { dim: "safe", label: "S — Safeguards", desc: "Are personal datasets encrypted, anonymized, and protected against leakage?" },
                                { dim: "acc", label: "A — Accountability", desc: "Is there a mandatory human-in-the-loop override validation path?" },
                                { dim: "eq", label: "E — Equity", desc: "Is the tool compliant with the 80% disparate impact ratio rule (no demographic bias)?" },
                                { dim: "trust", label: "T — Trust", desc: "Is the system registered publicly with a clear, accessible human appeal path?" }
                              ].map((d) => (
                                <div key={d.dim} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                                  <strong className="text-xs text-white block mb-1">{d.label}</strong>
                                  <span className="text-[11px] text-slate-400 block mb-2">{d.desc}</span>
                                  <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((val) => (
                                      <label key={val} className="flex-1 text-center cursor-pointer group">
                                        <input 
                                          type="radio" 
                                          name={d.dim} 
                                          value={val}
                                          checked={calculatorScores[d.dim] === val}
                                          onChange={() => handleScoreChange(d.dim, val)}
                                          className="sr-only" 
                                        />
                                        <div className={cn(
                                          "py-1.5 border rounded-lg text-xs font-mono transition-all",
                                          calculatorScores[d.dim] === val 
                                            ? "bg-emerald-500/20 border-emerald-500 text-emerald-300" 
                                            : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
                                        )}>
                                          {val}
                                        </div>
                                      </label>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </form>

                            {showResultCard && (
                              <div className="mt-6 p-4 bg-slate-950 rounded-lg border border-white/10 animate-fade-in">
                                <div className="flex justify-between items-center mb-2">
                                  <h4 className="text-xs font-bold text-white m-0">Assessment Status</h4>
                                  <span className="text-md font-mono font-extrabold text-emerald-400">{totalScore} / 35</span>
                                </div>
                                <div className={cn("text-[10px] font-bold px-2 py-1 rounded inline-block mb-3 border", resultClass.colorClass)}>
                                  {resultClass.label}
                                </div>
                                <p className="text-xs text-slate-400 mb-3 m-0">{resultClass.desc}</p>
                                <strong className="text-xs text-white block mb-1">Required Mitigations:</strong>
                                <ul className="list-disc pl-4 text-xs text-slate-400 space-y-0.5 m-0">
                                  {resultClass.tips.map((tip, idx) => <li key={idx}>{tip}</li>)}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>
                </section>
              )}

              {/* Part 4: Benefits for Houston */}
              {activePartIndex === 3 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Section 4 — Benefits for Houston</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">Practical Benefits for Houston</h1>
                  <p className="text-md text-emerald-400 tracking-wider font-semibold uppercase mb-8">What this Framework Creates for Our City</p>
                  
                  <div className="space-y-6 text-slate-300 leading-relaxed text-md">
                    <p>
                      Implementing a citywide AI governance strategy will yield practical, tangible benefits for the City of Houston, its administration, and its residents.
                    </p>
                    <p>
                      By introducing clear rules for technological adoption, the City will significantly increase public trust. When residents know that automated systems are cataloged in a public registry, checked for racial and gender bias, and subject to final review by a human officer, they can feel confident that the local government is using modern tools to serve them fairly rather than to monitor or exclude them. This transparency is particularly crucial for building bridges with marginalized communities and younger generations who are historically skeptical of governmental technology use.
                    </p>
                    <p>
                      Fiscally, this initiative is a tool for smart, efficient government. Centralized procurement standards prevent individual departments from purchasing redundant, non-compliant, or insecure software, saving substantial taxpayer money. Furthermore, by mandating open data standards and portability in vendor contracts, Houston avoids the trap of vendor lock-in. This enables the City to negotiate better contract terms and switch vendors without losing access to historic municipal records. Most importantly, proactive bias testing acts as a powerful shield against expensive civil rights litigation and operational failures, saving the City millions of dollars in potential settlement payouts and legal defense fees.
                    </p>
                    <p>
                      Rather than stifling progress, this framework encourages responsible innovation. Clear guidelines give department directors, developers, and local tech startups the certainty they need to build and deploy useful tools safely. It encourages strong interdepartmental coordination, enabling HITS, Public Works, Emergency Management, and other departments to share data securely and collaborate on transit routing, flood prediction, and infrastructure repairs. It also strengthens cybersecurity awareness across the administration, ensuring that public data remains protected against rising external threats.
                    </p>
                    <p>
                      Ultimately, this initiative prepares Houston's workforce for an AI-driven economy and positions the city as a prominent national leader. By establishing a modern, democratic, and practical model for municipal AI governance, Houston can show other major American cities how to successfully balance technological advancement with public transparency, equity, and the protection of civil liberties.
                    </p>
                  </div>
                </section>
              )}

              {/* Part 5: Conclusion */}
              {activePartIndex === 4 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span>Section 5 — Conclusion</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">Conclusion</h1>
                  <p className="text-md text-emerald-400 tracking-wider font-semibold uppercase mb-8">Empowering Innovation, Securing Equity</p>
                  
                  <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5 mb-8 text-slate-300 leading-relaxed text-md space-y-4">
                    <p className="m-0">
                      Technology is a tool, not a destiny. The growth of artificial intelligence and automated decision systems in municipal government is inevitable, but how those tools are governed is entirely within our control. AI governance should not be viewed as a bureaucratic barrier designed to restrict innovation, but as the essential foundation that makes innovation durable, successful, and public-spirited.
                    </p>
                    <p className="m-0">
                      Adopting a practical, transparent, and collaborative policy framework today protects the residents of Houston while enabling the City administration to build modern, efficient, and reliable public services. By establishing this initiative, the City of Houston has a historic opportunity to demonstrate national leadership, showing how a diverse and dynamic home-rule city can harness the power of artificial intelligence in a way that respects resident rights, safeguards public resources, and strengthens democratic accountability.
                    </p>
                  </div>
                </section>
              )}

            </article>

            {/* Pagination Controls */}
            <footer className="mt-16 pt-8 border-t border-white/10 flex justify-between gap-4 print:hidden">
              <Button
                disabled={activePartIndex === 0}
                onClick={() => setActivePartIndex(activePartIndex - 1)}
                variant="outline"
                className="flex-1 justify-start gap-2 border-white/10 text-slate-300 hover:text-white rounded-lg py-6"
              >
                <ChevronLeft className="w-4 h-4 text-emerald-400" />
                <div className="text-left">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Prev Part</span>
                  <span className="text-sm font-bold truncate max-w-[150px] md:max-w-none block">
                    {activePartIndex > 0 ? proposalParts[activePartIndex - 1].title : ""}
                  </span>
                </div>
              </Button>

              <Button
                disabled={activePartIndex === proposalParts.length - 1}
                onClick={() => setActivePartIndex(activePartIndex + 1)}
                variant="outline"
                className="flex-1 justify-end gap-2 border-white/10 text-slate-300 hover:text-white rounded-lg py-6"
              >
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Next Part</span>
                  <span className="text-sm font-bold truncate max-w-[150px] md:max-w-none block">
                    {activePartIndex < proposalParts.length - 1 ? proposalParts[activePartIndex + 1].title : ""}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-emerald-400" />
              </Button>
            </footer>

          </main>

        </div>
      </div>
    </Layout>
  );
}
