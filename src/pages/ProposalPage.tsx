import React, { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  Download, ChevronRight, ChevronLeft, FileText, CheckCircle2, 
  AlertTriangle, Shield, Scale, Activity, ArrowRight, HelpCircle,
  Menu, Info, Users, Clock, TrendingUp, CheckSquare, HeartHandshake,
  Lock, BookOpen, ShoppingCart, UserCheck, Code, Settings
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
  const [expandedPriority, setExpandedPriority] = useState<number | null>(null);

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

  const togglePriority = (idx: number) => {
    if (expandedPriority === idx) {
      setExpandedPriority(null);
    } else {
      setExpandedPriority(idx);
    }
  };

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
                        <h3 className="text-sm font-bold text-white m-0">The \"Black Box\" Problem</h3>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed m-0">
                        AI systems frequently operate in opacity. When a resident is denied housing assistance or public services by an automated system, they are often left without a clear explanation, undermining constitutional principles of due process.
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
                  <p className="text-slate-300 mb-8">Ten concrete, highly detailed priorities designed to transition Houston into a national benchmark for ethical municipal technology. Click any priority to see the full implementation analysis.</p>

                  <div className="space-y-4 mb-12">
                    {[
                      {
                        title: "Priority 1: Responsible AI Governance",
                        icon: Shield,
                        problem: "Siloed and decentralized technology procurement across different municipal departments leads to security vulnerabilities, redundant spending, and a lack of consistent standards.",
                        why: "Without central coordination, one department might deploy an algorithmic tool that compromises resident privacy or violates civil liberties, exposing the entire City to legal liability and public backlash.",
                        policy: "Establish a citywide AI governance policy and assign a senior technology official within HITS to coordinate compliance, advise departments, and verify technical standards.",
                        implementation: "Sponsoring departments will work with HITS to review and align all new software purchases against a unified risk-management matrix. HITS will design templates for impact assessments and maintain the city's central registry.",
                        depts: "HITS (Lead), City Attorney's Office, Finance Department.",
                        outcomes: "Unified, secure, and legally compliant approach to technology across all city departments, reducing administrative confusion, protecting public data, and mitigating legal liability.",
                        challenges: "Departments may resist centralized oversight. Mitigation: HITS will run training workshops and streamline the review process to avoid administrative bottlenecks.",
                        metrics: "Number of departments fully compliant with the governance policy; average processing time for system reviews (Target: under 14 business days).",
                        evolution: "The policy will adapt as technology advances, shifting from basic software reviews to auditing complex, generative AI agents."
                      },
                      {
                        title: "Priority 2: Transparency",
                        icon: Info,
                        problem: "Residents are often unaware when municipal systems utilize automated algorithms to screen, prioritize, or evaluate them, creating a deep trust deficit.",
                        why: "Trust in government is built on transparency. If residents suspect that 'black-box' systems are secretly deciding their access to services, public trust collapses.",
                        policy: "Create a public-facing, searchable online registry listing all automated decision systems utilized by the City, describing their purpose, variables, and parameters in plain language.",
                        implementation: "HITS will build and host the online registry. Departments will be required to register any active algorithmic tools and submit brief, non-technical descriptions of what data the tools use and how they work.",
                        depts: "HITS (Lead), Mayor's Office of Communications, all operating departments.",
                        outcomes: "Houstonians gain immediate visibility into the technological tools affecting their daily lives, allowing researchers, community advocates, and residents to verify that municipal technologies are used responsibly.",
                        challenges: "Vendors may claim that disclosing system details violates their intellectual property. Mitigation: the registry will focus on 'system behavior metadata' (inputs, outcomes, and bias metrics) rather than proprietary source code.",
                        metrics: "Percentage of active municipal automated systems registered (Target: 100% within 12 months); public web traffic and engagement metrics on the registry portal.",
                        evolution: "Over time, the registry will expand to include interactive explainability tools, allowing residents to input sample criteria to see how a model reaches decisions."
                      },
                      {
                        title: "Priority 3: Public Accountability",
                        icon: UserCheck,
                        problem: "Automated recommendations can make mistakes, but residents lack clear mechanisms to challenge automated outcomes, leading to administrative errors and civil rights vulnerabilities.",
                        why: "A government that tells citizens 'the computer made the decision' with no appeal path abdicates its responsibility and violates constitutional due process.",
                        policy: "Mandate that all high-impact automated recommendations undergo review by a qualified city employee before a final decision is made, and establish a formal appeal process for affected individuals.",
                        implementation: "Sponsoring departments must integrate a mandatory human-in-the-loop review for any system classified as high-risk (e.g., housing allocations, hiring). The City Attorney's Office will help design a standardized appeal template.",
                        depts: "Operating Departments (e.g., Housing, Human Resources, Public Works), City Attorney's Office.",
                        outcomes: "Residents are protected against erroneous automated denials, ensuring that a human administrator always reviews and authorizes adverse outcomes.",
                        challenges: "Staff may rubber-stamp automated recommendations out of complacency. Mitigation: the City will require departments to document and audit human override rates.",
                        metrics: "100% of high-risk systems operating with human-in-the-loop validation; number of appeals processed and resolved within 30 days.",
                        evolution: "As systems become more advanced, the City will evaluate the effectiveness of human overrides and update staff guidelines to counter automation bias."
                      },
                      {
                        title: "Priority 4: Data Privacy",
                        icon: Lock,
                        problem: "Automated decision systems rely on massive amounts of data. Without strong safeguards, sensitive resident information risks being leaked, exposed, or exploited by third-party systems.",
                        why: "Personal information processed by municipal systems belongs to residents and must be secured against commercial exploitation.",
                        policy: "Implement strict encryption standards for databases feeding automated models, limit data collection to the minimum required, and verify vendor adherence to local privacy policies.",
                        implementation: "HITS will perform privacy impact assessments on all proposed software acquisitions. Contracts will mandate that resident data must be encrypted in transit and at rest, with strict data-retention limits.",
                        depts: "HITS (Lead), City Attorney's Office.",
                        outcomes: "Enhanced protection of sensitive resident information, preventing unauthorized data sharing and securing municipal databases against cyber threats.",
                        challenges: "Cloud-based vendors may have complex sub-processor chains. Mitigation: require strict vendor disclosure terms during the procurement phase.",
                        metrics: "Zero data breaches associated with municipal automated decision systems; 100% of deployed systems completing privacy reviews.",
                        evolution: "Privacy standards will adapt to restrict the use of biometric and geographic tracking as these technologies become cheaper and more invasive."
                      },
                      {
                        title: "Priority 5: AI Literacy and Workforce Education",
                        icon: BookOpen,
                        problem: "City employees and the broader public often lack the technical literacy to understand, evaluate, and safely interact with AI systems, leading to misuse or fear.",
                        why: "An uneducated workforce is prone to security errors and automation bias, while an uninformed public cannot participate in tech policy discussions.",
                        policy: "Provide mandatory training for city staff on the limits and risks of automated systems. Additionally, partner with local community organizations, school districts, and universities to run public AI literacy campaigns and workshops.",
                        implementation: "HITS and the Human Resources Department will develop a mandatory training module for city staff. HITS will also partner with Houston Public Library (HPL) to host community workshops and publish online educational resources for residents.",
                        depts: "HR (Lead), HITS, Houston Public Library, local school districts (HISD), local universities.",
                        outcomes: "A highly skilled municipal workforce capable of identifying algorithmic errors, and a digitally empowered public that can confidently use city services and participate in technology policy.",
                        challenges: "Training can be time-consuming. Mitigation: use bite-sized, interactive online modules and self-paced certifications.",
                        metrics: "Percentage of municipal staff certified in AI literacy (Target: 90% in 18 months); attendance numbers at community library workshops.",
                        evolution: "The curriculum will be updated annually to keep pace with emerging AI capabilities, such as generative agents and deepfake detection."
                      },
                      {
                        title: "Priority 6: Ethical Procurement",
                        icon: ShoppingCart,
                        problem: "Standard software acquisition contracts lack clauses addressing algorithmic bias, model transparency, and data portability, leading to vendor lock-in and liability.",
                        why: "When the City purchases 'black-box' systems, it can become trapped under escalating vendor licensing fees and inherit massive legal liabilities if the software discriminates against residents.",
                        policy: "Require software vendors to submit standard disclosures (like Model Cards detailing training data and limitations) and include terms for open data portability and vendor liability indemnification.",
                        implementation: "The Procurement Division will integrate standard vendor questionnaires into all RFPs. Sponsoring departments must confirm that vendors provide standardized data exports (e.g., CSV or JSON) upon contract termination.",
                        depts: "Procurement Division (Lead), HITS, City Attorney's Office.",
                        outcomes: "Prevention of vendor lock-in, savings on long-term software licensing, and protection of taxpayer funds against legal claims arising from vendor-generated biases.",
                        challenges: "Vendors may push back against strict indemnification clauses. Mitigation: the City will utilize tiered standards, applying strict terms to high-risk systems while keeping routine utility terms flexible.",
                        metrics: "Percentage of technology contracts incorporating standard portability and indemnification clauses (Target: 100% of new acquisitions); avoidance of software license cost inflation.",
                        evolution: "Procurement standards will align with national benchmarks (e.g., NIST AI RMF) to encourage a robust local market for ethical, transparent software."
                      },
                      {
                        title: "Priority 7: Community Engagement",
                        icon: Users,
                        problem: "High-impact technologies are frequently deployed in neighborhoods without consulting the residents who are most affected by them, leading to public backlash and mistrust.",
                        why: "Civic trust depends on community voice. If residents feel that technologies are being imposed on them without input, it erodes democratic accountability.",
                        policy: "Host periodic public forums rotated through Houston’s Super Neighborhoods to gather resident feedback before high-impact systems are deployed.",
                        implementation: "The Department of Neighborhoods, in coordination with HITS, will organize community workshops where residents can review proposed high-risk use cases, ask questions, and submit written feedback.",
                        depts: "Department of Neighborhoods (Lead), HITS, operating departments.",
                        outcomes: "Collaborative public policy that addresses localized resident concerns directly, ensuring technology serves the community rather than alienating it.",
                        challenges: "Low forum attendance. Mitigation: partner with trusted local non-profits, provide multi-language interpretation (Spanish, Vietnamese, Mandarin, Arabic), and offer virtual feedback options.",
                        metrics: "Number of community forums held; percentage of residents reporting they feel informed and consulted in post-forum surveys.",
                        evolution: "The city will develop digital engagement portals to allow continuous, asynchronous public input on technology proposals."
                      },
                      {
                        title: "Priority 8: Youth Participation",
                        icon: HeartHandshake,
                        problem: "Young residents are digital natives who will live with the long-term consequences of today’s technology policy. They offer unique perspectives on digital equity and privacy.",
                        why: "Young residents are digital natives who will live with the long-term consequences of today’s technology policy.",
                        policy: "Establish youth seats on technology advisory boards and involve high school and university students in digital equity evaluations and workshops.",
                        implementation: "The Mayor’s Office will appoint student representatives (aged 16-24) to the City's technology advisory bodies. Sponsoring departments will collaborate with local schools to host youth-led feedback sessions on municipal tools.",
                        depts: "Mayor's Office (Lead), HITS, Houston Public Library, local school districts.",
                        outcomes: "Increased youth civic engagement and the integration of tech-savvy viewpoints into governance, helping shape policies that reflect the digital habits of younger generations.",
                        challenges: "Student schedules may conflict with formal meeting times. Mitigation: host meetings outside school hours and use digital collaboration platforms.",
                        metrics: "Active participation of youth representatives in advisory board meetings; number of youth-focused feedback events held.",
                        evolution: "Youth feedback will help drive the integration of gamified digital literacy tools and educational outreach in public schools."
                      },
                      {
                        title: "Priority 9: Academic Partnerships",
                        icon: Code,
                        problem: "Local governments rarely have the resources or technical staff to audit complex algorithms independently. Houston is home to world-class academic institutions that can fill this gap.",
                        why: "Local governments benefit from external research and validation capabilities to audit complex tools.",
                        policy: "Coordinate with local universities (University of Houston, Rice University, Texas Southern University) to perform pro-bono validations and research on municipal AI systems.",
                        implementation: "HITS will establish a research consortium with local data science and public policy departments. Sponsoring departments can share anonymized registry data with academic researchers under strict data use agreements.",
                        depts: "HITS (Lead), local universities.",
                        outcomes: "Independent, scientific validation of municipal tools, saving taxpayer money on expensive external consultants while supporting local academic research.",
                        challenges: "Academic research timelines can be slow. Mitigation: define clear project scopes and deliverables with academic partners.",
                        metrics: "Number of active collaborative research projects; number of systems independently validated by academic partners.",
                        evolution: "The partnership will expand to support local civic tech incubators, encouraging startups to build ethical AI solutions specifically for municipal challenges."
                      },
                      {
                        title: "Priority 10: Periodic Evaluation and Oversight",
                        icon: Activity,
                        problem: "Automated models can decay in accuracy or develop bias over time due to changes in real-world data patterns, a phenomenon known as 'model drift.'",
                        why: "Algorithmic performance degrades over time ('model drift') as real-world data patterns shift. Ongoing monitoring is essential.",
                        policy: "Conduct annual compliance checks using a standardized evaluation framework. For Houston, we recommend the TRANSPARENT Standard, a seven-step score-based rubric.",
                        implementation: "Sponsoring departments, in coordination with HITS, will perform annual audits on all active high-risk systems, evaluating them against the seven dimensions of the TRANSPARENT rubric.",
                        depts: "HITS (Lead), operating departments.",
                        outcomes: "A continuous feedback loop that identifies and fixes degrading system performance, keeping technologies safe, fair, and reliable.",
                        challenges: "Auditing can be labor-intensive. Mitigation: automate basic data collection (like model inputs and outputs) and use a simplified, structured scorecard.",
                        metrics: "Percentage of active high-risk systems audited annually (Target: 100%); number of identified model drift issues successfully corrected.",
                        evolution: "As auditing tools improve, the city will transition from manual annual scorecards to automated, real-time performance dashboards."
                      }
                    ].map((p, idx) => {
                      const IconComponent = p.icon;
                      const isExpanded = expandedPriority === idx;
                      return (
                        <div key={idx} className="bg-slate-900/40 rounded-xl border border-white/5 overflow-hidden transition-all duration-300">
                          <button
                            onClick={() => togglePriority(idx)}
                            className="w-full text-left p-6 flex justify-between items-center hover:bg-white/5 transition-colors"
                          >
                            <div className="flex gap-4 items-center">
                              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                                <IconComponent className="w-5 h-5" />
                              </div>
                              <h3 className="text-lg font-bold text-white m-0">{p.title}</h3>
                            </div>
                            <ChevronRight className={cn("w-5 h-5 text-slate-400 transition-transform duration-300", isExpanded && "rotate-90 text-emerald-400")} />
                          </button>

                          {isExpanded && (
                            <div className="p-6 border-t border-white/5 bg-slate-950/40 text-sm space-y-4 animate-slide-down">
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">The Problem</span>
                                <p className="text-slate-300 m-0 leading-relaxed">{p.problem}</p>
                              </div>
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">Why It Matters</span>
                                <p className="text-slate-300 m-0 leading-relaxed">{p.why}</p>
                              </div>
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">Recommended Policy</span>
                                <p className="text-slate-300 m-0 leading-relaxed font-semibold">{p.policy}</p>
                              </div>
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">Implementation Steps</span>
                                <p className="text-slate-300 m-0 leading-relaxed">{p.implementation}</p>
                              </div>
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">Participating Departments</span>
                                <p className="text-slate-300 m-0 leading-relaxed">{p.depts}</p>
                              </div>
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">Expected Outcomes & Benefits</span>
                                <p className="text-slate-300 m-0 leading-relaxed">{p.outcomes}</p>
                              </div>
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">Potential Challenges & Risk Mitigation</span>
                                <p className="text-slate-300 m-0 leading-relaxed">{p.challenges}</p>
                              </div>
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">Success Metrics & KPIs</span>
                                <p className="text-slate-300 m-0 leading-relaxed">{p.metrics}</p>
                              </div>
                              <div>
                                <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-1">Long-Term Evolution</span>
                                <p className="text-slate-300 m-0 leading-relaxed">{p.evolution}</p>
                              </div>

                              {idx === 9 && (
                                <div className="mt-6 border-t border-white/10 pt-6">
                                  <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] block mb-3">Interactive Evaluator</span>
                                  
                                  {/* EMBEDDED CALCULATOR */}
                                  <div className="p-6 bg-black/40 rounded-xl border border-white/5">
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
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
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
