import React from "react";

export default function ActionPdfLayout() {
  return (
    <div className="hidden print:block bg-white text-black p-10 max-w-4xl mx-auto" style={{ fontFamily: "Arial, sans-serif" }}>
      
      {/* TITLE PAGE / HEADER */}
      <div className="border-b-2 border-slate-900 pb-4 mb-6">
        <div className="text-3xl font-black tracking-tighter uppercase mb-1">TruthInTech Framework</div>
        <div className="text-sm font-bold tracking-widest text-slate-500 uppercase">
          Official Implementation Guide
        </div>
      </div>

      {/* EXECUTIVE SUMMARY */}
      <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b border-slate-200 pb-1">Executive Summary</h2>
      <ul className="list-disc pl-6 mb-8 text-sm space-y-2 text-slate-800">
        <li>Automated decision systems are rapidly deployed to gatekeep opportunities, yet traditional oversight mechanisms operate too slowly to prevent immediate technological harm.</li>
        <li>Systemic risk scales continually because organizations recklessly procure opaque third-party algorithms without establishing internal auditing capacities or human bypasses.</li>
        <li>Awaiting centralized global policy fails to protect active users; localized intervention is the only immediate method for identifying and resolving embedded algorithmic failures.</li>
        <li>This framework formally transitions communities from symbolic observers into operational auditors by providing a dense methodology to force specific institutional transparency.</li>
      </ul>

      {/* CORE FRAMEWORK */}
      <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b border-slate-200 pb-1">Core Action Framework</h2>
      
      {/* Step 1 */}
      <h3 className="text-base font-bold text-slate-900 mt-5 mb-1 flex items-center gap-2">
        <span className="bg-slate-900 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">1</span>
        System Mapping
      </h3>
      <p className="text-xs font-semibold text-slate-500 mb-2 uppercase">Locate a specific target to bound the scope of investigation.</p>
      <ul className="list-disc pl-6 mb-5 text-sm space-y-1 text-slate-800">
        <li>Identify a specific automated system that produces repeated decisions affecting access to opportunities, services, or information, prioritizing visible user interactions.</li>
        <li>Document the system’s exact functional role by defining what it does, where it appears in a process, and what types of rigid decisions it mechanically generates.</li>
        <li>Determine which organization procures the system and locate the exact administrative personnel holding immediate operational authority.</li>
        <li>Secure any existing user manuals, vendor deployment announcements, or public procurement contracts explicitly validating the system's operational parameters.</li>
        <li>Observe and note whether any human review, override capability, or formal appeal mechanism visibly exists within the standard operational workflow.</li>
        <li><em>Example: A user maps an automated academic proctoring tool, documenting its behavioral flagging parameters and confirming the university registrar as the primary administrator.</em></li>
      </ul>

      {/* Step 2 */}
      <h3 className="text-base font-bold text-slate-900 mt-5 mb-1 flex items-center gap-2">
        <span className="bg-slate-900 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">2</span>
        Impact Assessment
      </h3>
      <p className="text-xs font-semibold text-slate-500 mb-2 uppercase">Systematically evaluate material disparities across populations.</p>
      <ul className="list-disc pl-6 mb-5 text-sm space-y-1 text-slate-800">
        <li>Establish structured feedback mechanisms designed exclusively to extract quantifiable outcome disparities directly from impacted user pools.</li>
        <li>Filter localized user experiences tightly against baseline operational logic, separating standard user errors from systemic algorithmic biases.</li>
        <li>Isolate highly predictable failure patterns mapping disproportionately to marginalized or non-normative populations executing standard system inputs.</li>
        <li>Compile matched datasets juxtaposing a standard user's outcome against an anomalous rejection instance to firmly prove structural irregularity over isolated glitches.</li>
        <li><em>Example: Advocates document that neurodivergent job applicants inherently trigger an automated filter's "low engagement" rejection flag at triple the baseline rate.</em></li>
      </ul>

      {/* Step 3 */}
      <h3 className="text-base font-bold text-slate-900 mt-5 mb-1 flex items-center gap-2">
        <span className="bg-slate-900 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">3</span>
        System Translation
      </h3>
      <p className="text-xs font-semibold text-slate-500 mb-2 uppercase">Deconstruct logic into universally understandable components.</p>
      <ul className="list-disc pl-6 mb-5 text-sm space-y-1 text-slate-800">
        <li>Eradicate technical jargon by mapping explicitly what data parameters the system extracts from the user to function (Inputs).</li>
        <li>Describe the rigid thresholds, comparative sets, or scoring matrices the software utilizes to evaluate user submissions (Processing Logic).</li>
        <li>Detail the exact nature of the final notification, behavioral flag, or automated denial physically delivered back to the user (Outputs).</li>
        <li>Publish a highly structured, single-page flow diagram linking these operations explicitly to prove the architecture lacks human nuance.</li>
        <li><em>Example: A group flowcharts a surveillance camera system: Inputs are biometric scans; Processing evaluates facial metrics; Outputs automatically trigger localized security alerts.</em></li>
      </ul>

      {/* Step 4 */}
      <h3 className="text-base font-bold text-slate-900 mt-5 mb-1 flex items-center gap-2">
        <span className="bg-slate-900 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">4</span>
        Governance Analysis
      </h3>
      <p className="text-xs font-semibold text-slate-500 mb-2 uppercase">Anchor tech complaints to established policy infractions.</p>
      <ul className="list-disc pl-6 mb-5 text-sm space-y-1 text-slate-800">
        <li>Audit the institution’s governing handbooks, data privacy mandates, and discrimination policies to extract clauses mandating equal process.</li>
        <li>Map the previously tracked technical outputs strictly against these foundational rules, exposing where automation illegally overrides manual review.</li>
        <li>Pinpoint instances where algorithmic operation explicitly bypasses guaranteed human dispute resolution structures mandated by regional law.</li>
        <li>Document the specific bureaucratic committee whose manual oversight jurisdiction was functionally deleted by the software’s silent implementation.</li>
        <li><em>Example: Researchers prove an automated housing screener auto-rejects files before a city-mandated caseworker review occurs, violating the local housing charter.</em></li>
      </ul>

      {/* Step 5 */}
      <h3 className="text-base font-bold text-slate-900 mt-5 mb-1 flex items-center gap-2">
        <span className="bg-slate-900 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">5</span>
        Stakeholder Engagement
      </h3>
      <p className="text-xs font-semibold text-slate-500 mb-2 uppercase">Force a structurally documented institutional response.</p>
      <ul className="list-disc pl-6 mb-5 text-sm space-y-1 text-slate-800">
        <li>Generate a formal, strictly professional outreach memorandum integrating the mapped procedural failures alongside established institutional policy gaps.</li>
        <li>Address all correspondence intentionally to executive legal signatories or high-level administrators rather than deflective IT troubleshooting staff.</li>
        <li>Demand immediate operational clarity regarding vendor disparate impact assessments and the exact frequency of institutional fairness audits.</li>
        <li>Preserve timestamped communication logs to systematically escalate ignored inquiries to superseding government boards or public oversight committees.</li>
        <li><em>Example: A coalition bypasses school administration IT departments by delivering documented tracking anomalies directly to the district’s Chief Legal Officer.</em></li>
      </ul>

      <div className="print-page-break mb-8" />

      {/* Step 6 */}
      <h3 className="text-base font-bold text-slate-900 mt-5 mb-1 flex items-center gap-2">
        <span className="bg-slate-900 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">6</span>
        Propose Improvements
      </h3>
      <p className="text-xs font-semibold text-slate-500 mb-2 uppercase">Formulate highly realistic, actionable procedural bounds.</p>
      <ul className="list-disc pl-6 mb-5 text-sm space-y-1 text-slate-800">
        <li>Draft highly restricted regulatory proposals explicitly targeting how the institution applies the software rather than attempting to rewrite vendor source code.</li>
        <li>Mandate the implementation of conspicuous public disclosure notifications guaranteeing active user awareness regarding algorithmic evaluations.</li>
        <li>Designate a standardized, unpenalized operational pathway allowing any user to seamlessly contest a system-generated anomaly with a human auditor.</li>
        <li>Require the organization to insert hardcoded "human-in-the-loop" safeguards preventing the machine from executing irreversible final denials.</li>
        <li><em>Example: Organizers demand university policy require a professor to manually authenticate any zero-grade automatically generated by the plagiarism software before it impacts GPA.</em></li>
      </ul>

      {/* Step 7 */}
      <h3 className="text-base font-bold text-slate-900 mt-5 mb-1 flex items-center gap-2">
        <span className="bg-slate-900 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">7</span>
        Sustain & Scale
      </h3>
      <p className="text-xs font-semibold text-slate-500 mb-2 uppercase">Institutionalize community oversight indefinitely.</p>
      <ul className="list-disc pl-6 mb-8 text-sm space-y-1 text-slate-800">
        <li>Secure administrative commitments to establish recurring, transparent public progress metrics tracking the efficacy of the newly installed human safeguards.</li>
        <li>Negotiate the formal integration of affected local stakeholders onto permanent institutional software procurement review boards.</li>
        <li>Publish the completed campaign methodology and successful policy addendums physically transferring the operational blueprint to surrounding jurisdictions.</li>
        <li>Transition focus toward targeting contiguous algorithms deployed within the infrastructure utilizing the identical analytical pressure framework.</li>
        <li><em>Example: Following a system rollback, students petition to formally amend the student senate charter specifying continuous algorithmic monitoring powers.</em></li>
      </ul>

      {/* CASE SCENARIOS */}
      <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-slate-200 pb-1">Implementation Scenarios</h2>
      
      <div className="mb-4">
        <h4 className="font-bold text-sm mb-1">Case A: Vendor-Supplied HR Filtering Mechanisms</h4>
        <ul className="list-disc pl-6 text-sm space-y-1 text-slate-800">
          <li><strong>Problem:</strong> A corporate HR algorithm disproportionately rejects entry-level job candidates requiring specialized scheduling or physical reporting accommodations.</li>
          <li><strong>Action:</strong> Advocates map the integration, submit paired application profiles deliberately testing physical constraints, and route the mapped discrepancies directly to the conglomerate’s legal officers.</li>
          <li><strong>Evidence:</strong> Time-stamped application datasets proving immediate, automated rejection pathways triggered solely by localized disability accommodation flags.</li>
          <li><strong>Outcome:</strong> The conglomerate instantly suspends the automated screening module invoking massive undocumented liability, instituting an immediate reversion procedure prioritizing manual HR candidate processing.</li>
        </ul>
      </div>

      <div className="mb-8">
        <h4 className="font-bold text-sm mb-1">Case B: Municipal Algorithmic Infrastructure</h4>
        <ul className="list-disc pl-6 text-sm space-y-1 text-slate-800">
          <li><strong>Problem:</strong> A municipal housing-assistance AI chatbot algorithm systematically drops connection instances for residents utilizing colloquial slang or non-native phrasing.</li>
          <li><strong>Action:</strong> Community delegates force a public mapping demonstration isolating grammar thresholds, cross-referencing the technical failure explicitly against guaranteed civic accessibility rules.</li>
          <li><strong>Evidence:</strong> Aggregated digital transcript logs demonstrating the natural language processor structurally evaluates rigid grammatical compliance rather than contextual necessity causing endless failure loops.</li>
          <li><strong>Outcome:</strong> The city hardcodes a bypassing software trigger instantly routing municipal applicants to specialized human translators following two consecutive conversational bot failures.</li>
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* IMPLEMENTATION TIMELINE */}
        <div>
          <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-slate-200 pb-1">Timeline</h2>
          
          <h4 className="font-bold text-sm mb-1 text-slate-700">30 Days: System Isolation</h4>
          <ul className="list-disc pl-4 mb-3 text-xs space-y-1 text-slate-800 ml-2">
            <li>Finalize exact system parameters and secure target vendor specifications.</li>
            <li>Compile anomalous disparate user datasets into the authoritative System Brief.</li>
          </ul>

          <h4 className="font-bold text-sm mb-1 text-slate-700">60 Days: Structural Escalation</h4>
          <ul className="list-disc pl-4 mb-3 text-xs space-y-1 text-slate-800 ml-2">
            <li>Execute the regulatory cross-reference auditing establishing policy violations.</li>
            <li>Deploy targeted executive outreach demanding structured administrative responses.</li>
          </ul>

          <h4 className="font-bold text-sm mb-1 text-slate-700">90 Days: Entrenchment</h4>
          <ul className="list-disc pl-4 mb-3 text-xs space-y-1 text-slate-800 ml-2">
            <li>Force scheduled engagement meetings demanding immediate localized overrides.</li>
            <li>Formalize agreed-upon procedural safeguards directly into permanent organizational policy.</li>
          </ul>
        </div>

        {/* TOOLS & TEMPLATES */}
        <div>
          <h2 className="text-lg font-bold mb-3 uppercase tracking-wide border-b border-slate-200 pb-1">Execution Tools</h2>
          
          <h4 className="font-bold text-sm mb-1 text-slate-700">Executive Outreach Structure</h4>
          <ul className="list-disc pl-4 mb-3 text-xs space-y-1 text-slate-800 ml-2">
            <li>Specify the deployed algorithmic mechanism generating the mapped outcome anomalies.</li>
            <li>Link discrepancies explicitly to violations of established institutional regulations.</li>
            <li>Demand formal disclosure of vendor reliability audits and immediately available manual bypass pathways.</li>
          </ul>

          <h4 className="font-bold text-sm mb-1 text-slate-700">Technical Diagnostic Bounds</h4>
          <ul className="list-disc pl-4 mb-3 text-xs space-y-1 text-slate-800 ml-2">
            <li>Input Analysis: Exactly what behavioral data is scraped?</li>
            <li>Process Logic: How is data rigidly evaluated against benchmarks?</li>
            <li>Output Execution: Does a human or machine trigger final approval?</li>
          </ul>

          <h4 className="font-bold text-sm mb-1 text-slate-700">Proposal Requirements</h4>
          <ul className="list-disc pl-4 mb-3 text-xs space-y-1 text-slate-800 ml-2">
            <li>Require permanent human-in-the-loop validation triggers.</li>
            <li>Enforce conspicuous public disclosure of active algorithmic tracking.</li>
            <li>Establish unpenalized digital dispute channels.</li>
          </ul>
        </div>
      </div>

    </div>
  );
}
