import React, { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import { 
  Download, ChevronRight, ChevronLeft, FileText, CheckCircle2, 
  AlertTriangle, Shield, Scale, Activity, ArrowRight, HelpCircle,
  Menu, Info, Users, Clock, TrendingUp, CheckSquare
} from "lucide-react";

// Structure of proposal parts
const proposalParts = [
  { id: "exec-summary", title: "Executive Summary", badge: "Part I — Executive Summary" },
  { id: "the-problem", title: "The Problem", badge: "Part II — The Problem" },
  { id: "policy-analysis", title: "Policy Analysis", badge: "Part III — Policy Analysis" },
  { id: "municipal-landscape", title: "Houston AI Landscape", badge: "Part IV — Municipal AI Landscape" },
  { id: "draft-ordinance", title: "Draft Ordinance", badge: "Part V — Draft Ordinance" },
  { id: "section-commentary", title: "Ordinance Commentary", badge: "Part VI — Section Commentary" },
  { id: "fiscal-impact", title: "Fiscal Impact", badge: "Part VII — Fiscal Impact Statement" },
  { id: "legal-memo", title: "Legal Memorandum", badge: "Part VIII — Legal Memorandum" },
  { id: "procurement-standards", title: "Procurement Standards", badge: "Part IX — Procurement Standards" },
  { id: "governance-framework", title: "TRANSPARENT Standard", badge: "Part X — Houston AI Framework" },
  { id: "stakeholder-engagement", title: "Stakeholder Engagement", badge: "Part XI — Stakeholder Engagement" },
  { id: "implementation-roadmap", title: "Implementation Roadmap", badge: "Part XII — Implementation Roadmap" },
  { id: "performance-metrics", title: "Performance Metrics", badge: "Part XIII — Performance Metrics" },
  { id: "appendices", title: "Appendices", badge: "Part XIV — Appendices" }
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
    if (score >= 45) {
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
    } else if (score >= 30) {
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
  const dimensionsCount = Object.keys(calculatorScores).length;

  return (
    <Layout>
      <div className="bg-[#020817] min-h-screen font-sans text-slate-100 print:bg-white print:text-black">
        
        {/* Print Header */}
        <div className="hidden print:block bg-white text-black p-6 border-b-2 border-slate-800 mb-8">
          <h1 className="text-3xl font-black uppercase tracking-tight">TruthInTech Policy Institute</h1>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">
            A Framework for Algorithmic Accountability: The Houston Municipal AI Governance Proposal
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
                Part {activePartIndex + 1} of 14
              </span>
            </div>

            {/* Rendered content based on selected section */}
            <article className="prose prose-invert prose-emerald max-w-none print:prose-slate">
              
              {/* Part 1: Executive Summary */}
              {activePartIndex === 0 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Part I — Executive Summary</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">A Framework for Algorithmic Accountability</h1>
                  <p className="text-md text-emerald-400 tracking-wider font-semibold uppercase mb-8">The Houston Municipal AI Governance Proposal</p>
                  
                  <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md mb-8 space-y-4">
                    <p className="text-slate-300 leading-relaxed text-md">
                      As the fourth-largest city in the United States, the City of Houston stands at a critical technological crossroads. Artificial intelligence (AI) and automated decision systems (ADS) are actively shaping the delivery of municipal services, public safety operations, infrastructure management, and administrative workflows. From predictive traffic routing and automated permit screening to automated resume filtering and police surveillance technologies, algorithmic systems are quietly reforming local government.
                    </p>
                    <p className="text-slate-300 leading-relaxed text-md">
                      While these technologies promise unprecedented efficiency gains, they also introduce profound risks. Unchecked algorithmic systems can perpetuate historical discrimination, compromise personal privacy, violate constitutional due process, create fiscal vulnerabilities through vendor lock-in, and erode public trust in municipal institutions. In the absence of a unified local regulatory framework, the City of Houston risks ad-hoc, siloed technological adoption that leaves the municipality vulnerable to litigation, operational failures, and public backlash.
                    </p>
                    <p className="text-slate-300 leading-relaxed text-md">
                      This proposal—developed by <strong>TruthInTech</strong>—presents a comprehensive, evidence-based, and legally defensible municipal AI governance framework tailored specifically to the unique legal, administrative, and economic landscape of Houston.
                    </p>
                  </div>

                  <p className="text-slate-300 mb-6">The centerpiece of this package is the <strong>Houston Algorithmic Transparency and Procurement Ordinance (HATPO)</strong>. Drafted in accordance with professional legislative standards, this ordinance establishes:</p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start gap-3 text-slate-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Administrative Oversight:</strong> Establishes the position of <strong>Chief AI Officer (CAIO)</strong> within Houston Information Technology Services (HITS) to centralize compliance, risk management, and technical standards.</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Algorithmic Transparency Registry:</strong> Mandates a public-facing inventory of all municipal automated systems, providing Houstonians with visibility into the tools affecting their daily lives.</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Algorithmic Impact Assessments (AIAs):</strong> Requires departments to conduct structured assessments of a system's fairness, privacy, security, and equity risks before acquisition or deployment.</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Procurement Standards:</strong> Integrates strict bias testing, security auditing, human-in-the-loop safeguards, and incident reporting directly into the city's contracting processes.</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Democratic Accountability:</strong> Establishes the <strong>Community Advisory Board on Algorithmic Systems (CABAS)</strong> to ensure that residents, youth, accessibility advocates, and technical experts have a formal voice in technology governance.</span>
                    </li>
                  </ul>

                  <p className="text-slate-300 mb-6">
                    Under Texas law, the City of Houston possesses the necessary Home-Rule authority to govern its internal operations, procurement, and contracting procedures. By framing this proposal strictly around <em>municipal management and procurement</em> rather than the regulation of private commerce, the ordinance remains entirely compliant with the Texas Constitution and insulated from preemption under recent state legislation (including House Bill 2127).
                  </p>
                  <p className="text-slate-300">
                    Fiscally, the implementation of this framework is realistic and self-sustaining. While the initial staffing and operational costs are estimated at <strong>$485,000 annually</strong>, the framework mitigates millions of dollars in potential liabilities from civil rights litigation, avoids costly vendor lock-in through standardized data portability, and optimizes municipal operations. Funding is identified through municipal general funds, federal technology modernization grants, and targeted cost-recovery mechanisms.
                  </p>
                </section>
              )}

              {/* Part 2: The Problem */}
              {activePartIndex === 1 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Part II — The Problem</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Algorithmic Harms in Municipal Administration</h1>
                  
                  <div className="space-y-6">
                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-lg font-bold text-white mb-3">1. Unregulated Procurement and Vendor Lock-in</h3>
                      <p className="text-slate-400 text-sm leading-relaxed m-0">
                        Municipalities frequently acquire AI systems as commercial off-the-shelf (COTS) software or software-as-a-service (SaaS) platforms. These contracts often contain proprietary clauses that prevent the city from inspecting the underlying algorithms, auditing the training data, or understanding how decisions are reached. This creates a state of <strong>vendor lock-in</strong>, where the city becomes dependent on a single contractor for proprietary updates, cannot easily migrate historical public data, and faces escalating renewal fees. Fiscally, this reduces the city's negotiating power and exposes public funds to predatory pricing.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-lg font-bold text-white mb-3">2. Bias, Discrimination, and the Erosion of Civil Liberties</h3>
                      <p className="text-slate-400 text-sm leading-relaxed m-0">
                        Algorithmic systems are trained on historical data. If the historical data reflects past systemic disparities, the algorithm will codify and automate those disparities. In municipal human resources, automated resume screening and candidate evaluation tools have been shown to systematically downgrade applications from women, older workers, and minority candidates. In public housing and social service eligibility assessments, automated underwriting tools can rely on proxy variables (such as ZIP codes or credit histories) that disproportionately exclude low-income families and communities of color from critical support systems, violating equal protection principles.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-lg font-bold text-white mb-3">3. Public Surveillance, Facial Recognition, and Predictive Analytics</h3>
                      <p className="text-slate-400 text-sm leading-relaxed m-0">
                        The deployment of algorithmic surveillance tools by law enforcement represents one of the most acute risks to civil liberties. Biometric facial recognition software exhibits documented higher error rates for individuals with darker skin tones, women, and youth, leading to a heightened risk of wrongful arrests. Predictive policing algorithms, which analyze historical arrest data to direct patrol resources, generate feedback loops: by sending more officers to historically over-policed neighborhoods, they inevitably generate more arrests in those areas, falsely validating the algorithm's initial bias and violating Fourth Amendment protections against unreasonable searches.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-lg font-bold text-white mb-3">4. Generative AI, Misinformation, and Government Efficiency</h3>
                      <p className="text-slate-400 text-sm leading-relaxed m-0">
                        The rapid rise of generative AI tools (such as large language models) presents unique operational challenges. City staff utilizing public generative AI interfaces to draft policy documents, translate public notices, or summarize public comments risk exposing sensitive or proprietary city data to commercial models, violating the Texas Public Information Act (TPIA) and state privacy regulations. Furthermore, generative AI is prone to "hallucinations"—fabricating facts, citations, or legal precedents—which can lead to administrative errors, legal vulnerabilities, and the dissemination of inaccurate information to the public.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-lg font-bold text-white mb-3">5. Transparency and the Trust Deficit</h3>
                      <p className="text-slate-400 text-sm leading-relaxed m-0">
                        When a human administrative official makes a decision (e.g., denying a permit, rejecting a job application, or identifying a safety hazard), the affected individual is legally entitled to a clear explanation and an appeal path. Algorithmic decisions, by contrast, are frequently presented as a "black box," offering no explanation of the inputs, weights, or decision pathways. This lack of transparency undermines the constitutional guarantee of due process and fosters deep public distrust, particularly among youth and marginalized communities who historically bear the brunt of administrative inequities.
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 3: Policy Analysis */}
              {activePartIndex === 2 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Part III — Policy Analysis</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Comparative Landscape & Literature Review</h1>

                  <h3 className="text-lg font-bold text-white mb-4">1. Comparative Municipal Landscapes</h3>
                  <div className="overflow-x-auto border border-white/10 rounded-xl bg-slate-900/20 mb-8">
                    <table className="w-full text-left border-collapse text-sm text-slate-300">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/5">
                          <th className="p-4 font-bold text-white">Jurisdiction</th>
                          <th className="p-4 font-bold text-white">Key Tool</th>
                          <th className="p-4 font-bold text-white">Core Strengths</th>
                          <th className="p-4 font-bold text-white">Lessons for Houston</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-white/5">
                          <td className="p-4 font-bold text-white">New York City</td>
                          <td className="p-4">GUARD Act & LL 144</td>
                          <td className="p-4">Mandated public directories & hiring bias audits.</td>
                          <td className="p-4">Establish centralized CAIO oversight to close enforcement gaps.</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="p-4 font-bold text-white">San Jose, CA</td>
                          <td className="p-4">Policy 1.7.12</td>
                          <td className="p-4">Prohibits biometrics; leads GovAI Coalition.</td>
                          <td className="p-4">Codify registry rules in local ordinance for legal durability.</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="p-4 font-bold text-white">Seattle, WA</td>
                          <td className="p-4">Surveillance Ordinance</td>
                          <td className="p-4">Surveillance Impact Reports & Council approvals.</td>
                          <td className="p-4">Utilize risk-tiering to avoid procurement bottlenecks.</td>
                        </tr>
                        <tr>
                          <td className="p-4 font-bold text-white">Amsterdam</td>
                          <td className="p-4">Algorithm Register</td>
                          <td className="p-4">Clear registry on logic & human oversight.</td>
                          <td className="p-4">Registration must be a prerequisite for funding.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-3">2. Policy Tradeoffs and Competing Viewpoints</h3>
                  <div className="space-y-4">
                    <div className="p-5 bg-slate-900/40 rounded-lg border border-white/5">
                      <strong className="text-emerald-400 block mb-1">Innovation vs. Regulation</strong>
                      <p className="text-slate-400 text-sm m-0">
                        Critics argue that strict governance slows down technology adoption and stifles municipal innovation. <em>Tradeoff Resolution:</em> The proposal utilizes a tiered risk matrix. Low-risk applications (e.g., spam filters, grammar checkers) are exempt from pre-procurement reviews, ensuring that routine administrative upgrades proceed without delay, while high-risk systems are subject to thorough vetting.
                      </p>
                    </div>
                    <div className="p-5 bg-slate-900/40 rounded-lg border border-white/5">
                      <strong className="text-emerald-400 block mb-1">Centralization vs. Autonomy</strong>
                      <p className="text-slate-400 text-sm m-0">
                        Centralizing authority under a Chief AI Officer (CAIO) ensures compliance but may create bureaucratic bottlenecks for individual departments. <em>Tradeoff Resolution:</em> The CAIO sets standards, templates, and performs audits, while individual departments maintain the authority to select vendors and execute programs, provided they complete the mandatory impact assessments.
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 4: Municipal Landscape */}
              {activePartIndex === 3 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Users className="w-3.5 h-3.5" />
                    <span>Part IV — Municipal AI Landscape</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Houston Departmental Risk Analysis</h1>

                  <div className="space-y-6">
                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">Houston Police Department (HPD)</h3>
                      <p className="text-sm text-slate-400 mb-2"><strong>AI Applications:</strong> Facial recognition; predictive hot-spot policing; gunshot detection algorithmic systems.</p>
                      <p className="text-sm text-slate-400 mb-2"><strong>Associated Risks:</strong> High false positive rates for minority residents; over-policing feedback loops.</p>
                      <p className="text-sm text-emerald-400 font-medium m-0"><strong>Safeguards:</strong> Real-time biometrics ban; mandatory human verification prior to arrest warrants.</p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">Houston Fire Department (HFD)</h3>
                      <p className="text-sm text-slate-400 mb-2"><strong>AI Applications:</strong> Dispatch route optimization; incident volume prediction.</p>
                      <p className="text-sm text-slate-400 mb-2"><strong>Associated Risks:</strong> Slower response routing due to historical reporting disparities in low-income zones.</p>
                      <p className="text-sm text-emerald-400 font-medium m-0"><strong>Safeguards:</strong> Integration of socioeconomic equity indices into dispatcher parameters.</p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">Office of Emergency Management (OEM)</h3>
                      <p className="text-sm text-slate-400 mb-2"><strong>AI Applications:</strong> Bayou flood rising models; hurricane evacuation routing.</p>
                      <p className="text-sm text-slate-400 mb-2"><strong>Associated Risks:</strong> Model failure during unprecedented anomalies; routing traffic into flooded sectors.</p>
                      <p className="text-sm text-emerald-400 font-medium m-0"><strong>Safeguards:</strong> Hydrologist overrides; redundancy testing against historical flood records.</p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">Housing and Community Development (HCDD)</h3>
                      <p className="text-sm text-slate-400 mb-2"><strong>AI Applications:</strong> Housing benefits allocation screening; tenant matching.</p>
                      <p className="text-sm text-slate-400 mb-2"><strong>Associated Risks:</strong> Exclusion of low-income applicants based on predatory data dependencies.</p>
                      <p className="text-sm text-emerald-400 font-medium m-0"><strong>Safeguards:</strong> Banning fully automated benefits denials; mandatory caseworker reviews.</p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">Human Resources Department (HR)</h3>
                      <p className="text-sm text-slate-400 mb-2"><strong>AI Applications:</strong> Automated applicant screening; sentiment video analytics.</p>
                      <p className="text-sm text-slate-400 mb-2"><strong>Associated Risks:</strong> Illegal profiling based on age, gender, or physical disability.</p>
                      <p className="text-sm text-emerald-400 font-medium m-0"><strong>Safeguards:</strong> Banning video sentiment tracking; validation against EEOC standards.</p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 5: Draft Ordinance */}
              {activePartIndex === 4 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Scale className="w-3.5 h-3.5" />
                    <span>Part V — Draft Ordinance</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-6">Houston Algorithmic Transparency and Procurement Ordinance (HATPO)</h1>
                  <p className="text-xs font-semibold font-mono text-slate-500 mb-8 uppercase tracking-widest">Ordinance No. 2026-XXXX</p>

                  <div className="p-5 border border-white/10 bg-slate-900/20 rounded-xl mb-8 text-sm text-slate-300 leading-relaxed border-l-4 border-l-emerald-500">
                    <strong className="text-emerald-400 block mb-1">Legislative Action Draft:</strong>
                    AN ORDINANCE ESTABLISHING AN ALGORITHMIC GOVERNANCE FRAMEWORK FOR THE CITY OF HOUSTON; CREATING THE OFFICE OF THE CHIEF ARTIFICIAL INTELLIGENCE OFFICER; MANDATING THE ESTABLISHMENT OF AN ALGORITHMIC SYSTEMS REGISTRY; REQUIRING ALGORITHMIC IMPACT ASSESSMENTS FOR RIGHTS-IMPACTING AND SAFETY-IMPACTING SYSTEMS; ESTABLISHING MUNICIPAL PROCUREMENT STANDARDS FOR AUTOMATED SYSTEMS; CREATING A COMMUNITY ADVISORY BOARD ON ALGORITHMIC SYSTEMS; DEFINING ENFORCEMENT AND PENALTIES.
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h4 className="text-sm font-bold font-mono text-emerald-400 uppercase tracking-wider mb-2">Section 1. Title</h4>
                      <p className="text-sm text-slate-300 m-0">This Ordinance shall be known and may be cited as the <strong>"Houston Algorithmic Transparency and Procurement Ordinance" (HATPO)</strong>.</p>
                    </div>

                    <div class="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h4 className="text-sm font-bold font-mono text-emerald-400 uppercase tracking-wider mb-2">Section 2. Purpose and Policy</h4>
                      <p className="text-sm text-slate-300 m-0">The City of Houston finds that the deployment of automated decision systems (ADS) and artificial intelligence (AI) has a direct impact on the civil rights, liberties, privacy, safety, and financial resources of the residents of Houston. It is the policy of the City to ensure that all automated systems utilized by municipal departments are transparent, fair, secure, legally defensible, and subject to democratic oversight.</p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h4 className="text-sm font-bold font-mono text-emerald-400 uppercase tracking-wider mb-2">Section 3. Definitions</h4>
                      <ul className="space-y-2 text-xs text-slate-400 m-0">
                        <li><strong>"Automated Decision System" (ADS)</strong> means any software, algorithm, or system that uses data inputs to automate workflows, generate recommendations, or make decisions that influence the rights, safety, liberties, opportunities, or allocation of services to individuals.</li>
                        <li><strong>"Rights-Impacting System"</strong> means an ADS that makes, informs, or facilitates decisions regarding an individual's access to public benefits, civil rights, employment, housing, education, liberty, or freedom from surveillance.</li>
                        <li><strong>"Safety-Impacting System"</strong> means an ADS that controls or physically influences infrastructure, public transit, emergency response, or law enforcement deployment.</li>
                      </ul>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h4 className="text-sm font-bold font-mono text-emerald-400 uppercase tracking-wider mb-2">Section 6. Chief AI Officer and Office of Algorithmic Systems</h4>
                      <p className="text-sm text-slate-300 m-0">1. There is hereby established the Office of Algorithmic Systems within Houston Information Technology Services (HITS). The Office shall be directed by the <strong>Chief AI Officer (CAIO)</strong>, who shall be appointed by the Mayor and confirmed by the City Council.</p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h4 className="text-sm font-bold font-mono text-emerald-400 uppercase tracking-wider mb-2">Section 10. Human-in-the-Loop and Appeal Mechanisms</h4>
                      <p className="text-sm text-slate-300 m-0">1. No Rights-Impacting System shall make a final, binding administrative decision regarding an individual's rights, benefits, or liberties without mandatory human review and authorization.</p>
                      <p className="text-sm text-slate-300 mt-2 m-0">2. Any resident who is the subject of an adverse municipal decision informed by an ADS has a right to: a plain-language explanation of the factors and data points used to generate the recommendation; and a formal appeal process conducted by a municipal human officer with the authority to override the system.</p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 6: Commentary */}
              {activePartIndex === 5 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Info className="w-3.5 h-3.5" />
                    <span>Part VI — Section Commentary</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Legislative Commentary</h1>

                  <div className="space-y-4">
                    <div className="p-5 bg-slate-900/40 rounded-lg border border-white/5">
                      <strong className="text-emerald-400 block mb-1">Section 1 & 2: Short Title and Purpose</strong>
                      <p className="text-slate-400 text-sm m-0">Sets the official legislative framework (HATPO) to facilitate legal indexing. Set forth the legislative intent. By identifying civil rights, public trust, and fiscal management as core motivations, it provides the judiciary with clear policy guidance in any future interpretive litigation.</p>
                    </div>
                    <div className="p-5 bg-slate-900/40 rounded-lg border border-white/5">
                      <strong className="text-emerald-400 block mb-1">Section 3: Definitions</strong>
                      <p className="text-slate-400 text-sm m-0">Defines "Automated Decision System" broadly to prevent vendors from dodging compliance through semantic reclassification. It separates systems into "Rights-Impacting" and "Safety-Impacting" to implement the risk-tiered governance model.</p>
                    </div>
                    <div className="p-5 bg-slate-900/40 rounded-lg border border-white/5">
                      <strong className="text-emerald-400 block mb-1">Section 9: Procurement Standards</strong>
                      <p className="text-slate-400 text-sm m-0">Operationalizes technical requirements into contract terms. It establishes vendor compliance as a legal obligation, shielding the city from liability.</p>
                    </div>
                    <div className="p-5 bg-slate-900/40 rounded-lg border border-white/5">
                      <strong className="text-emerald-400 block mb-1">Section 10: Human-in-the-Loop</strong>
                      <p className="text-slate-400 text-sm m-0">Establishes the constitutional baseline. Fully automated administrative actions are banned, preserving due process.</p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 7: Fiscal Impact */}
              {activePartIndex === 6 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Part VII — Fiscal Impact Statement</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Fiscal Impact Analysis</h1>

                  <h3 className="text-lg font-bold text-white mb-4">Projected Annual Operating Budget</h3>
                  <div className="overflow-x-auto border border-white/10 rounded-xl bg-slate-900/20 mb-8">
                    <table className="w-full text-left border-collapse text-sm text-slate-300">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/5">
                          <th className="p-4 font-bold text-white">Expense Category</th>
                          <th className="p-4 font-bold text-white">Description</th>
                          <th className="p-4 font-bold text-white">Annual Cost</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-white/5">
                          <td className="p-4 font-bold text-white">Chief AI Officer (FTE)</td>
                          <td className="p-4">Registry management, inter-departmental enforcement.</td>
                          <td className="p-4 font-mono">$165,000</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="p-4 font-bold text-white">Senior Policy Analyst (FTE)</td>
                          <td className="p-4">Assessing impact metrics, coordinating CABAS.</td>
                          <td className="p-4 font-mono">$110,000</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="p-4 font-bold text-white">Algorithmic Systems Auditor (FTE)</td>
                          <td className="p-4">Running code tests for drift and demographic disparities.</td>
                          <td className="p-4 font-mono">$120,000</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="p-4 font-bold text-white">Platform Hosting</td>
                          <td className="p-4">Searchable algorithmic systems registry database.</td>
                          <td className="p-4 font-mono">$40,000</td>
                        </tr>
                        <tr className="font-bold border-t border-white/10 bg-white/5 text-white">
                          <td className="p-4" colSpan={2}>Total Annual Operations</td>
                          <td className="p-4 font-mono">$485,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-3">Cost-Savings and Benefits</h3>
                  <p className="text-slate-300">
                    <strong>Litigation Avoidance:</strong> Proactively screening algorithms mitigates millions in potential civil rights and Equal Protection lawsuits.  
                    <br /><strong>Vendor Lock-in Avoidance:</strong> Mandated open data compliance keeps long-term software licensing rates competitive, saving 15-20% on renewals.
                  </p>
                </section>
              )}

              {/* Part 8: Legal Memorandum */}
              {activePartIndex === 7 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Part VIII — Legal Memorandum</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Legal Defense Analysis</h1>
                  <p className="text-sm text-slate-400 mb-6">Memorandum directed to Houston City Attorney Arturo Michel</p>

                  <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5 mb-6">
                    <h3 className="text-white font-bold text-lg mb-3">Texas preemption compliance (HB 2127)</h3>
                    <p className="text-slate-400 text-sm leading-relaxed m-0">
                      Under Texas Home-Rule authority, Houston enjoys broad powers to self-govern. However, the enactment of House Bill 2127 preempts local ordinances that regulate private commerce, occupations, and labor unless explicitly authorized by state code.
                      <br /><br />
                      <strong>HATPO’s Defensibility:</strong> The ordinance is strictly formulated as an <em>internal municipal operations and procurement framework</em>. By acting as a **market participant** (managing its own technology infrastructure and vendor contracts) rather than a **regulatory sovereign** (regulating private citizens or businesses), the City of Houston remains fully compliant and insulated from HB 2127 preemption challenges.
                    </p>
                  </div>

                  <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                    <h3 className="text-white font-bold text-lg mb-3">Due Process & Equal Protection</h3>
                    <p className="text-slate-400 text-sm leading-relaxed m-0">
                      Fully automated systems that deny benefits or housing prioritization without human review violate constitutional due process. HATPO protects due process by mandating human-in-the-loop overrides (Section 10) and standardizing plain-language explanations of algorithmic scores. Proactive bias audits protect equal protection by resolving demographic disparities in training models.
                    </p>
                  </div>
                </section>
              )}

              {/* Part 9: Procurement Standards */}
              {activePartIndex === 8 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span>Part IX — Procurement Standards</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Municipal AI Procurement Rules</h1>

                  <div className="space-y-6">
                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">1. Bias Testing Metrics</h3>
                      <p className="text-sm text-slate-400 leading-relaxed m-0">
                        Vendors must demonstrate compliance with the <strong>Four-Fifths Rule</strong>: the selection rate for protected groups must not fall below 80% (0.80) of the selection rate for the majority group. Biometric tools must demonstrate error parity within a 5% margin.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">2. Standard Contract Clauses</h3>
                      <p className="text-sm text-slate-400 leading-relaxed mb-4">
                        Standard city software acquisition templates shall incorporate:
                      </p>
                      <ul className="space-y-2 text-xs text-slate-300 m-0">
                        <li><strong>Indemnification:</strong> Vendor indemnifies the City for civil rights liabilities originating from algorithmic bias.</li>
                        <li><strong>Data Portability:</strong> Vendor must export all city logs and data in standard unencrypted CSV/JSON formats upon termination.</li>
                        <li><strong>Audit Rights:</strong> Sponsoring departments maintain a perpetual right to run bias verification tests.</li>
                      </ul>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 10: Governance Framework */}
              {activePartIndex === 9 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Part X — Houston AI Governance Framework</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-4">The TRANSPARENT Standard</h1>
                  <p className="text-slate-300 mb-8">TruthInTech's signature 11-step framework translated into a practical, score-based system evaluation tool for city officials:</p>

                  <h3 className="text-lg font-bold text-white mb-4">Interactive System Evaluator</h3>
                  
                  {/* CALCULATOR INTERFACE */}
                  <div className="p-6 bg-slate-900/50 rounded-xl border border-white/5 mb-8">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                      {[
                        { dim: "truth", label: "T — Truth", desc: "Is the model's accuracy verified independently on representative data?" },
                        { dim: "rep", label: "R — Representation", desc: "Were youth and local neighborhood groups consulted in the design?" },
                        { dim: "access", label: "A — Access", desc: "Are the tool's benefits distributed equitably without digital barriers?" },
                        { dim: "safe", label: "S — Safeguards", desc: "Are personal datasets encrypted and protected against leakage?" },
                        { dim: "acc", label: "A — Accountability", desc: "Is there a human-in-the-loop override validation path?" },
                        { dim: "eq", label: "E — Equity", desc: "Is the tool compliant with the 80% disparate impact ratio rule?" },
                        { dim: "trust", label: "T — Trust", desc: "Is the system registered publicly with a clean appeal path?" }
                      ].map((d) => (
                        <div key={d.dim} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                          <strong className="text-sm text-white block mb-1">{d.label}</strong>
                          <span className="text-xs text-slate-400 block mb-3">{d.desc}</span>
                          <div className="flex gap-4">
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
                                  "py-2 border rounded-lg text-xs font-mono transition-all",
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

                    {/* Result Card rendering */}
                    {showResultCard && (
                      <div className="mt-8 p-6 bg-slate-950 rounded-xl border border-white/10 animate-slide-up">
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="text-md font-bold text-white m-0">Evaluator Status</h4>
                          <span className="text-xl font-mono font-extrabold text-emerald-400">{totalScore} / 35</span>
                        </div>
                        <div className={cn("text-xs font-bold px-3 py-2 rounded-lg inline-block mb-4", resultClass.colorClass)}>
                          {resultClass.label}
                        </div>
                        <p className="text-xs text-slate-400 mb-4">{resultClass.desc}</p>
                        <strong className="text-xs text-white block mb-2">Required Mitigations:</strong>
                        <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                          {resultClass.tips.map((tip, idx) => <li key={idx}>{tip}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Part 11: Stakeholder Engagement */}
              {activePartIndex === 10 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Users className="w-3.5 h-3.5" />
                    <span>Part XI — Stakeholder Engagement</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Community Consultation Procedures</h1>

                  <div className="space-y-6">
                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">Super Neighborhood Forums</h3>
                      <p className="text-sm text-slate-400 m-0">
                        Quarterly public forums rotated across Houston's 88 Super Neighborhood sectors. For high-risk localized tools (such as flooding algorithms), operating departments must hold public presentations to gather feedback before drafting impact assessments.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">Academic Partnerships (Rice, UH, TSU)</h3>
                      <p className="text-sm text-slate-400 m-0">
                        Establishment of the Municipal Algorithmic Research Consortium (MARC). Academic partners receive sandbox registry datasets to conduct independent audits for drift, bias, and performance.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-900/40 rounded-xl border border-white/5">
                      <h3 className="text-white font-bold text-lg mb-2">Youth Advocacy</h3>
                      <p className="text-sm text-slate-400 m-0">
                        Setting aside two designated youth seats (ages 16-24) on the CABAS. Hosting algorithmic literacy seminars in HISD high schools to build digital civil rights awareness.
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 12: Roadmap */}
              {activePartIndex === 11 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Part XII — Implementation Roadmap</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Phased Deployment Timeline</h1>

                  <div className="relative border-l border-white/10 pl-6 space-y-8 ml-4">
                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-emerald-400 rounded-full -left-[31px] top-1.5 shadow-[0_0_10px_#00ffc2]" />
                      <h3 className="text-white font-bold text-lg m-0">Phase 1: 30-Day Setup</h3>
                      <p className="text-slate-400 text-sm mt-1">Mayor nominates the CAIO. Establish HITS Office of Algorithmic Systems, draft basic templates.</p>
                    </div>

                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-emerald-400 rounded-full -left-[31px] top-1.5 shadow-[0_0_10px_#00ffc2]" />
                      <h3 className="text-white font-bold text-lg m-0">Phase 2: 90-Day Registry Launch</h3>
                      <p className="text-slate-400 text-sm mt-1">Registry database goes public. Form the 11-member CABAS panel, add checklists to RFPs.</p>
                    </div>

                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-emerald-400 rounded-full -left-[31px] top-1.5 shadow-[0_0_10px_#00ffc2]" />
                      <h3 className="text-white font-bold text-lg m-0">Phase 3: 6-Month AIA Threshold</h3>
                      <p className="text-slate-400 text-sm mt-1">Mandate impact assessments for all new AI systems. Train procurement officers and legal staff.</p>
                    </div>

                    <div className="relative">
                      <div className="absolute w-3 h-3 bg-emerald-400 rounded-full -left-[31px] top-1.5 shadow-[0_0_10px_#00ffc2]" />
                      <h3 className="text-white font-bold text-lg m-0">Phase 4: 1-Year Audit Review</h3>
                      <p className="text-slate-400 text-sm mt-1">Audit legacy tools. CAIO publishes first Annual Report; decommission Red-classified systems.</p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 13: Performance Metrics */}
              {activePartIndex === 12 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Part XIII — Performance Metrics</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Performance KPIs & Benchmarks</h1>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-5 bg-slate-900/40 rounded-xl border border-white/5">
                      <strong className="text-xs text-slate-400 uppercase tracking-widest block mb-2">Transparency</strong>
                      <span className="text-2xl font-bold font-mono text-emerald-400 block mb-1">100%</span>
                      <p className="text-xs text-slate-400 m-0">AIA and Registry coverage for rights-impacting systems by Month 12.</p>
                    </div>

                    <div className="p-5 bg-slate-900/40 rounded-xl border border-white/5">
                      <strong className="text-xs text-slate-400 uppercase tracking-widest block mb-2">Equity</strong>
                      <span className="text-2xl font-bold font-mono text-emerald-400 block mb-1">&gt; 0.80</span>
                      <p className="text-xs text-slate-400 m-0">Statistical Disparate Impact Ratio parity (four-fifths rule) for active tools.</p>
                    </div>

                    <div className="p-5 bg-slate-900/40 rounded-xl border border-white/5">
                      <strong className="text-xs text-slate-400 uppercase tracking-widest block mb-2">Responsiveness</strong>
                      <span className="text-2xl font-bold font-mono text-emerald-400 block mb-1">&lt; 14 Days</span>
                      <p className="text-xs text-slate-400 m-0">Target duration for CAIO evaluations of submitted Algorithmic Impact Assessments.</p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 14: Appendices */}
              {activePartIndex === 13 && (
                <section className="animate-fade-in print:block">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 mb-6">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Part XIV — Appendices</span>
                  </div>
                  <h1 className="text-4xl font-extrabold tracking-tight text-white mb-8">Templates, Lists & Checklists</h1>
                  
                  <div className="space-y-4">
                    <details className="bg-slate-900/20 border border-white/10 rounded-xl overflow-hidden group">
                      <summary className="p-4 font-bold text-white cursor-pointer hover:bg-white/5 transition-colors select-none">
                        Appendix A: Model Procurement Checklist
                      </summary>
                      <div className="p-6 border-t border-white/10 text-sm text-slate-300 bg-black/20 space-y-2">
                        <li><strong>Step 1: System Classification.</strong> Classify system risk tier.</li>
                        <li><strong>Step 2: Model Card Disclosures.</strong> Require training data descriptions.</li>
                        <li><strong>Step 3: Disparate Impact Parity.</strong> Require proof of the four-fifths rule.</li>
                        <li><strong>Step 4: Indemnification Clauses.</strong> Inspect liability and portability terms.</li>
                      </div>
                    </details>

                    <details className="bg-slate-900/20 border border-white/10 rounded-xl overflow-hidden group">
                      <summary className="p-4 font-bold text-white cursor-pointer hover:bg-white/5 transition-colors select-none">
                        Appendix B: Algorithmic Impact Assessment (AIA) Form
                      </summary>
                      <div className="p-6 border-t border-white/10 text-sm text-slate-300 bg-black/20 space-y-4">
                        <div>
                          <strong>Section A: General Details</strong>
                          <ul className="list-disc pl-5 mt-1 text-slate-400">
                            <li>Operating Department</li>
                            <li>System Name / Version</li>
                            <li>Vendor / Contractor</li>
                            <li>Procurement Value ($)</li>
                          </ul>
                        </div>
                        <div>
                          <strong>Section B: Risk & Transparency Vetting</strong>
                          <ul className="list-disc pl-5 mt-1 text-slate-400">
                            <li>Define system purpose & input variables</li>
                            <li>Describe dataset provenance & accuracy parity</li>
                            <li>Identify human override validation points</li>
                          </ul>
                        </div>
                      </div>
                    </details>

                    <details className="bg-slate-900/20 border border-white/10 rounded-xl overflow-hidden group">
                      <summary className="p-4 font-bold text-white cursor-pointer hover:bg-white/5 transition-colors select-none">
                        Appendix J: Frequently Asked Questions (FAQ)
                      </summary>
                      <div className="p-6 border-t border-white/10 text-sm text-slate-300 bg-black/20 space-y-4">
                        <div>
                          <strong>Q: Does HATPO regulate private companies?</strong>
                          <p className="text-slate-400 mt-1 m-0">No. HATPO is strictly an internal municipal operations and procurement ordinance. It governs only city departments and direct vendors, avoiding HB 2127 preemption.</p>
                        </div>
                        <div>
                          <strong>Q: Will this slow down procurement?</strong>
                          <p className="text-slate-400 mt-1 m-0">No. Low-risk tools (databases, word processors) are exempt. Vetting applies strictly to high-risk, rights-impacting systems.</p>
                        </div>
                      </div>
                    </details>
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
