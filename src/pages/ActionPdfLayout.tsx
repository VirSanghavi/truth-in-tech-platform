import React from "react";

export default function ActionPdfLayout() {
  return (
    <div className="hidden print:block bg-white text-black p-10 max-w-4xl mx-auto" style={{ fontFamily: "Arial, sans-serif", color: "#1e293b" }}>
      
      {/* TITLE PAGE / HEADER */}
      <div className="border-b-2 border-slate-800 pb-4 mb-8">
        <div className="text-3xl font-black tracking-tighter uppercase mb-1">TruthInTech Framework</div>
        <div className="text-sm font-bold tracking-widest text-slate-500 uppercase">
          A Practical Guide to Algorithmic Accountability
        </div>
      </div>

      {/* EXECUTIVE SUMMARY */}
      <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b border-slate-200 pb-1 text-slate-900">Executive Summary</h2>
      <ul className="list-disc pl-6 mb-10 text-sm space-y-2 text-slate-800">
        <li>Automated decision systems are increasingly used to shape access to opportunities, but traditional oversight processes often struggle to keep up with their rapid deployment.</li>
        <li>As organizations continue to adopt algorithmic tools, it is helpful to establish local approaches for understanding and reviewing these systems in practice.</li>
        <li>Relying solely on broad policy changes may not address immediate concerns; taking localized, thoughtful action is a practical way to encourage transparency today.</li>
        <li>This framework is designed to help community members and students comfortably map, review, and discuss these systems, turning awareness into structured, informed engagement.</li>
      </ul>

      {/* CORE FRAMEWORK */}
      <h2 className="text-xl font-bold mb-4 uppercase tracking-wide border-b border-slate-200 pb-1 text-slate-900">Core Action Framework</h2>
      
      {/* Step 1 */}
      <h3 className="text-base font-bold text-slate-900 mt-6 mb-1 flex items-center gap-2">
        <span className="bg-slate-800 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">1</span>
        System Mapping
      </h3>
      <ul className="list-disc pl-6 mb-6 text-sm space-y-2 text-slate-800">
        <li>Begin by identifying an automated system in your environment that regularly influences outcomes, such as access to information, opportunities, or services, focusing on systems with clear user interaction.</li>
        <li>Take time to define what the system does and where it appears within a larger process, noting how and when decisions become visible to users.</li>
        <li>Consider which organization or institution is responsible for the system, including who manages or oversees its use.</li>
        <li>Observe how people interact with the system in practice, paying attention to patterns in outputs such as recommendations, rankings, or filtering decisions.</li>
        <li>Look for any indication of human involvement, such as review processes or opportunities to challenge decisions.</li>
        <li><em>Example: A user examines a job application platform that screens candidates before review and notes how different inputs appear to shape outcomes.</em></li>
      </ul>

      {/* Step 2 */}
      <h3 className="text-base font-bold text-slate-900 mt-6 mb-1 flex items-center gap-2">
        <span className="bg-slate-800 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">2</span>
        Impact Assessment
      </h3>
      <ul className="list-disc pl-6 mb-6 text-sm space-y-2 text-slate-800">
        <li>Try gathering clear, structured feedback from different people who regularly interact with the system to see if their experiences vary meaningfully.</li>
        <li>Aim to review these experiences by considering basic fairness, how easy the system is to navigate, whether it acts consistently, and if its results are easy to understand.</li>
        <li>It is helpful to note any predictable patterns where certain groups or individuals appear to receive unexpected or disproportionate outcomes compared to the baseline.</li>
        <li>Consider compiling a few documented examples that show a typical result alongside an unusual one, which can help illustrate where the system might be struggling.</li>
        <li><em>Example: A group reviews a scheduling algorithm and notes it frequently drops shifts for employees indicating limited availability, creating an unintended disparity.</em></li>
      </ul>

      {/* Step 3 */}
      <h3 className="text-base font-bold text-slate-900 mt-6 mb-1 flex items-center gap-2">
        <span className="bg-slate-800 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">3</span>
        System Translation
      </h3>
      <ul className="list-disc pl-6 mb-6 text-sm space-y-2 text-slate-800">
        <li>Try breaking down the system into three basic parts: the information it takes in (Inputs), how it evaluates that data (Process), and the final result it produces (Outputs).</li>
        <li>Focus on explaining the logic simply, describing what parameters the tool seems to prioritize without worrying about the overly technical code behind it.</li>
        <li>Outline the exact nature of the final notification or decision given to the user, tracking how that output affects their next steps in the real world.</li>
        <li>Consider sketching a basic flowchart to visually explain how data moves from user submission to the final automated conclusion.</li>
        <li><em>Example: Students map a digital hall pass system, noting it takes location data (Input), compares it against set time limits (Process), and issues automatic detentions (Output).</em></li>
      </ul>

      {/* Step 4 */}
      <h3 className="text-base font-bold text-slate-900 mt-6 mb-1 flex items-center gap-2">
        <span className="bg-slate-800 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">4</span>
        Governance Analysis
      </h3>
      <ul className="list-disc pl-6 mb-6 text-sm space-y-2 text-slate-800">
        <li>Review your institution’s existing handbooks, terms of service, or privacy guidelines to see what policies currently apply to fairness and due process.</li>
        <li>Compare these existing rules against how the automated system actually functions, looking for places where the technology might unintentionally bypass guaranteed procedures.</li>
        <li>See if you can identify which specific administrative office or committee is meant to oversee the process that the software is now handling.</li>
        <li>It can be very effective to note exactly where a promised human review step appears to have been removed by the introduction of the digital tool.</li>
        <li><em>Example: Researchers review an automated housing screener and realize it routinely rejects applications before a city-mandated human caseworker reviews them.</em></li>
      </ul>

      {/* Step 5 */}
      <h3 className="text-base font-bold text-slate-900 mt-6 mb-1 flex items-center gap-2">
        <span className="bg-slate-800 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">5</span>
        Stakeholder Engagement
      </h3>
      <ul className="list-disc pl-6 mb-6 text-sm space-y-2 text-slate-800">
        <li>Draft a professional, clear message summarizing the patterns and policy gaps you’ve observed, keeping the tone collaborative rather than adversarial.</li>
        <li>Aim to direct your findings to the specific administrators or decision-makers who have the authority to review the system's impact.</li>
        <li>Consider respectfully asking if there have been any internal audits regarding the tool's fairness or if there are established processes for users to appeal automated decisions.</li>
        <li>It is helpful to keep a record of these communications, which can be useful if you need to follow up or present your findings to a larger committee later.</li>
        <li><em>Example: A community group shares their timeline of observed chatbot errors directly with the city’s digital services director, asking for a constructive review meeting.</em></li>
      </ul>

      <div className="print-page-break mb-8" />

      {/* Step 6 */}
      <h3 className="text-base font-bold text-slate-900 mt-6 mb-1 flex items-center gap-2">
        <span className="bg-slate-800 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">6</span>
        Propose Improvements
      </h3>
      <ul className="list-disc pl-6 mb-6 text-sm space-y-2 text-slate-800">
        <li>Focus on suggesting practical, realistic adjustments to how the institution uses the tool, rather than asking them to completely rebuild the vendor’s software.</li>
        <li>You might suggest adding a simple, public notification so users clearly understand when an automated system is evaluating them.</li>
        <li>Consider proposing a standard, easy-to-find process where users can request a human to double-check a confusing or incorrect automated decision.</li>
        <li>It is often very successful to recommend that the organization schedule periodic check-ins to review whether the system is functioning fairly for everyone.</li>
        <li><em>Example: A student council suggests a helpful rule ensuring any zero-grade assigned by external plagiarism software must be manually confirmed by the professor before entering the gradebook.</em></li>
      </ul>

      {/* Step 7 */}
      <h3 className="text-base font-bold text-slate-900 mt-6 mb-1 flex items-center gap-2">
        <span className="bg-slate-800 text-white w-5 h-5 flex items-center justify-center rounded-sm text-xs">7</span>
        Sustain & Scale
      </h3>
      <ul className="list-disc pl-6 mb-10 text-sm space-y-2 text-slate-800">
        <li>Once an improvement is agreed upon, consider asking the institution how they plan to measure and share the success of that change over time.</li>
        <li>Explore whether students or community members can be included in ongoing advisory groups that review future technology purchases.</li>
        <li>It is helpful to summarize the steps your group took and share them with others who might want to replicate your success in their own environments.</li>
        <li>With the process established, aim to apply this same thoughtful approach to other automated systems operating in your community.</li>
        <li><em>Example: Following a successful dialogue, advocates integrate a standing "Digital Tools Review" segment into the regular agenda of the local student senate.</em></li>
      </ul>

      {/* CASE SCENARIOS */}
      <h2 className="text-xl font-bold mb-4 uppercase tracking-wide border-b border-slate-200 pb-1 text-slate-900">Implementation Scenarios</h2>
      
      <div className="mb-6">
        <h4 className="font-bold text-base mb-2 text-slate-800">Case A: Evaluating an HR Filtering Tool</h4>
        <ul className="list-disc pl-6 text-sm space-y-2 text-slate-800">
          <li><strong>The Issue:</strong> A corporate hiring platform appears to disproportionately filter out well-qualified applicants who list specific schedule accommodations.</li>
          <li><strong>Application:</strong> Advocates take time to map the system, thoughtfully submitting varied application profiles to carefully document the difference in automated responses.</li>
          <li><strong>Observation:</strong> They compile clear evidence showing applications with specific scheduling constraints are routinely rejected before human review.</li>
          <li><strong>Result:</strong> Approaching the HR director collaboratively, they successfully encourage the company to pause the automated filter and revisit its sorting logic to ensure fairness.</li>
        </ul>
      </div>

      <div className="mb-10">
        <h4 className="font-bold text-base mb-2 text-slate-800">Case B: Municipal Algorithmic Infrastructure</h4>
        <ul className="list-disc pl-6 text-sm space-y-2 text-slate-800">
          <li><strong>The Issue:</strong> A city's housing-assistance chatbot frequently misunderstands phrases utilized by non-native speakers, resulting in dropped sessions.</li>
          <li><strong>Application:</strong> Community delegates record several interactions with the bot, mapping exactly where the natural language processing breaks down.</li>
          <li><strong>Observation:</strong> They politely document the conversational failure loops and cross-reference them with the city’s established commitment to accessible public services.</li>
          <li><strong>Result:</strong> After sharing these findings, the city implements a helpful bypass that automatically routes users to a human assistant after two failed bot interactions.</li>
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-10 mb-8">
        {/* IMPLEMENTATION TIMELINE */}
        <div>
          <h2 className="text-xl font-bold mb-4 uppercase tracking-wide border-b border-slate-200 pb-1 text-slate-900">Timeline</h2>
          
          <h4 className="font-bold text-sm mb-2 text-slate-800">30 Days</h4>
          <ul className="list-disc pl-4 mb-4 text-sm space-y-2 text-slate-700 ml-2">
            <li>Focus on identifying the specific automated system and gathering foundational information about how it operates and who oversees it.</li>
            <li>Aim to collect and organize preliminary user experiences to see if any clear outcome patterns emerge.</li>
          </ul>

          <h4 className="font-bold text-sm mb-2 text-slate-800">60 Days</h4>
          <ul className="list-disc pl-4 mb-4 text-sm space-y-2 text-slate-700 ml-2">
            <li>Review institutional policies to understand where the system might be conflicting with established rules or guidelines.</li>
            <li>Draft and send a structured, professional communication to the appropriate administrators outlining your observations.</li>
          </ul>

          <h4 className="font-bold text-sm mb-2 text-slate-800">90 Days</h4>
          <ul className="list-disc pl-4 mb-4 text-sm space-y-2 text-slate-700 ml-2">
            <li>Prepare to discuss your findings in meetings, prioritizing clear, realistic suggestions for improving the system’s use.</li>
            <li>Follow up to encourage the organization to formalize these improvements into their standard operating procedures.</li>
          </ul>
        </div>

        {/* TOOLS & TEMPLATES */}
        <div>
          <h2 className="text-xl font-bold mb-4 uppercase tracking-wide border-b border-slate-200 pb-1 text-slate-900">Execution Tools</h2>
          
          <h4 className="font-bold text-sm mb-2 text-slate-800">Outreach Structure</h4>
          <ul className="list-disc pl-4 mb-4 text-sm space-y-2 text-slate-700 ml-2">
            <li>Clearly state which automated system you are inquiring about and mention the specific impact patterns you’ve observed.</li>
            <li>Note any existing institutional policies that aim to ensure fairness or transparency in these processes.</li>
            <li>Respectfully request a brief meeting or ask for more information regarding how the organization reviews the system's accuracy.</li>
          </ul>

          <h4 className="font-bold text-sm mb-2 text-slate-800">Evaluation Criteria</h4>
          <ul className="list-disc pl-4 mb-4 text-sm space-y-2 text-slate-700 ml-2">
            <li>Identify the data inputs: What information does the system ask the user for?</li>
            <li>Consider the processing logic: How does the system seem to weigh or evaluate that information?</li>
            <li>Note the output: What is the final decision or notification sent to the user?</li>
            <li>Assess clarity: Is it easy for the user to understand why they received that specific outcome?</li>
          </ul>

          <h4 className="font-bold text-sm mb-2 text-slate-800">Proposal Guidelines</h4>
          <ul className="list-disc pl-4 mb-4 text-sm space-y-2 text-slate-700 ml-2">
            <li>Recommend adding clear human review steps for any major automated decisions.</li>
            <li>Suggest ensuring all users receive a notification when their data is being processed automatically.</li>
            <li>Propose easy-to-use channels where users can ask questions or appeal confusing system outputs.</li>
          </ul>
        </div>
      </div>

    </div>
  );
}
