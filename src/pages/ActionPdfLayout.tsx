import React from "react";

export default function ActionPdfLayout() {
  return (
    <div className="hidden print:block bg-white text-black p-12 max-w-4xl mx-auto" style={{ fontFamily: "Arial, sans-serif" }}>
      
      {/* Header */}
      <div className="border-b-2 border-slate-900 pb-6 mb-8 flex items-end justify-between">
        <div className="text-2xl font-black tracking-tighter uppercase">TruthInTech Framework</div>
        <div className="text-sm font-bold tracking-widest text-slate-500 uppercase">
          Official Implementation Manual
        </div>
      </div>

      {/* Title & Intro */}
      <h1 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
        The TruthInTech Action Framework: An Operational Model for Algorithmic Accountability
      </h1>

      <div className="text-base text-slate-800 leading-relaxed mb-10 border-l-4 border-slate-900 pl-6 py-4 bg-slate-50">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wide">Executive Summary</h2>
        <p className="mb-4">
          Current frameworks for artificial intelligence governance fundamentally struggle with the implementation gap: the severe misalignment between the rapid, pervasive deployment of algorithmic systems and the slow, bureaucratic capacity of traditional oversight bodies. Millions of automated decisions are actively shaping critical outcomes for individuals—determining job candidate viability, assessing student performance, and distributing critical public resources—often operating with zero operational transparency or reliable accountability. Systemic risk scales exponentially when local institutions procure black-box algorithms without demanding independent performance audits.
        </p>
        <p className="mb-4">
          Consequently, awaiting centralized global regulation or federal policy is a demonstrably failing strategy; localized intervention is the only immediately scalable solution capable of auditing these systems precisely where they generate impact. Traditional governance timelines lack the velocity required to address real-time algorithmic harms. A new model of oversight is required.
        </p>
        <p>
          This operational playbook transforms youth and local community members from symbolic participants into highly capable operational actors. By avoiding abstract ethical debates and focusing entirely on procedural instruction, this model systematically trains organizers to audit specific digital systems embedded in their own institutions. You are equipped here with an executable manual to demand disclosures, document discrepancies, map decision-making logic, and force institutional compliance.
        </p>
      </div>

      {/* Expanded Framework */}
      <h2 className="text-2xl font-bold text-slate-900 mb-8 tracking-wide uppercase border-b border-slate-200 pb-2">
        Expanded 7-Step Implementation Protocol
      </h2>
      
      <div className="space-y-12 mb-12">
        
        {/* Step 1 */}
        <div className="print-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-slate-900 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm">1</span>
            System Mapping & Identification
          </h3>
          <p className="text-sm mb-3"><strong>A. Objective:</strong> Isolate a singularly impactful automated decision-making system actively functioning within your immediate procedural environment. Doing this confines the investigation to a realistic scope and ensures your efforts target an entity possessing localized authority over the system's deployment.</p>
          <p className="text-sm mb-3"><strong>B. Actions:</strong> Identify the proprietary or operational name of the specific algorithmic tool. Trace the tool's procurement history by searching public institution board minutes or internal software deployment notices. Identify the exact administrative department designated as the software's primary administrator. Map the specific sequence of user actions that physically trigger the automated evaluation. If the system's internal name is obscured, firmly request the software licensing documentation through standard institutional channels or applicable public records mechanisms.</p>
          <p className="text-sm mb-3"><strong>C. Evidence to Collect:</strong> Gather deployment announcements, operational user manuals distributed to students or employees, screenshots of the system dashboard, and copies of any public contracts detailing the vendor's licensing agreement.</p>
          <p className="text-sm mb-3"><strong>D. Realistic Example:</strong> A university student coalition maps automated exam proctoring software by capturing screenshots of the "suspicious behavior" flags embedded in the student interface. They then search the university procurement database, locating a multi-year contract establishing the Director of Academic Integrity as the primary institutional signatory and system administrator, proving exactly who holds ultimate responsibility.</p>
          <p className="text-sm mb-3"><strong>E. Common Challenges:</strong> Institutions frequently obfuscate algorithmic involvement, describing systems using benign terminologies such as "smart data aids" or "efficiency tools." Initial inquiries are often deflected by mid-level administrators lacking system authority.</p>
          <p className="text-sm mb-3"><strong>F. Practical Strategies:</strong> Cross-reference the tool's marketing materials on the vendor's public website against the institution's internal descriptions; vendors openly advertise the "AI capabilities" that institutions prefer to downplay. Elevate inquiries strictly to signatory authorities rather than frontline support staff.</p>
        </div>

        {/* Step 2 */}
        <div className="print-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-slate-900 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm">2</span>
            Differential Impact Assessment
          </h3>
          <p className="text-sm mb-3"><strong>A. Objective:</strong> Systematically evaluate the varying material impacts generated by the algorithmic system across distinct demographic or operational subgroups. This transforms subjective complaints into structured, undeniable discrepancies exposing functional failures.</p>
          <p className="text-sm mb-3"><strong>B. Actions:</strong> Distribute structured feedback mechanisms targeting isolated user groups known to interact with the system. Instruct respondents to detail the precise conditions preceding the automated decision. Categorize the responses directly into four analytical pillars: Fairness (equitable outcomes), Accessibility (navigability), Consistency (predictable behavior), and Clarity (result explainability). If localized institutional survey distribution is restricted, organize independent community town halls or utilize secure, external centralized forms to safely compile comparative behavioral data.</p>
          <p className="text-sm mb-3"><strong>C. Evidence to Collect:</strong> Preserve anonymized survey raw data, timestamped logs of system failures explicitly matched to user conditions, and matched pairs of disparate outcomes comparing normative vs. non-normative users completing the exact same task.</p>
          <p className="text-sm mb-3"><strong>D. Realistic Example:</strong> A student advocacy group deploys an encrypted survey evaluating an automated resume-screening tool utilized by their university career center. The group filters the dataset to identify that applicants utilizing designated neurodivergent accommodations within their profiles trigger automatic "low engagement" rejection scores at a rate tripling that of the baseline applicant pool. The group consolidates these matched instances into an impact matrix.</p>
          <p className="text-sm mb-3"><strong>E. Common Challenges:</strong> Marginalized users appropriately fear institutional retaliation regarding their software usage habits. The sample sizes generated may be statistically narrow, allowing institutions to dismiss the findings as anomalous.</p>
          <p className="text-sm mb-3"><strong>F. Practical Strategies:</strong> Guarantee absolute data anonymization preceding any survey deployment. Shift the burden of statistical proof: frame the initial findings not as conclusive scientific studies, but as "critical preliminary indicators" demanding immediate, full-scale institutional auditing.</p>
        </div>

        {/* Step 3 */}
        <div className="print-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-slate-900 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm">3</span>
            Operational System Translation
          </h3>
          <p className="text-sm mb-3"><strong>A. Objective:</strong> Deconstruct the system's proprietary complexity into fundamentally understandable mechanistic components: Inputs, Processing Logic, and Outputs. Eradicating technical jargon prevents institutions from hiding algorithmic bias behind claims of technological sophistication.</p>
          <p className="text-sm mb-3"><strong>B. Actions:</strong> Map out exactly what data points the system extracts from the user (Inputs). Describe the threshold rules or comparative matching databases the software utilizes to evaluate the inputs (Processing Logic). Detail the exact nature of the final notification, flag, or automated denial delivered to the user (Outputs). Construct a highly structured, single-page flow diagram linking these three distinct phases. If the processing algorithm is an entirely opaque black box, publicly document the "Input-Output divergence" to prove the processing logic is inherently flawed.</p>
          <p className="text-sm mb-3"><strong>C. Evidence to Collect:</strong> Produce a finalized visual flow diagram, a translated "Plain Language Brief" summarizing the mechanics, and excerpts from the vendor's documentation highlighting the designated input parameters required for operation.</p>
          <p className="text-sm mb-3"><strong>D. Realistic Example:</strong> Translating a digital surveillance system: The group identifies the Inputs as real-time facial biometric scans and browser keystroke monitoring. The Processing Logic is defined as comparing the biometric scans against a pre-programmed dataset assessing "expected attentiveness metrics." The Output is exposed as an automated academic suspension warning forwarded directly to the registrar, completely bypassing the supervising professor.</p>
          <p className="text-sm mb-3"><strong>E. Common Challenges:</strong> Attempting to explain highly complex mathematical training weights or neural networking structures confuses lay stakeholders and dilutes the core accountability argument.</p>
          <p className="text-sm mb-3"><strong>F. Practical Strategies:</strong> Strictly enforce a non-technical translation boundary. Never attempt to reverse-engineer the vendor's source code; exclusively illustrate how the required inputs manipulate the user's ultimate outcome.</p>
        </div>

        {/* Step 4 */}
        <div className="print-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-slate-900 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm">4</span>
            Governance Analysis & Gap Identification
          </h3>
          <p className="text-sm mb-3"><strong>A. Objective:</strong> Systematically cross-reference the automated tool's physical capabilities against the institution’s current codified regulations. This securely anchors advocacy demands to established procedural precedents rather than abstract technological ethics.</p>
          <p className="text-sm mb-3"><strong>B. Actions:</strong> Audit the institution’s governing handbooks, privacy mandates, and discrimination policies. Extract the specific clauses explicitly mandating human review, equal accessibility, or due process. Map the technical outputs of the identified system directly against these foundational clauses. Pinpoint instances where the automated decision bypasses guaranteed review structures. Explicitly name the administrative committee or officer whose oversight jurisdiction was functionally overridden by the software’s implementation.</p>
          <p className="text-sm mb-3"><strong>C. Evidence to Collect:</strong> Secure copies of the official institutional rulebooks, highlighted statutory clauses guaranteeing manual review, and a compiled matrix definitively proving where the algorithmic system directly violates those guarantees.</p>
          <p className="text-sm mb-3"><strong>D. Realistic Example:</strong> Evaluating a public housing algorithm: Advocates locate the city's operational mandate requiring a manual case worker review preceding any applicant rejection. They map the algorithm’s functionality, proving the system automatically terminates applications containing formatting errors before the housing department's dashboard ever registers the file. They document this as a direct circumvention of the established manual review mandate.</p>
          <p className="text-sm mb-3"><strong>E. Common Challenges:</strong> Codebooks and institutional rules overwhelmingly predate modern algorithmic deployment, resulting in a total absence of explicit terminology concerning "AI" or "machine learning."</p>
          <p className="text-sm mb-3"><strong>F. Practical Strategies:</strong> Pivot the argument entirely onto procedural outcomes. Demonstrate that while the technology is novel, the resulting deprivation of the established "right to human review" violates pre-existing core institutional principles.</p>
        </div>

        {/* Step 5 */}
        <div className="print-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-slate-900 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm">5</span>
            Targeted Stakeholder Engagement
          </h3>
          <p className="text-sm mb-3"><strong>A. Objective:</strong> Formally compel institutional decision-makers to publicly respond to the identified algorithmic discrepancies. This transitions the effort from internal research into an official, legally visible procedural inquiry.</p>
          <p className="text-sm mb-3"><strong>B. Actions:</strong> Generate a formal outreach memorandum integrating the evidence gathered in Steps 1-4. Address the correspondence strictly to the executive directly mapped as the system administrator in Step 1. Structure the inquiry to demand specific, documented answers regarding the frequency of fairness audits, the existence of formal appeal routes, and the exact metrics utilized to assess the system's baseline efficacy. If the primary contact remains non-responsive, methodically escalate the memorandum to the superseding oversight board or public committee.</p>
          <p className="text-sm mb-3"><strong>C. Evidence to Collect:</strong> Retain timestamped transmission logs of all correspondence, archive all official replies or deflections, and document any publicly accessible meeting minutes where the inquiry is formally discussed.</p>
          <p className="text-sm mb-3"><strong>D. Realistic Example:</strong> Submitting the memorandum: A youth coalition emails a formally structured inquiry directly to the School District Superintendent regarding a predictive behavioral algorithm. The memorandum does not demand the immediate destruction of the system; rather, it demands the release of the vendor’s disparate impact assessment. The Superintendent's inability to produce the requested assessment forces the scheduling of an immediate public hearing regarding the tool's continued usage.</p>
          <p className="text-sm mb-3"><strong>E. Common Challenges:</strong> Institutional leaders systematically attempt to delegate inquiries downward to IT departments, framing the concern as a technical glitch rather than a fundamental policy violation.</p>
          <p className="text-sm mb-3"><strong>F. Practical Strategies:</strong> Refuse diagnostic troubleshooting sessions with IT personnel. Consistently redirect the dialogue upward, vigorously insisting that the deployment of an un-audited algorithm constitutes a severe executive governance failure necessitating policy-level intervention.</p>
        </div>

        {/* Step 6 */}
        <div className="print-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-slate-900 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm">6</span>
            Proposal of Implementable Modifications
          </h3>
          <p className="text-sm mb-3"><strong>A. Objective:</strong> Architect localized, highly realistic structural checks constraining how the institution is permitted to wield the targeted technology. Demanding systemic overhaul without supplying achievable alternatives inevitably stalls negotiations.</p>
          <p className="text-sm mb-3"><strong>B. Actions:</strong> Draft highly bounded regulatory proposals explicitly targeting the system's application layer. Formulate mandates enforcing conspicuous public disclosure notifications guaranteeing users are aware of the algorithm's active deployment. Outline absolute "human-in-the-loop" safeguard protocols explicitly stripping the software of final autonomous decision-making authority. Designate a standardized, accessible digital pathway required for any user to contest an automated system flag without penalty. Propose the institution contract an independent third-party auditor to conduct rigid, quarterly parity evaluations.</p>
          <p className="text-sm mb-3"><strong>C. Evidence to Collect:</strong> Produce a standardized, multi-point policy addendum document. Secure documented commitments, recorded votes, or signed operational adjustments enacted by the targeted institutional authority.</p>
          <p className="text-sm mb-3"><strong>D. Realistic Example:</strong> Negotiating the safeguards: The coalition abandons demands for the university to discard a massive enterprise grading software contract, recognizing the millions already embedded in procurement. Instead, they draft an operational policy addendum explicitly nullifying any zero-grade assigned implicitly by the software until individually authenticated via physical review by the supervising professor. Under intense pressure regarding policy non-compliance, the faculty senate codifies the addendum.</p>
          <p className="text-sm mb-3"><strong>E. Common Challenges:</strong> Proposing technically impossible modifications—such as insisting the institution unilaterally rewrite a corporate vendor's proprietary source code to eliminate inherently trained bias.</p>
          <p className="text-sm mb-3"><strong>F. Practical Strategies:</strong> Exclusively govern the institutional usage protocol. Control how the organization acts upon the automated output, deliberately sidestepping the unachievable effort of fixing the external vendor’s software architecture.</p>
        </div>

        {/* Step 7 */}
        <div className="print-break-inside-avoid">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-slate-900 text-white w-8 h-8 flex items-center justify-center rounded-full text-sm">7</span>
            Scalability & Institutionalization
          </h3>
          <p className="text-sm mb-3"><strong>A. Objective:</strong> Permanently entrench the established accountability precedents within the institution’s structural hierarchy, ensuring oversight outlasts the immediate organizing cycle.</p>
          <p className="text-sm mb-3"><strong>B. Actions:</strong> Negotiate the creation of an enduring, formalized algorithmic oversight committee populated by affected stakeholders possessing voting authority over all future software procurements. Transfer the localized operational translation blueprint to contiguous institutions facing identical algorithmic deployments. Implement rigid, transparent public reporting metrics demanding the institution explicitly publish the sustained outcomes of the newly integrated safeguards. Isolate the subsequent automated system requiring thorough investigation, applying the identical pressure framework.</p>
          <p className="text-sm mb-3"><strong>C. Evidence to Collect:</strong> Produce published outcome verification reports, officially ratified committee charters embedding stakeholder participation, and mapped operational guides distributed to external allied networks.</p>
          <p className="text-sm mb-3"><strong>D. Realistic Example:</strong> Securing the transition: Following the successful implementation of the grading software parameters, the youth coalition demands the formation of a permanent "Digital Tools Evaluation Board" possessing absolute veto power over any future surveillance tech acquisition. Empowered by the public exposure generated during the prior campaign, the Board's charter is officially ratified, irreversibly shifting the power dynamic regarding institutional technology procurement.</p>
          <p className="text-sm mb-3"><strong>E. Common Challenges:</strong> Immediate administrative compliance often results in catastrophic momentum collapse. The institution performs superficial adjustments, resulting deeply in eventual operational backsliding.</p>
          <p className="text-sm mb-3"><strong>F. Practical Strategies:</strong> Vigorously institutionalize the initial victory. Transmute ad-hoc coalitions into recognized, permanent governance bodies. Accountability is fundamentally an enduring structural condition, never a temporary campaign achievement.</p>
        </div>

      </div>

      <div className="print-page-break mt-12" />

      {/* Extreme Case Scenarios */}
      <div className="mb-12 print-break-inside-avoid">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-wide uppercase border-b border-slate-200 pb-2">
          Comprehensive Implementation Scenarios
        </h2>

        <div className="mb-8">
          <h4 className="font-bold text-xl mb-3">Case Scenario A: Confronting Vendor-Supplied Filtering Mechanisms</h4>
          <p className="text-sm text-slate-800 mb-3"><strong>Context:</strong> A major regional retail conglomerate integrates a prominent commercial AI screening platform to manage explosive application volumes for entry-level positions. The system aggressively streamlines the applicant pool. However, local disability advocates note a severe, sudden plummet in interview callbacks for individuals actively participating in state-sponsored rehabilitation programs.</p>
          <p className="text-sm text-slate-800 mb-3"><strong>Procedural Application:</strong> A youth-led organizational coalition maps the system (Step 1), pinpointing the exact third-party vendor embedded in the conglomerate's application portal. They systematize the impact (Step 2) by structuring controlled pairs of sample applications—one baseline, and one denoting neurodivergent scheduling accommodations—definitively proving the algorithm automatically trashes applications requiring irregular availability. They generate an input-output diagram (Step 3) demonstrating the automated rejection pathway. They analyze the governance structure (Step 4), confirming the configuration explicitly violates the region's localized equitable employment mandates requiring reasonable evaluation. They deploy targeted outreach (Step 5) directly to the conglomerate’s Chief Legal Officer rather than the Human Resources department, citing overwhelming documented liability. They demand an immediate procedural modification (Step 6) establishing an explicit manual HR bypass for any candidate inputting specialized scheduling parameters.</p>
          <p className="text-sm text-slate-800 mb-3"><strong>Outcome & Limitation:</strong> Facing undeniable liability, the conglomerate abruptly suspends the automated module and temporarily resorts to human screening while the vendor renegotiates the threshold configurations. The limitation emerges globally; the vendor's core algorithm remains inherently biased, merely suppressed locally.</p>
          <p className="text-sm text-slate-900 border-l-4 border-slate-900 pl-4 py-2 bg-slate-100 font-medium"><strong>Key Insight:</strong> Bypassing mid-level HR personnel and elevating the discrepancy directly to legal liability authorities fundamentally annihilated the institution's capacity to deny the operational failure.</p>
        </div>

        <div className="mb-8">
          <h4 className="font-bold text-xl mb-3">Case Scenario B: Auditing Public Digital Infrastructure</h4>
          <p className="text-sm text-slate-800 mb-3"><strong>Context:</strong> A progressive municipal government loudly deploys a highly advanced AI-driven conversational agent operating directly on the city's housing portal. The bot is designed specifically to aggressively triage emergency rental assistance requests. Despite massive deployment, the processing rates severely crash within heavily concentrated immigrant neighborhoods.</p>
          <p className="text-sm text-slate-800 mb-3"><strong>Procedural Application:</strong> Community delegates map the chatbot system (Step 1), isolating it as the exclusive gateway for public rental application processing. They assess the localized impact (Step 2), securing timestamped session logs proving the bot completely fails to process nuanced contextual inputs from residents utilizing colloquial or non-native English syntax. They translate the failure (Step 3), verifying the natural language processor structurally evaluates rigid grammatical compliance rather than contextual necessity. They analyze the city's operational mandate (Step 4) which explicitly guarantees equitable service access regardless of linguistic origin. They coordinate immense stakeholder engagement (Step 5), confronting the city's Director of Digital Innovation during a highly publicized budget hearing with the documented failure loops. They force a specific technical proposal (Step 6): the immediate, hardcoded insertion of an autonomous trigger instantly routing the user to a specialized human translator following a maximum of two consecutive conversational failure loops.</p>
          <p className="text-sm text-slate-800 mb-3"><strong>Outcome & Limitation:</strong> Humiliated by the documented exclusion, the municipal authority swiftly enacts the requested bypass code, resulting in an immediate 60% surge in successful application routing from targeted locales. However, deeper linguistic training for the underlying algorithmic model remains perpetually constrained by municipal budgetary limitations.</p>
          <p className="text-sm text-slate-900 border-l-4 border-slate-900 pl-4 py-2 bg-slate-100 font-medium"><strong>Key Insight:</strong> Translating a profound technical failure regarding natural language processing into a direct violation of explicitly mandated civil access guarantees transformed a coding glitch into an undeniable jurisdictional crisis.</p>
        </div>

      </div>

      <div className="print-page-break mt-12" />

      {/* Implementation Roadmap */}
      <div className="mb-12 print-break-inside-avoid">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-wide uppercase border-b border-slate-200 pb-2">
          Operational Expansion Roadmap
        </h2>

        <div className="space-y-6">
          <div className="border border-slate-300 p-5 rounded bg-slate-50">
            <h4 className="font-bold text-lg mb-2">Phase 1: Diagnostic Identification (Days 1—30)</h4>
            <p className="text-sm mb-2">During this intense preliminary phase, operatives exclusively prioritize aggressive evidence compilation and systemic isolation. The primary directive is stripping the targeted algorithmic system of its operational opacity by definitively linking localized harms to highly specific technical processing nodes. Speculation is strictly forbidden; all findings must be tethered to reproducible outcomes and documented institutional mandates.</p>
            <ul className="list-disc pl-6 text-sm space-y-1 mb-3 text-slate-700">
              <li><strong>Week 1-2:</strong> Solidify the target system parameters. Document procurement histories, isolate vendor manuals, and establish the exact administrative hierarchy governing the deployment.</li>
              <li><strong>Week 3-4:</strong> Secure and aggregate user impact assessments. Systematically structure anomalous outcomes against the standard baseline. Map the entire systemic pathway across physical inputs, processing logic thresholds, and eventual output consequences.</li>
            </ul>
            <p className="text-sm font-semibold text-slate-900">Mandatory Milestone Output: A finalized, rigorously documented "Operational System Blueprint" validating the algorithm's mechanical structure alongside its demonstrably disparate impacts.</p>
          </div>

          <div className="border border-slate-300 p-5 rounded bg-slate-50">
            <h4 className="font-bold text-lg mb-2">Phase 2: Targeted Exploitation & Engagement (Days 31—60)</h4>
            <p className="text-sm mb-2">With the system comprehensively mapped and discrepancies fully verified, the operation shifts aggressively toward localized geopolitical maneuvering. This phase is defined by utilizing established institutional frameworks against the system itself, confronting identified authority figures utilizing undeniable evidence of systemic failure.</p>
            <ul className="list-disc pl-6 text-sm space-y-1 mb-3 text-slate-700">
              <li><strong>Week 5-6:</strong> Complete the comprehensive regulatory audit. Methodically cross-reference the system's failures directly against guaranteed organizational policies or legal mandates. Draft the highly specific operational modifications demanded to resolve the systemic failure.</li>
              <li><strong>Week 7-8:</strong> Transmit the formal inquiries. Initiate highly structured, relentless outreach directly to the specified administrative authorities. Escalate rapidly past deflective IT personnel until genuine policy-making engagement is achieved.</li>
            </ul>
            <p className="text-sm font-semibold text-slate-900">Mandatory Milestone Output: Formal administrative recognition of the inquiry and the scheduling of an official, minuted engagement meeting regarding the drafted systemic modifications.</p>
          </div>

          <div className="border border-slate-300 p-5 rounded bg-slate-50">
            <h4 className="font-bold text-lg mb-2">Phase 3: Formal Institutionalization (Days 61—90)</h4>
            <p className="text-sm mb-2">This concluding phase focuses entirely on permanent, structural leverage. Temporary technical concessions are insufficient. The objective is forcing the explicit, localized codification of systemic checks and balances, guaranteeing enduring human authority over algorithmic processes.</p>
            <ul className="list-disc pl-6 text-sm space-y-1 mb-3 text-slate-700">
              <li><strong>Week 9-10:</strong> Execute the administrative meetings. Aggressively pitch the drafted specific operational modifications as critical risk-mitigation measures necessary to protect the encompassing institution from liability.</li>
              <li><strong>Week 11-12:</strong> Finalize the regulatory protocol. Force the integration of the agreed-upon standards deep into standard operational procedure. Initiate the establishment of a continuous, community-integrated oversight committee.</li>
            </ul>
            <p className="text-sm font-semibold text-slate-900">Mandatory Milestone Output: The official, documented ratification of the structural safeguard protocol fundamentally shifting oversight authority to impacted communities permanently.</p>
          </div>
        </div>
      </div>

      <div className="print-page-break mt-12" />

      {/* Tools & Templates */}
      <div className="mb-12 print-break-inside-avoid">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-wide uppercase border-b border-slate-200 pb-2">
          Usable Infrastructure & Implementation Forms
        </h2>

        <div className="mb-8">
          <h4 className="font-bold text-lg mb-3">System Evaluation & Diagnostic Checklist</h4>
          <div className="bg-slate-50 border border-slate-300 p-5 rounded">
            <h5 className="font-bold text-sm mb-2 underline">I. Origin & Jurisdiction</h5>
            <div className="space-y-1 mb-4 text-sm flex flex-col">
              <label><input type="checkbox" className="mr-2" /> The exact software vendor or creator is definitively identified.</label>
              <label><input type="checkbox" className="mr-2" /> The specific internal administrative department accountable for deployment is mapping.</label>
            </div>
            
            <h5 className="font-bold text-sm mb-2 underline">II. Algorithmic Mechanics</h5>
            <div className="space-y-1 mb-4 text-sm flex flex-col">
              <label><input type="checkbox" className="mr-2" /> The primary, exact data points harvested as "Inputs" are actively listed.</label>
              <label><input type="checkbox" className="mr-2" /> The overarching logic or threshold utilized to "Process" the data is conceptually understood.</label>
              <label><input type="checkbox" className="mr-2" /> The resulting "Output" is clearly categorized (e.g. recommendation, immediate denial, flag).</label>
            </div>

            <h5 className="font-bold text-sm mb-2 underline">III. Operational Accountability</h5>
            <div className="space-y-1 text-sm flex flex-col">
              <label><input type="checkbox" className="mr-2" /> The system guarantees conspicuous disclosure notifying the subject of its operation.</label>
              <label><input type="checkbox" className="mr-2" /> The resulting output mandates ultimate human confirmation prior to execution.</label>
              <label><input type="checkbox" className="mr-2" /> A highly visible, non-penalized manual appeals structure is explicitly provided.</label>
              <label><input type="checkbox" className="mr-2" /> Disparate impact audits possess a scheduled, recurring enforcement mechanism.</label>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-3">Structured Executive Outreach Memorandum</h4>
          <div className="bg-slate-100 border border-slate-400 p-6 font-mono text-sm leading-relaxed rounded shadow-inner">
            <strong>SUBJECT: Formal Request for Procedural Clarification Regarding [System/Software Name] Integration</strong>
            <br/><br/>
            Dear [Name of Identified Signatory/Authority Executive],
            <br/><br/>
            I respectfully submit this inquiry on behalf of [Representative Community/Organization] concerning the ongoing operational deployment of the [System/Software Name] actively dictating [Specific Decision, e.g., candidate filtering, academic integrity flags] across our institution’s infrastructure.
            <br/><br/>
            Our team has recently concluded an initial, systematic review evaluating the tangible outcomes produced by this localized deployment. While we fully comprehend overarching institutional objectives regarding operational efficiency and technological scalability, our analysis explicitly identifies significant procedural anomalies originating directly from the system’s processing logic. Specifically, verified documentation confirms persistent operational discrepancies negatively affecting [Name Specific Impact Group or Process].
            <br/><br/>
            In alignment with this institution's formalized commitment to [Reference Specific Pre-existing Policy, e.g., equitable access, manual review guarantees], we formally request documentation detailing the vendor-supplied disparate impact assessments validating this software's accuracy thresholds. Furthermore, we require explicit clarification regarding the current structural safeguards guaranteeing impacted stakeholders possess a functional pathway to contest erroneous automated outcomes without sustaining procedural penalty.
            <br/><br/>
            We have developed a preliminary operational addendum defining a highly actionable, easily integrated protocol designed to immediately mitigate these severe liabilities while ensuring strict compliance with established institutional standards.
            <br/><br/>
            We request the scheduling of a brief, structured engagement meeting with your office on or before [Designated Date] to review these findings thoroughly.
            <br/><br/>
            Respectfully Submitted,<br/>
            [Your Name/Role]<br/>
            [Organization]
          </div>
        </div>
      </div>
    </div>
  );
}
