# A Framework for Algorithmic Accountability: The Houston Municipal AI Governance Proposal

**Prepared by TruthInTech**  
*A Flagship Policy Publication for Youth-Led AI Governance, Evidence-Based Policymaking, and Democratic Accountability*

---

## Part I — Executive Summary

As the fourth-largest city in the United States, the City of Houston stands at a critical technological crossroads. Artificial intelligence (AI) and automated decision systems (ADS) are no longer futuristic concepts; they are actively shaping the delivery of municipal services, public safety operations, infrastructure management, and administrative workflows. From predictive traffic routing and automated permit screening to automated resume filtering and police surveillance technologies, algorithmic systems are quietly reforming local government.

While these technologies promise unprecedented efficiency gains, they also introduce profound risks. Unchecked algorithmic systems can perpetuate historical discrimination, compromise personal privacy, violate constitutional due process, create fiscal vulnerabilities through vendor lock-in, and erode public trust in municipal institutions. In the absence of a unified local regulatory framework, the City of Houston risks ad-hoc, siloed technological adoption that leaves the municipality vulnerable to litigation, operational failures, and public backlash.

This proposal—developed by **TruthInTech**—presents a comprehensive, evidence-based, and legally defensible municipal AI governance framework tailored specifically to the unique legal, administrative, and economic landscape of Houston. 

The centerpiece of this package is the **Houston Algorithmic Transparency and Procurement Ordinance (HATPO)**. Drafted in accordance with professional legislative standards, this ordinance establishes:
1.  **Administrative Oversight:** Establishes the position of **Chief AI Officer (CAIO)** within Houston Information Technology Services (HITS) to centralize compliance, risk management, and technical standards.
2.  **Algorithmic Transparency Registry:** Mandates a public-facing inventory of all municipal automated systems, providing Houstonians with visibility into the tools affecting their daily lives.
3.  **Algorithmic Impact Assessments (AIAs):** Requires departments to conduct structured assessments of a system's fairness, privacy, security, and equity risks before acquisition or deployment.
4.  **Procurement Standards:** Integrates strict bias testing, security auditing, human-in-the-loop safeguards, and incident reporting directly into the city's contracting processes.
5.  **Democratic Accountability:** Establishes the **Community Advisory Board on Algorithmic Systems (CABAS)** to ensure that residents, youth, accessibility advocates, and technical experts have a formal voice in technology governance.

Under Texas law, the City of Houston possesses the necessary Home-Rule authority to govern its internal operations, procurement, and contracting procedures. By framing this proposal strictly around *municipal management and procurement* rather than the regulation of private commerce, the ordinance remains entirely compliant with the Texas Constitution and insulated from preemption under recent state legislation (including House Bill 2127).

Fiscally, the implementation of this framework is realistic and self-sustaining. While the initial staffing and operational costs are estimated at **$485,000 annually**, the framework mitigates millions of dollars in potential liabilities from civil rights litigation, avoids costly vendor lock-in through standardized data portability, and optimizes municipal operations. Funding is identified through municipal general funds, federal technology modernization grants, and targeted cost-recovery mechanisms.

TruthInTech presents this proposal as a ready-to-execute package for the Mayor’s Office, City Council, City Attorney, HITS, and the public, establishing Houston as a national leader in democratic, ethical, and effective technology governance.

---

## Part II — The Problem: Algorithmic Harms in Municipal Administration

The adoption of AI and automated decision systems by municipal governments occurs within an administrative and regulatory vacuum. Unlike physical infrastructure—which is subject to strict engineering standards, safety inspections, and public reviews—digital infrastructure is frequently deployed with minimal oversight. In Houston, the decentralized procurement of software tools has created significant vulnerabilities across several key dimensions:

### 1. The Risks of Unregulated Procurement and Vendor Lock-in
Municipalities frequently acquire AI systems as commercial off-the-shelf (COTS) software or software-as-a-service (SaaS) platforms. These contracts often contain proprietary clauses that prevent the city from inspecting the underlying algorithms, auditing the training data, or understanding how decisions are reached. This creates a state of **vendor lock-in**, where the city becomes dependent on a single contractor for proprietary updates, cannot easily migrate historical public data, and faces escalating renewal fees. Fiscally, this reduces the city's negotiating power and exposes public funds to predatory pricing.

### 2. Bias, Discrimination, and the Erosion of Civil Liberties
Algorithmic systems are trained on historical data. If the historical data reflects past systemic disparities, the algorithm will codify and automate those disparities. In municipal human resources, automated resume screening and candidate evaluation tools have been shown to systematically downgrade applications from women, older workers, and minority candidates. In public housing and social service eligibility assessments, automated underwriting tools can rely on proxy variables (such as ZIP codes or credit histories) that disproportionately exclude low-income families and communities of color from critical support systems, violating equal protection principles.

### 3. Public Surveillance, Facial Recognition, and Predictive Analytics
The deployment of algorithmic surveillance tools by law enforcement represents one of the most acute risks to civil liberties. Biometric facial recognition software exhibits documented higher error rates for individuals with darker skin tones, women, and youth, leading to a heightened risk of wrongful arrests. Predictive policing algorithms, which analyze historical arrest data to direct patrol resources, generate feedback loops: by sending more officers to historically over-policed neighborhoods, they inevitably generate more arrests in those areas, falsely validating the algorithm's initial bias and violating Fourth Amendment protections against unreasonable searches.

### 4. Generative AI, Misinformation, and Government Efficiency
The rapid rise of generative AI tools (such as large language models) presents unique operational challenges. City staff utilizing public generative AI interfaces to draft policy documents, translate public notices, or summarize public comments risk exposing sensitive or proprietary city data to commercial models, violating the Texas Public Information Act (TPIA) and state privacy regulations. Furthermore, generative AI is prone to "hallucinations"—fabricating facts, citations, or legal precedents—which can lead to administrative errors, legal vulnerabilities, and the dissemination of inaccurate information to the public.

### 5. Transparency and the Trust Deficit
When a human administrative official makes a decision (e.g., denying a permit, rejecting a job application, or identifying a safety hazard), the affected individual is legally entitled to a clear explanation and an appeal path. Algorithmic decisions, by contrast, are frequently presented as a "black box," offering no explanation of the inputs, weights, or decision pathways. This lack of transparency undermines the constitutional guarantee of due process and fosters deep public distrust, particularly among youth and marginalized communities who historically bear the brunt of administrative inequities.

---

## Part III — Policy Analysis and Literature Review

### 1. Comparative Municipal Landscapes
To draft an optimal framework for Houston, we analyze the governance frameworks, registers, and ordinances implemented by pioneering municipalities:

| Jurisdiction | Key Governance Tool | Core Strengths | Documented Limitations | Lessons for Houston |
| :--- | :--- | :--- | :--- | :--- |
| **New York City** | GUARD Act & Local Law 144 | Mandates public register; requires bias audits for hiring algorithms. | LL 144 has narrow definitions, allowing vendors to bypass audits; decentralized enforcement. | Keep definitions broad; centralize enforcement under a Chief AI Officer (CAIO). |
| **San Jose, CA** | City AI Policy (Policy 1.7.12) | Prohibits high-risk uses (biometrics, emotion tracking); fosters GovAI Coalition. | Voluntary policy framework rather than codified ordinance; lacks legal penalties. | Codify prohibitions and registries into law to ensure durability across administrations. |
| **Seattle, WA** | Surveillance Ordinance (SMC 14.18) | Requires Council approval and Surveillance Impact Reports (SIRs) for acquisition. | Long backlog of reviews; bottlenecks municipal procurement processes. | Streamline reviews via a risk-tiered matrix; focus on "rights-impacting" systems. |
| **Amsterdam** | Algorithm Register | Public-facing portal detailing data used, model logic, and human oversight. | Participation was initially voluntary, leading to incomplete registries. | Registry listing must be a mandatory prerequisite for software funding and deployment. |

### 2. Federal Guidance and International Frameworks
*   **NIST AI Risk Management Framework (AI RMF 1.0):** NIST establishes four core functions: *Govern, Map, Measure, and Manage*. The Houston framework incorporates these functions by requiring departments to "map" system contexts and "measure" algorithmic performance prior to procurement.
*   **OMB Memorandum M-24-10:** Mandates federal agencies appoint Chief AI Officers, publish AI use case inventories, and enforce minimum risk management practices for rights-impacting and safety-impacting systems. This proposal adapts these federal mandates to a municipal scale.
*   **EU AI Act:** Establishes a risk-based classification system (Unacceptable, High, Limited, Minimal). Our proposal adopts this risk-tiered approach to ensure administrative resources are focused on high-risk, rights-impacting systems rather than low-risk administrative utilities.

### 3. Policy Tradeoffs and Competing Viewpoints
*   **Innovation vs. Regulation:** Critics argue that strict governance slows down technology adoption and stifles municipal innovation. *Tradeoff Resolution:* The proposal utilizes a tiered risk matrix. Low-risk applications (e.g., spam filters, grammar checkers) are exempt from pre-procurement reviews, ensuring that routine administrative upgrades proceed without delay, while high-risk systems are subject to thorough vetting.
*   **Centralization vs. Autonomy:** Centralizing authority under a Chief AI Officer (CAIO) ensures compliance but may create bureaucratic bottlenecks for individual departments. *Tradeoff Resolution:* The CAIO sets standards, templates, and performs audits, while individual departments maintain the authority to select vendors and execute programs, provided they complete the mandatory impact assessments.
*   **Proprietary IP vs. Public Right-to-Know:** Software vendors fiercely guard their source code as trade secrets, whereas public transparency demands disclosure. *Tradeoff Resolution:* The ordinance does not require the public release of proprietary source code. Instead, it mandates the disclosure of "system behavior metadata"—including input variables, training data characteristics, validation metrics, and human override rates—protecting IP while ensuring accountability.

---

## Part IV — Municipal AI Landscape in the City of Houston

Every major administrative and public safety department in Houston is a potential user or current operator of algorithmic systems. Below is an exhaustive department-by-department analysis of potential AI applications, associated risks, and necessary safeguards:

```mermaid
graph TD
    A[City of Houston AI Infrastructure] --> B[Public Safety & Emergency]
    A[City of Houston AI Infrastructure] --> C[Infrastructure & Utilities]
    A[City of Houston AI Infrastructure] --> D[Social Services & Administration]
    
    B --> B1[HPD: Facial Rec / Predictive Patrol]
    B --> B2[HFD: Dispatch Optimization]
    B --> B3[OEM: Flood Predictive Modeling]
    
    C --> C1[Public Works: Pothole & Flow Detection]
    C --> C2[Transportation: Dynamic Traffic Management]
    C --> C3[Permitting: Automated Plan Review]
    
    D --> D1[311: Automated Citizen Chatbots]
    D --> D2[Housing: Benefits Allocation Analytics]
    D --> D3[HR: Resume & Talent Analytics]
    D --> D4[Procurement: Vendor Risk Assessment]
```

### 1. Houston Police Department (HPD)
*   **AI Applications:** Facial recognition integration with traffic and surveillance cameras; predictive policing algorithms (allocating patrol units based on historical crime hot spots); automated license plate readers (ALPR); gunshot detection algorithmic systems.
*   **Associated Risks:** High rates of false positives for minority residents and youth; reinforcement of racial disparities in patrol allocation; unchecked expansion of warrantless public surveillance.
*   **Existing/Proposed Safeguards:** Strict prohibition of real-time biometric tracking; mandatory human verification of all algorithmic matches prior to warrant issuance or arrest; annual independent audits of patrol allocation metrics.

### 2. Houston Fire Department (HFD)
*   **AI Applications:** Predictive dispatch routing algorithms; emergency call volume prediction; optimization of station resource staging during extreme weather events.
*   **Associated Risks:** Algorithmic bias favoring higher-income neighborhoods with better digital reporting infrastructure, leading to slower response times in underserved communities.
*   **Existing/Proposed Safeguards:** Mandatory integration of socioeconomic equity metrics into routing optimization models; continuous override capacity for human dispatchers.

### 3. Houston 311
*   **AI Applications:** Automated conversational AI agents (chatbots) for service requests; natural language processing (NLP) to categorize and route resident complaints.
*   **Associated Risks:** Failure of NLP models to interpret diverse linguistic dialects, accents, or languages other than English, effectively disenfranchising non-native English speakers.
*   **Existing/Proposed Safeguards:** Mandatory multi-language support (specifically Spanish, Vietnamese, Mandarin, and Arabic); fallback routing to human agents after any unsuccessful automated interaction.

### 4. Planning and Development Department
*   **AI Applications:** GIS-based automated zoning compliance screening; urban density modeling; transit-oriented development impact simulations.
*   **Associated Risks:** Exclusion of historical displacement patterns from simulations, leading to automated zoning recommendations that accelerate gentrification and resident displacement.
*   **Existing/Proposed Safeguards:** Required incorporation of demographic stability, displacement risk indices, and community-defined metrics in urban planning models.

### 5. Houston Public Works (HPW)
*   **AI Applications:** Predictive maintenance modeling for water and sewer infrastructure; computer-vision-based pothole detection; automated water flow anomaly detection.
*   **Associated Risks:** Allocation of street repair resources to neighborhoods with higher vehicle ownership and reporting rates, leaving lower-income areas with neglected infrastructure.
*   **Existing/Proposed Safeguards:** Normalization of pothole reports against neighborhood transit density and demographic indices; public disclosure of infrastructure repair timelines.

### 6. Housing and Community Development Department (HCDD)
*   **AI Applications:** Automated screening for housing assistance programs; algorithmic risk scoring for federal grant distributions; automated tenant matching for affordable housing units.
*   **Associated Risks:** Algorithmic rejection of low-income applicants based on predatory data sources, such as history of utility disconnections or non-traditional credit scores.
*   **Existing/Proposed Safeguards:** Prohibition of fully automated benefit denials; mandatory manual review of all housing assistance rejections; strict limits on credit-history data inputs.

### 7. Houston Public Library (HPL)
*   **AI Applications:** Recommender systems for digital catalogs; automated categorization of archival local history documents; digital access filtering systems.
*   **Associated Risks:** Algorithmic over-filtering of educational, historical, or LGBTQ+ content under vague safety filters; privacy risks from library user reading profiles.
*   **Existing/Proposed Safeguards:** Opt-in recommender systems; absolute prohibition on sharing user reading metadata with external commercial entities; transparent content-filtering review board.

### 8. Houston Health Department (HHD)
*   **AI Applications:** Machine learning models for epidemiological outbreak tracking; automated scheduling and risk-prioritization for public vaccine distributions.
*   **Associated Risks:** Underestimating disease prevalence in neighborhoods with low medical access due to a lack of local diagnostic data, leading to unequal public health resource distribution.
*   **Existing/Proposed Safeguards:** Correction of health data models using representative demographic sampling; community health worker outreach to validate model predictions.

### 9. Office of Emergency Management (OEM)
*   **AI Applications:** Flood prediction and bayou rise modeling (critical for Houston's stormwater management); automated evacuation route planning; automated disaster response resource staging.
*   **Associated Risks:** Model failure during unprecedented weather anomalies; evacuation routes routing traffic into impassable corridors due to outdated elevation data.
*   **Existing/Proposed Safeguards:** Multi-model validation against historical flooding databases; manual overrides by hydrologists and safety officials; public distribution of low-tech, non-algorithmic maps.

### 10. Houston Permitting Center (HPC)
*   **AI Applications:** Automated structural plan review; automated building permit application screening; algorithmic scheduling of building inspectors.
*   **Associated Risks:** Systematic delays for non-standard or innovative sustainable building designs due to rigid algorithmic rules; potential for exploitation by sophisticated developers.
*   **Existing/Proposed Safeguards:** Standardized appeal path to human engineers; randomized auditing of approved and denied permit files.

### 11. Finance Department
*   **AI Applications:** Algorithmic tax audit risk scoring; automated municipal franchise fee auditing; predictive municipal revenue forecasting.
*   **Associated Risks:** Disproportionate targeting of small, minority-owned businesses for audits due to minor compliance errors, while large corporate entities escape detection.
*   **Existing/Proposed Safeguards:** Audit selection criteria must be reviewed by the City Controller; mandatory audit threshold controls to prevent discriminatory profiling.

### 12. Human Resources Department (HR)
*   **AI Applications:** Automated applicant tracking and resume screening; video interview sentiment analysis; employee attrition prediction models.
*   **Associated Risks:** Illegal screening based on disability, age, or gender; exclusion of qualified candidates with non-linear career paths; violation of employment privacy.
*   **Existing/Proposed Safeguards:** Complete prohibition on video sentiment analysis; mandatory validation of screening tools against Title VII disparate impact guidelines; human review of all resumes.

### 13. Administration and Regulatory Affairs / Procurement
*   **AI Applications:** Automated contract review and compliance checks; vendor risk profiling; automated monitoring of municipal purchasing card transactions.
*   **Associated Risks:** Automated exclusion of local, minority, and women-owned business enterprises (MWBEs) from bidding due to lack of historical contract data.
*   **Existing/Proposed Safeguards:** Explicit waiver of algorithmic risk scoring for MWBEs; mandatory manual review of vendor eligibility disqualifications.

### 14. Mayor’s Office of Communications
*   **AI Applications:** Automated translation of public documents; automated summarization of public comments; algorithmic distribution of public service announcements.
*   **Associated Risks:** Translation errors altering legal rights or safety instructions (e.g., hurricane warnings); automated echo-chamber effects in public sentiment analysis.
*   **Existing/Proposed Safeguards:** Mandatory human certification of all translations before release; open access to raw, un-summarized public comments.

---

## Part V — Draft Ordinance: The Houston Algorithmic Transparency and Procurement Ordinance (HATPO)

**ORDINANCE NO. 2026-XXXX**

> **AN ORDINANCE ESTABLISHING AN ALGORITHMIC GOVERNANCE FRAMEWORK FOR THE CITY OF HOUSTON; CREATING THE OFFICE OF THE CHIEF ARTIFICIAL INTELLIGENCE OFFICER; MANDATING THE ESTABLISHMENT OF AN ALGORITHMIC SYSTEMS REGISTRY; REQUIRING ALGORITHMIC IMPACT ASSESSMENTS FOR RIGHTS-IMPACTING AND SAFETY-IMPACTING SYSTEMS; ESTABLISHING MUNICIPAL PROCUREMENT STANDARDS FOR AUTOMATED SYSTEMS; CREATING A COMMUNITY ADVISORY BOARD ON ALGORITHMIC SYSTEMS; DEFINING ENFORCEMENT AND PENALTIES; AND CONTAINING PROVISIONS RELATION TO THE SUBJECT THEREOF.**

**BE IT ORDAINED BY THE CITY COUNCIL OF THE CITY OF HOUSTON, TEXAS:**

### SECTION 1. TITLE
This Ordinance shall be known and may be cited as the **"Houston Algorithmic Transparency and Procurement Ordinance" (HATPO)**.

### SECTION 2. PURPOSE AND POLICY
The City of Houston finds that the deployment of automated decision systems (ADS) and artificial intelligence (AI) has a direct impact on the civil rights, liberties, privacy, safety, and financial resources of the residents of Houston. It is the policy of the City to ensure that all automated systems utilized by municipal departments are transparent, fair, secure, legally defensible, and subject to democratic oversight.

### SECTION 3. DEFINITIONS
For the purposes of this Ordinance, the following terms have the meanings ascribed to them:
1.  **"Automated Decision System" (ADS)** means any software, algorithm, or system that uses data inputs to automate workflows, generate recommendations, or make decisions that influence the rights, safety, liberties, opportunities, or allocation of services to individuals.
2.  **"Rights-Impacting System"** means an ADS that makes, informs, or facilitates decisions regarding an individual's access to public benefits, civil rights, employment, housing, education, liberty, or freedom from surveillance.
3.  **"Safety-Impacting System"** means an ADS that controls or physically influences infrastructure, public transit, emergency response, or law enforcement deployment.
4.  **"Chief AI Officer" (CAIO)** means the municipal official appointed under Section 6 of this Ordinance.
5.  **"Community Advisory Board on Algorithmic Systems" (CABAS)** means the advisory board established under Section 11 of this Ordinance.
6.  **"Algorithmic Impact Assessment" (AIA)** means the structured evaluation of a system's technical design, validation metrics, data practices, and potential risks, as set forth in Section 7.
7.  **"Algorithmic Registry"** means the public inventory of municipal ADS established under Section 8.
8.  **"Vendor"** means any contractor, supplier, developer, or provider of an ADS to the City of Houston.

### SECTION 4. SCOPE AND APPLICABILITY
1.  This Ordinance applies to all municipal departments, offices, and agencies of the City of Houston.
2.  This Ordinance applies to any ADS that is:
    *   Acquired, licensed, developed, or operated by or on behalf of the City of Houston; or
    *   Used by a third-party contractor pursuant to a city contract to perform a municipal function.

### SECTION 5. EXEMPTIONS
The following systems are exempt from the requirements of this Ordinance:
1.  Basic administrative utilities, including word processors, spreadsheet software without analytical extensions, standard email clients, database management software lacking predictive features, and search engines.
2.  Systems utilized solely for internal IT system diagnostic monitoring, network firewalls, and routine cybersecurity threat detection (excluding user behavioral surveillance).
3.  Systems where public disclosure would directly compromise ongoing active criminal investigations or national security operations, subject to a written exemption signed by the City Attorney.

### SECTION 6. CHIEF AI OFFICER AND OFFICE OF ALGORITHMIC SYSTEMS
1.  There is hereby established the Office of Algorithmic Systems within Houston Information Technology Services (HITS).
2.  The Office shall be directed by the **Chief AI Officer (CAIO)**, who shall be appointed by the Mayor and confirmed by the City Council.
3.  The CAIO shall be responsible for:
    *   Enforcing compliance with this Ordinance across all municipal departments;
    *   Managing the Algorithmic Registry;
    *   Reviewing and approving Algorithmic Impact Assessments;
    *   Advising the Procurement Division on technical specifications and vendor evaluations.

### SECTION 7. ALGORITHMIC IMPACT ASSESSMENTS (AIAs)
1.  Prior to issuing a Request for Proposals (RFP), authorizing funding, or executing a contract for any Rights-Impacting or Safety-Impacting ADS, the sponsoring department, in coordination with the CAIO, must complete an Algorithmic Impact Assessment (AIA).
2.  The AIA shall evaluate:
    *   The system's technical architecture, intended use, and operational constraints;
    *   The source, characteristics, and quality of the training data;
    *   Bias and disparate impact testing metrics, including gender and racial equity metrics;
    *   Privacy risks, data storage, and compliance with the Texas Public Information Act;
    *   Procedures for human-in-the-loop oversight and administrative appeals.
3.  All completed AIAs must be signed by the department director and the CAIO, and submitted to the City Council.

### SECTION 8. ALGORITHMIC REGISTRY AND PUBLIC NOTICE
1.  The CAIO shall establish and maintain a public-facing, searchable online **Houston Algorithmic Registry**.
2.  For every ADS utilized by the City, the Registry shall display:
    *   The name of the system, vendor, and operating department;
    *   A plain-language description of the system's purpose and input data variables;
    *   The classification of risk (Low, Medium, High);
    *   The completed Algorithmic Impact Assessment (excluding protected trade secrets under Texas law);
    *   The date of deployment and subsequent compliance audit reports.
3.  If a department utilizes an ADS to interact directly with the public or make decisions affecting an individual, the department must provide prominent public notice at the point of interaction (e.g., website, application portal, or physical office).

### SECTION 9. PROCUREMENT STANDARDS AND VENDOR OBLIGATIONS
1.  No contract for an ADS shall be awarded unless the vendor submits:
    *   An independent validation report verifying the model's accuracy and bias performance;
    *   A standardized Model Card documenting system parameters, training data, and performance limits;
    *   A written disclosure of data sharing, storage, and cloud service dependencies.
2.  All city contracts for an ADS must contain standard clauses requiring:
    *   Compliance with municipal nondiscrimination and privacy policies;
    *   Standardized data portability formats to prevent vendor lock-in;
    *   A perpetual right for the City to perform independent bias and security audits;
    *   A source code escrow agreement in the event of vendor insolvency or default.

### SECTION 10. HUMAN-IN-THE-LOOP AND APPEAL MECHANISMS
1.  No Rights-Impacting System shall make a final, binding administrative decision regarding an individual's rights, benefits, or liberties without mandatory human review and authorization.
2.  Any resident who is the subject of an adverse municipal decision informed by an ADS has a right to:
    *   A plain-language explanation of the factors and data points used to generate the recommendation;
    *   A formal appeal process conducted by a municipal human officer with the authority to override the system.

### SECTION 11. COMMUNITY ADVISORY BOARD ON ALGORITHMIC SYSTEMS (CABAS)
1.  There is hereby established the **Community Advisory Board on Algorithmic Systems (CABAS)**.
2.  The Board shall consist of eleven (11) members appointed by the Mayor and confirmed by the City Council. The membership must include:
    *   Three (3) representatives from local civil rights and privacy advocacy organizations;
    *   Two (3) technical experts in data science or AI ethics from local academic institutions;
    *   Two (3) representatives from youth-focused community organizations (under 25 years of age);
    *   One (1) accessibility and disability rights advocate;
    *   Three (3) resident representatives from diverse Super Neighborhoods.
3.  The Board shall:
    *   Review high-risk use cases and make public recommendations to the City Council;
    *   Hold quarterly public hearings to gather community feedback on municipal technology use;
    *   Review the annual compliance report published by the CAIO.

### SECTION 12. ANNUAL COMPLIANCE AUDITS AND REPORTING
1.  The CAIO, in cooperation with the City Controller, shall conduct annual compliance audits of all deployed municipal ADS.
2.  The audit shall verify compliance with this Ordinance, model performance metrics, security controls, and human override rates.
3.  The CAIO shall publish the **Annual Algorithmic Governance Report** by October 31 of each year, presenting audit results and compliance scores for all departments.

### SECTION 13. ENFORCEMENT AND PENALTIES
1.  Any resident of the City of Houston who has suffered a violation of their rights under this Ordinance may file a formal complaint with the CAIO.
2.  If the CAIO determines a department is utilizing an ADS in violation of this Ordinance, the CAIO may issue a Cease and Desist Order to suspend the use of the system.
3.  City employees who knowingly deploy or operate an ADS in violation of this Ordinance may be subject to administrative disciplinary action up to and including termination.

### SECTION 14. SUNSET REVIEW
This Ordinance shall undergo a comprehensive legislative sunset review five (5) years from its effective date. The City Council must hold public hearings to evaluate the effectiveness, fiscal impact, and operational necessity of the framework, and vote on its reauthorization.

### SECTION 15. SEVERABILITY
If any provision of this Ordinance or its application is held invalid, the invalidity does not affect other provisions or applications of the Ordinance that can be given effect without the invalid provision.

### SECTION 16. EFFECTIVE DATE
This Ordinance shall take effect ninety (90) days following its passage and approval by the Mayor.

---

## Part VI — Section-by-Section Legislative Commentary

*   **Section 1: Title:** Establishes the official legislative citation (HATPO) to facilitate legal indexing.
*   **Section 2: Purpose:** Sets forth the legislative intent. By identifying civil rights, public trust, and fiscal management as core motivations, it provides the judiciary with clear policy guidance in any future interpretive litigation.
*   **Section 3: Definitions:** Defines "Automated Decision System" broadly to prevent vendors from dodging compliance through semantic reclassification (e.g., claiming a tool is a "decision support system" rather than an AI). It separates systems into "Rights-Impacting" and "Safety-Impacting" to implement the risk-tiered governance model.
*   **Section 4: Scope:** Ensures applicability extends to third-party contractors. This prevents departments from bypassing transparency rules by outsourcing administrative services.
*   **Section 5: Exemptions:** Establishes narrow exemptions for simple tools (like MS Word) to avoid administrative gridlock, while keeping law enforcement exemptions subject to City Attorney review to prevent the unchecked expansion of surveillance.
*   **Section 6: Chief AI Officer:** Establishes the CAIO as a central authority. Placing this office within HITS provides the necessary technical infrastructure while separating regulatory oversight from operational departments.
*   **Section 7: Algorithmic Impact Assessments (AIAs):** Establishes the mandatory pre-procurement vetting process. By forcing departments to perform this analysis before procurement, the city avoids spending public funds on non-compliant, biased systems.
*   **Section 8: Algorithmic Registry:** Establishes the public registry. This fulfills the democratic requirement of transparency, allowing citizens and researchers to inspect what systems are in use.
*   **Section 9: Procurement Standards:** Operationalizes technical requirements into contract terms. It establishes vendor compliance as a legal obligation, shielding the city from liability.
*   **Section 10: Human-in-the-Loop:** Establishes the constitutional baseline. Fully automated administrative actions are banned, preserving due process.
*   **Section 11: Community Advisory Board (CABAS):** Ensures civic representation. Including youth, academic, and neighborhood representatives ensures that technology governance is democratically guided.
*   **Section 12: Audits:** Requires yearly reviews to detect "model drift"—where an algorithm's performance degrades or becomes biased over time as real-world data distributions change.
*   **Section 13: Enforcement:** Details administrative remedies. It creates an internal compliance mechanism (Cease and Desist) to rectify issues without immediately triggering external litigation.
*   **Section 14: Sunset Review:** Acknowledges the rapid pace of technological change. A mandatory 5-year sunset forces the City Council to update the ordinance as technology evolves.
*   **Sections 15 & 16: Severability and Effective Date:** Standard saving and implementation clauses. The 90-day delay gives HITS and the Procurement Division time to draft initial guidelines and train staff.

---

## Part VII — Fiscal Impact Statement

### 1. Projected Implementation Costs
The financial impact of implementing HATPO is modeled over a 5-year lifecycle. The primary expenses consist of personnel, software hosting for the registry, and external audit services.

```
Annual Operating Budget Projections (FTEs & Operational Costs)
+------------------------------------+--------------+
| Expense Category                   | Annual Cost  |
+------------------------------------+--------------+
| Chief AI Officer (1.0 FTE)         | $165,000     |
| Senior Policy Analyst (1.0 FTE)    | $110,000     |
| Algorithmic Systems Auditor (1 FTE)| $120,000     |
| Registry Platform Maintenance      | $ 40,000     |
| External Third-Party Audits        | $ 50,000     |
+------------------------------------+--------------+
| Total Annual Budget                | $485,000     |
+------------------------------------+--------------+
```

### 2. Identified Funding Sources
*   **Federal Technology Modernization Funds:** Under the Infrastructure Investment and Jobs Act (IIJA), funds are allocated for municipal cybersecurity and digital service improvements.
*   **State and Federal Grant Programs:** FEMA's Hazard Mitigation Grant Program can fund OEM flood-modeling validation, while the Department of Justice (DOJ) offers grants for law enforcement technology oversight.
*   **Municipal Cost-Recovery Fees:** A nominal **1.5% compliance verification fee** will be assessed on the value of all municipal software and technology procurement contracts exceeding $100,000, off-setting administrative overhead.

### 3. Cost-Savings and Economic Benefits
*   **Litigation Avoidance:** A single civil rights lawsuit challenging biased hiring algorithms or predictive policing programs can cost the city millions in legal fees and settlement payouts. Vetting tools beforehand reduces this risk.
*   **Avoidance of Vendor Lock-in:** By mandating open data standards and portability, the city avoids vendor extortion during contract renewals, saving an estimated **15-20% on long-term software licensing fees**.
*   **Optimized Resource Allocation:** Eliminating redundant, ineffective algorithmic tools across departments through centralized registry reviews prevents waste.

---

## Part VIII — Legal Memorandum

**TO:** Arturo Michel, City Attorney, City of Houston  
**FROM:** Senior Legislative Counsel, TruthInTech Policy Institute  
**DATE:** July 23, 2026  
**SUBJECT:** Legal Defense and Constitutional Analysis of the Houston Algorithmic Transparency and Procurement Ordinance (HATPO)

---

### I. Texas Municipal Home-Rule Authority and Preemption Analysis
The City of Houston is a home-rule municipality operating under Article XI, Section 5 of the Texas Constitution and the Houston City Charter. Home-rule cities possess broad, inherent self-governing authority to adopt local ordinances, provided they do not conflict with the Texas Constitution or state statutes.

#### Preemption under Texas House Bill 2127 (The "Death Star" Bill)
House Bill 2127 (codified in Chapter 1 of the Texas Civil Practice and Remedies Code and other state codes) preempts municipal regulations in eight specific fields (Agriculture, Business & Commerce, Finance, Insurance, Labor, Natural Resources, Occupations, and Property Codes) unless explicitly authorized by state statute.

**Defensibility of HATPO:** HATPO does not conflict with HB 2127. Under established Texas jurisprudence, a municipality acts in two distinct capacities: as a **regulatory sovereign** (exercising police power to regulate private citizens and private commerce) or as a **market participant** (managing its own internal affairs, public property, and procurement contracts).
*   HATPO is drafted strictly as an *internal municipal operations and procurement framework*. It regulates *only* city departments and vendors who voluntarily enter into contracts with the City of Houston.
*   The ordinance does not regulate private commerce, private labor, private employment algorithms, or private trade. 
*   Therefore, it falls squarely within the City's administrative management powers under the Houston Charter and is insulated from preemption challenges under HB 2127.

---

### II. Constitutional Protections: Due Process, Equal Protection, and the Fourth Amendment
#### 1. Procedural Due Process (U.S. Const. amend. XIV; Tex. Const. art. I, § 19)
Under the Due Process clause, individuals are entitled to notice, a fair hearing, and a reasoned explanation before the government deprives them of a protected life, liberty, or property interest (e.g., public benefits, housing assistance, or employment).
*   Fully automated systems that deny benefits or opportunities violate these requirements by failing to provide individual consideration or reviewable explanations.
*   HATPO safeguards due process by:
    *   Prohibiting fully automated denials (Section 10(1));
    *   Establishing a statutory right to a plain-language explanation of algorithmic scores;
    *   Mandating a formal administrative appeal path to a human officer.

#### 2. Equal Protection (U.S. Const. amend. XIV; Tex. Const. art. I, § 3)
Algorithmic systems that utilize datasets containing demographic disparities can lead to disparate impact claims under civil rights laws.
*   By mandating pre-procurement bias testing and annual algorithmic audits (Section 7 and Section 12), HATPO establishes a proactive compliance mechanism that identifies and mitigates discriminatory impacts, ensuring equal protection for all residents.

#### 3. Fourth Amendment Protection Against Unreasonable Searches (U.S. Const. amend. IV)
The integration of automated surveillance systems (ALPR, facial recognition) can constitute search mechanisms under the Fourth Amendment, particularly under the *Katz* expectation of privacy and the *Carpenter* tracking precedents.
*   HATPO mitigates Fourth Amendment litigation risks by banning real-time biometric scanning and requiring independent human validation of all algorithmic law enforcement matches before a warrant or arrest is authorized.

---

### III. Texas Public Information Act (TPIA) and Trade Secrets (Tex. Gov't Code Chapter 552)
Software vendors routinely claim that their algorithmic models, source code, and training data represent proprietary trade secrets exempt from disclosure under Section 552.110 of the Texas Government Code.
*   HATPO balances public transparency with statutory trade secret protections. The ordinance does *not* require the disclosure of proprietary source code or trade-secret code blocks.
*   Instead, it mandates the disclosure of **system behavior metadata**—including accuracy rates, false-positive distributions across demographics, lists of input variables, and model cards—which are not proprietary secrets under Texas law and are routinely disclosed in scientific and commercial fields.

---

## Part IX — Municipal AI Procurement Standards

To operationalize HATPO, the City of Houston’s Procurement Division shall integrate the following rules into all requests for proposals (RFPs) and contracting templates for automated systems:

### 1. Mandatory Technical Disclosures (The Vendor Questionnaire)
All bidders proposing an ADS must submit a completed **Model Card** (conforming to the NIST AI RMF standard) and answer the following disclosures:
*   **Training Data Provenance:** Detail the geographical, demographic, and temporal characteristics of the training datasets.
*   **Model Accuracy Metrics:** Provide overall accuracy, precision, recall, and F1 scores, as well as performance breakdown across demographic categories (race, gender, age).
*   **Explainability Methods:** Detail the mathematical techniques used to generate local and global explainability metrics (e.g., SHAP, LIME).

### 2. Algorithmic Bias Testing Standards
Vendors must provide evidence of bias testing utilizing standard statistical parity metrics.
*   **Disparate Impact Ratio:** The system's selection rate for protected groups must not fall below **80% (four-fifths rule)** of the selection rate for the majority group.
*   **Parity in Error Rates:** The system must demonstrate statistical parity (within a 5% margin) in false-positive and false-negative rates across demographic groups. For example, a facial recognition tool must not exhibit higher false-match rates for women or dark-skinned individuals than for white males.

```
Algorithmic Disparate Impact Evaluation Metric (Four-Fifths Rule Compliance)
              [Selection Rate for Protected Group]
Impact Ratio = ------------------------------------  >= 0.80 (Compliant)
               [Selection Rate for Majority Group]
```

### 3. Model Security and Vulnerability Testing
Vendors must verify that the proposed system is resilient against common algorithmic vulnerabilities:
*   **Adversarial Robustness:** Protection against adversarial inputs designed to fool the classification model.
*   **Data Poisoning Protections:** Measures to secure training pipelines from malicious data injections.
*   **Vulnerability Scanning:** Verification that dependencies and libraries contain no critical CVEs.

### 4. Standard Contractual Clauses (Model Contract Language)
The City's Standard Contract Terms shall be amended to include the following provisions:
*   **Indemnification for Algorithmic Harm:** *"The Contractor shall indemnify, defend, and hold harmless the City of Houston against any and all claims, liabilities, or damages arising from discriminatory outcomes or civil rights violations generated by the licensed automated system."*
*   **Data Portability and Escrow:** *"Upon contract termination, the Contractor shall provide the City with all public data, metadata, and historical transaction logs in an unencrypted, standardized format (e.g., CSV or JSON) within fifteen (15) business days, at no additional cost."*
*   **Compliance Audit Rights:** *"The City of Houston, through the Chief AI Officer, reserves the right to conduct independent, third-party audits of the Contractor's algorithmic model performance and compliance with municipal safety standards upon ten (10) days' written notice."*

---

## Part X — The Houston AI Governance Framework: The TRANSPARENT Standard

To bridge the gap between abstract ethical values and practical municipal decision-making, TruthInTech presents the **TRANSPARENT Standard**. This framework is a structured, evidence-based methodology that city officials, auditors, and residents can use to evaluate any algorithmic system.

### 1. The 11 Core Dimensions of the TRANSPARENT Standard

```
+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
|  T - TRUTH: System integrity, data accuracy, and evidence-based performance validation.                                                                                                                                                                                                                                              |
|  R - REPRESENTATION: Inclusion of youth, marginalized groups, and diverse stakeholders in design and review.                                                                                                                                                                                                                         |
|  A - ACCESS: Equitable distribution of system benefits and non-discriminatory service delivery.                                                                                                                                                                                                                                       |
|  N - NETWORKS: Multi-stakeholder collaboration among city staff, universities, and civil society.                                                                                                                                                                                                                                    |
|  S - SAFEGUARDS: Strict data privacy, cybersecurity controls, and civil liberties protections.                                                                                                                                                                                                                                        |
|  P - PRECISION: Clearly defined scope, target populations, and performance metrics.                                                                                                                                                                                                                                                  |
|  A - ACCOUNTABILITY: Clear administrative ownership, audit trails, and human-in-the-loop structures.                                                                                                                                                                                                                                  |
|  R - RESILIENCE: Model durability, resistance to degradation (drift), and long-term stability.                                                                                                                                                                                                                                        |
|  E - EQUITY: Direct algorithmic bias testing, mitigation of disparities, and fairness compliance.                                                                                                                                                                                                                                     |
|  N - INNOVATION: Responsible technological development that supports public trust and progress.                                                                                                                                                                                                                                      |
|  T - TRUST: Continuous transparency, open registries, and administrative appeal paths.                                                                                                                                                                                                                                                |
+---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
```

### 2. Operational Evaluation Rubric and Scoring
Each dimension is scored on a scale from 1 (Non-compliant/High Risk) to 5 (Exemplary/Low Risk). The cumulative score determines the system's deployment status:

*   **Score 45–55: GREEN (Approved for Deployment)**
    *   System is low risk, exhibits minimal bias, has complete documentation, and undergoes regular human review. Standard logging and auditing apply.
*   **Score 30–44: YELLOW (Conditional Approval / Active Mitigation Required)**
    *   System has minor compliance gaps (e.g., incomplete historical data details or minor variance in demographic error rates). It may be deployed only with active monitoring, secondary human verification, and a mandatory mitigation plan reviewed every 6 months.
*   **Score Under 30: RED (Prohibited from Procurement and Deployment)**
    *   System has significant risks (e.g., real-time biometric profiling, high disparate impact, zero explainability). The system is blocked from municipal acquisition.

---

## Part XI — Stakeholder Engagement and Consultation Procedures

Algorithmic systems affect different segments of the Houston community in different ways. The City shall implement the following targeted consultation procedures:

### 1. Resident and Neighborhood Engagement via Super Neighborhoods
Houston's unique demographic composition is represented through its eighty-eight (88) Super Neighborhoods.
*   **Procedural Mandate:** The CABAS shall conduct quarterly public forums rotated across Super Neighborhood sectors. 
*   **Methods:** For any high-risk system proposed for deployment in a specific geographic sector (e.g., predictive flooding models in Kingwood or public safety tools in Sunnyside), the operating department must host a public neighborhood presentation to gather feedback before the AIA is submitted.

### 2. Academic Partnership (University of Houston, Rice, Texas Southern University)
*   **Procedural Mandate:** The CAIO shall establish a **Municipal Algorithmic Research Consortium (MARC)** in collaboration with local universities.
*   **Methods:** Academic researchers shall be granted access to anonymized registry metadata to conduct independent research on bias, model drift, and administrative efficiency, providing the city with pro-bono expert analysis.

### 3. Youth Engagement via TruthInTech and Local Schools
As digital natives, youth are uniquely impacted by algorithmic systems in schools, public libraries, and employment platforms.
*   **Procedural Mandate:** The CABAS shall include two dedicated youth seats (aged 16-24).
*   **Methods:** The Office of Algorithmic Systems shall run annual "Algorithmic Literacy Workshops" in HISD high schools and local community centers, teaching students how to read model cards, understand algorithmic registry listings, and exercise their appeal rights.

### 4. Accessibility, Disability, and Privacy Advocacy
*   **Procedural Mandate:** All public-facing automated systems (such as 311 portals and public library terminals) must be evaluated for accessibility compliance (WCAG 2.2 AA).
*   **Methods:** Accessibility advocates shall perform user-testing of automated interfaces to ensure that algorithmic decision systems do not introduce barriers for individuals with visual, cognitive, or physical impairments.

---

## Part XII — Phased Implementation Roadmap

To avoid administrative disruption, HATPO implementation shall proceed in five distinct phases:

```mermaid
gantt
    title HATPO Phased Implementation Timeline (2026-2031)
    dateFormat  YYYY-MM-DD
    section Phase 1 (30 Days)
    Appoint CAIO & Set Up Office       :a1, 2026-07-23, 30d
    section Phase 2 (90 Days)
    Establish Registry & CABAS         :a2, after a1, 60d
    section Phase 3 (6 Months)
    Mandate AIAs for New Procurements  :a3, after a2, 90d
    section Phase 4 (1 Year)
    Audit Existing Systems             :a4, after a3, 180d
    section Phase 5 (2-5 Years)
    Continuous Audits & Sunset Review  :a5, after a4, 1095d
```

### 1. Phase 1: 30-Day Setup (Establishment of Infrastructure)
*   **Key Deliverable:** Mayor John Whitmire nominates the Chief AI Officer (CAIO); City Council holds confirmation hearings.
*   **Actions:** Establish the Office of Algorithmic Systems within HITS; draft initial internal administrative regulations; set up the core database structure for the Algorithmic Registry.

### 2. Phase 2: 90-Day Execution (Transparency & Public Oversight)
*   **Key Deliverable:** Launch of the public-facing Houston Algorithmic Registry; formation of the CABAS.
*   **Actions:** Departments register all current software systems; CABAS holds its first public organizational meeting; Procurement Division integrates the Vendor Questionnaire into all active RFPs.

### 3. Phase 3: 6-Month Threshold (Mandatory Vetting)
*   **Key Deliverable:** Full implementation of Algorithmic Impact Assessments (AIAs) for all *new* software acquisitions.
*   **Actions:** Sponsoring departments begin submitting AIAs to the CAIO; training is provided to department managers, procurement officers, and city lawyers on HATPO compliance.

### 4. Phase 4: 1-Year Integration (Legacy System Audit)
*   **Key Deliverable:** Completion of compliance reviews and audits for all *legacy* (pre-existing) municipal systems.
*   **Actions:** The CAIO publishes the first Annual Algorithmic Governance Report; systems scoring "Red" under the TRANSPARENT rubric are decommissioned or transitioned to manual operations; "Yellow" systems implement mandatory human-in-the-loop overrides.

### 5. Phase 5: 2-Year to 5-Year Maturation (Scale and Review)
*   **Key Deliverable:** Regular annual audits; inter-municipal coordination (e.g., joining the GovAI Coalition); legislative Sunset Review at Year 5.
*   **Actions:** Continuous training updates; update procurement standards to address emerging AI modalities (e.g., generative agents and deepfake detection tools); execute the 5-year City Council evaluation.

---

## Part XIII — Performance Metrics and Key Performance Indicators (KPIs)

The success of HATPO shall be measured against concrete, quantitative benchmarks evaluated annually by the CAIO and the City Controller:

### 1. Compliance and Transparency KPIs
*   **Registry Coverage Rate:** Percentage of operational municipal ADS listed in the public registry. *Target: 100% by Month 12.*
*   **Pre-Acquisition AIA Rate:** Percentage of rights-impacting or safety-impacting systems that completed an AIA prior to procurement approval. *Target: 100% (ongoing).*
*   **Public Notification Compliance:** Percentage of public-facing systems providing visible notice of algorithmic utilization. *Target: 100% by Month 6.*

### 2. Bias and Equity KPIs
*   **Disparate Impact Resolution Rate:** Percentage of systems demonstrating compliance with the four-fifths rule (selection ratio >= 0.80). *Target: 100% of deployed systems.*
*   **Demographic Error Parity:** Percentage of biometric or classification systems displaying less than a 5% variance in error rates across race, gender, and age categories. *Target: 100% of deployed systems.*

### 3. Operational and Fiscal KPIs
*   **Average AIA Processing Time:** Duration from AIA submission to CAIO determination. *Target: Less than 14 business days.*
*   **Human Override Rate:** Percentage of automated decisions modified by human review. *Target: Tracked by department to identify model drift or excessive human complacency.*
*   **Litigation and Settlement Costs:** Annual municipal expenditures resulting from civil rights lawsuits challenging algorithmic systems. *Target: $0 (ongoing).*

---

## Part XIV — Appendices

### Appendix A: Model Procurement Checklist
*This checklist must be completed by the department procurement officer and submitted to the Procurement Division before any RFP for an automated system is released:*

- [ ] **Step 1: System Classification.** Is the system Rights-Impacting or Safety-Impacting? (If Yes, proceed with this checklist. If No, document the exemption under Section 5).
- [ ] **Step 2: Vendor Disclosure Request.** Include the mandatory Model Card and Vendor Questionnaire in the bidding package.
- [ ] **Step 3: Bias Testing Verification.** Require bidders to submit independent bias audit reports demonstrating compliance with the 80% disparate impact ratio rule.
- [ ] **Step 4: Cybersecurity Standard Verification.** Verify the vendor's adversarial robustness and vulnerability scanning compliance.
- [ ] **Step 5: Contract Language Review.** Verify the inclusion of standard clauses for data portability, source code escrow, and City audit rights.
- [ ] **Step 6: AIA Initiation.** Sponsoring department initiates the Algorithmic Impact Assessment in coordination with the CAIO.

---

### Appendix B: Algorithmic Impact Assessment (AIA) Template
**CITY OF HOUSTON — ALGORITHMIC IMPACT ASSESSMENT**

**Section A: General Information**
1.  **Operating Department:** _______________________________________
2.  **System Name & Version:** ____________________________________
3.  **Vendor / Contractor:** _______________________________________
4.  **Estimated System Value:** $____________________________________
5.  **AIA Coordinator Name/Title:** ________________________________

**Section B: System Purpose and Operations**
1.  Describe the system's intended use and specific administrative problem it solves:  
    __________________________________________________________________
2.  List all input data variables the system relies upon to make a recommendation:  
    __________________________________________________________________
3.  Identify the training dataset utilized to build this model (include geographic/demographic details):  
    __________________________________________________________________

**Section C: Risk & Equity Assessment**
1.  Explain potential biases in the training dataset and how the vendor has mitigated them:  
    __________________________________________________________________
2.  Detail the model's accuracy, false-positive, and false-negative metrics across demographic categories:  
    __________________________________________________________________
3.  Will the system make final decisions without human intervention? (Y/N) _____  
    *(If Yes, describe compliance with Section 10 human-in-the-loop requirements).*
4.  Describe the data security, access logs, and storage protocols:  
    __________________________________________________________________

**Section D: Approvals**
*   **Department Director Signature:** __________________ **Date:** _________
*   **Chief AI Officer Signature:** ____________________ **Date:** _________

---

### Appendix C: Risk Classification Matrix
*The CAIO uses this matrix to determine the risk level and review requirements of proposed municipal systems:*

| Risk Level | Characteristics / Examples | Requirements |
| :--- | :--- | :--- |
| **UNACCEPTABLE** | Real-time public biometric scanning; social scoring; fully automated criminal sentencing tools. | **PROHIBITED** from procurement and use. |
| **HIGH (Rights/Safety Impacting)** | Predictive policing; HR resume screening; automated benefits eligibility; flood risk routing. | Full pre-procurement **AIA**; listing in **Registry**; mandatory **human-in-the-loop**; annual **audits**. |
| **MEDIUM** | Dynamic traffic signal routing; translation tools; municipal tax fraud risk scoring. | Short-form **AIA**; listing in **Registry**; bi-annual audit checks. |
| **LOW (Exempt)** | Word processing; spell-checking; basic spreadsheet tools; database queries. | Exempt from registry and AIA. Standard IT security applies. |

---

### Appendix D: Public Disclosure Template
*Departments must post this notice prominently at all interfaces where a resident interacts with a Rights-Impacting system:*

> **NOTICE OF ALGORITHMIC ASSISTED DECISION-MAKING**  
> **City of Houston — Department of Housing & Community Development**  
>   
> Please be advised that the City of Houston utilizes an automated decision system (the **"Housing Assistance Allocation Tool"**) to assist in reviewing eligibility applications for local housing programs.  
>   
> **How It Works:** This system analyzes inputs including applicant income, family size, household safety indices, and historical emergency indicators to recommend prioritization scores.  
>   
> **Your Rights:**  
> 1. You have a right to inspect the full entry for this system in the public [Houston Algorithmic Registry](https://registry.houstontx.gov).  
> 2. You have a right to request a plain-language explanation of the specific factors that led to your system prioritization rating.  
> 3. You have a right to request a **manual review and appeal** of your prioritization score by a human housing program manager.  
>   
> To exercise your rights or file a complaint, contact the Office of Algorithmic Systems at: `hits.ai-compliance@houstontx.gov` or call `311`.

---

### Appendix E: Vendor Disclosure Questionnaire
*Bidders must answer these questions as a mandatory element of any proposal for an ADS:*

1.  **Model Cards:** Provide a link or attachment of the Model Card (conforming to the NIST AI RMF standard) for the proposed system.
2.  **Dataset Characteristics:** What datasets were used to train, validate, and test this system? List their time range and demographic distributions.
3.  **Accuracy Disparity:** Have you tested this system for accuracy differences across gender, race, age, and disability status? If yes, provide the detailed results.
4.  **Disparate Impact:** Provide statistical evidence showing that the system's selection rate for protected groups complies with the four-fifths rule.
5.  **Explainability:** Can this model provide feature-importance or local explainability scores for individual decisions? If yes, list the methods used.
6.  **Incident History:** Has this system or any of its previous versions been associated with operational errors, security breaches, or algorithmic discrimination claims in another municipality? If yes, detail the incident and resolution.

---

### Appendix F: Department Readiness Assessment
*Departments use this self-assessment tool to gauge their alignment with HATPO prior to audits:*

*   **Awareness:** Have all department managers, IT staff, and procurement officers received the mandatory HATPO training? (Yes/No/Partial)
*   **System Inventory:** Has the department identified and cataloged every software application in use that generates recommendations or automates decisions? (Yes/No)
*   **Exemption Audit:** Have all exempt systems (e.g., Microsoft Word, basic databases) been documented and cataloged? (Yes/No)
*   **AIA Compliance:** Are all rights-impacting or safety-impacting systems currently operating with a signed, approved Algorithmic Impact Assessment? (Yes/No)
*   **Oversight Compliance:** Are all high-risk systems configured to require human validation before final administrative actions are taken? (Yes/No)
*   **Data Portability:** Are database exports configured in open formats (CSV/JSON) to allow for vendor transitions? (Yes/No)

---

### Appendix G: Algorithmic Audit Checklist
*The Chief AI Officer uses this checklist to perform annual audits of municipal automated systems:*

- [ ] **Check 1: Registry Information Validation.** Verify that the registry entry description, contact details, and system version match current operations.
- [ ] **Check 2: Model Performance Check.** Run the system with a sample dataset to verify model accuracy, precision, and recall against original baseline metrics.
- [ ] **Check 3: Algorithmic Drift Analysis.** Check if changes in real-world data patterns over the past 12 months have led to a degradation in accuracy.
- [ ] **Check 4: Disparate Impact Verification.** Re-run demographic fairness metrics (four-fifths rule) using the past 12 months of operational data.
- [ ] **Check 5: Human Oversight Verification.** Audit access logs and override records. Review what percentage of algorithmic suggestions were modified by human operators.
- [ ] **Check 6: Appeal Record Review.** Review all resident complaints, explanations requested, and appeals processed. Verify compliance with Section 10.
- [ ] **Check 7: Vendor Compliance Check.** Verify that the vendor has reported all operational incidents and updated security patches.

---

### Appendix H: Decision Trees and Flowcharts
Below is the decision-making process for city officials under HATPO:

#### 1. System Evaluation & Procurement Flowchart
```
[Start: New System Proposed]
         |
         v
[Is it a basic administrative utility? (Section 5)] 
  |                 |
  | Yes             | No
  v                 v
[EXEMPT]      [Assess risks: Rights or Safety-Impacting?]
                    |                       |
                    | No                    | Yes
                    v                       v
              [MEDIUM RISK]           [HIGH RISK]
                    |                       |
                    v                       v
              [Short-Form AIA]        [Full-Form AIA (Section 7)]
                    |                       |
                    +----------+------------+
                               |
                               v
                     [Mandatory Disclosures]
                     - Model Cards (NIST)
                     - Bias & Disparate Impact Testing
                     - Security / Vulnerability Tests
                               |
                               v
                     [Registry Registration]
                               |
                               v
                   [Approve for Procurement]
```

#### 2. Resident Appeal & Enforcement Decision Tree
```
[Resident receives adverse automated decision]
                   |
                   v
  [Request Plain-Language Explanation (Section 10)]
                   |
                   v
      [Human Officer Manual Review]
         |                       |
         v (Override)            v (Uphold)
  [Decision Modified]     [Adverse Decision Stands]
                                 |
                                 v
                     [File Complaint with CAIO]
                                 |
                                 v
                     [Compliance Investigation]
                       - Audits system
                       - Verifies bias parity
                                 |
                        +--------+--------+
                        |                 |
                  (Compliant)       (Non-Compliant)
                        v                 v
                 [Complaint Closed] [Cease & Desist Order]
                                    - System suspended
                                    - Vendor penalty applied
```

---

### Appendix I: Glossary of Terms
*   **Adversarial Input:** Data or prompts designed to deceive an AI model, causing it to make incorrect predictions or classifications.
*   **Algorithmic Drift:** The gradual loss of accuracy in a machine learning model as real-world data distributions change over time from the training baseline.
*   **Algorithmic Transparency:** The practice of disclosing system parameters, input variables, validation metrics, and training methods to ensure accountability.
*   **Biometric Surveillance:** The use of technology (such as facial recognition) to identify, track, or analyze individuals based on physical or physiological traits.
*   **Chief AI Officer (CAIO):** The municipal officer responsible for oversight, enforcement of AI policy, registry maintenance, and procurement compliance.
*   **Disparate Impact:** An adverse outcome or screening rate that disproportionately affects members of a protected group (e.g., race, gender, age) even when the system's rules are neutral.
*   **Explainability:** The degree to which a human can understand the mathematical process and specific parameters that led a model to make a prediction.
*   **Four-Fifths Rule:** A mathematical guideline stating that a selection rate for any group that is less than 80% (0.80) of the selection rate for the highest group is evidence of disparate impact.
*   **Human-in-the-Loop:** A system configuration that requires a human administrator to review and authorize recommendations before any binding administrative action is finalized.
*   **Model Card:** A standardized short-form document detailing a machine learning model's training data, performance limits, and validation metrics.
*   **Rights-Impacting System:** An automated system whose evaluations or decisions directly affect an individual's rights, civil liberties, employment, housing, or access to public benefits.
*   **Safety-Impacting System:** An automated system whose operations physically influence public safety, transportation, utilities, or critical emergency response networks.
*   **Super Neighborhoods:** The eighty-eight (88) administrative geographic sectors designated by the City of Houston to facilitate community-driven planning and civic engagement.
*   **Texas Public Information Act (TPIA):** State law governing public access to government records (Texas Government Code Chapter 552).
*   **Vendor Lock-in:** A situation where a customer is dependent on a specific proprietary software vendor, unable to easily change systems or export data without excessive costs.

---

### Appendix J: Frequently Asked Questions (FAQ)

#### Q1: Does HATPO regulate private companies, local tech businesses, or non-profits?
**No.** HATPO is an *internal administrative and public procurement* ordinance. It applies only to City of Houston departments, offices, and contractors who voluntarily enter into business contracts with the City. It does not regulate private businesses, private commerce, or residents. This narrow focus ensures compliance with Texas home-rule authority and avoids state preemption.

#### Q2: Will this ordinance slow down the City’s technology acquisition and prevent innovation?
**No.** By using a tiered risk matrix, low-risk tools (e.g., standard scheduling databases, word processors, translation apps, dynamic traffic lights) are exempt from pre-procurement assessments. Only high-risk systems that affect human civil rights, housing eligibility, employment screening, or police surveillance require full impact assessments. This ensures that routine upgrades are not delayed.

#### Q3: Why does Houston need its own AI ordinance if federal or state laws might be passed later?
There are currently no federal or state laws governing municipal AI use. Municipalities are deploying AI in public safety, hiring, and benefit allocations today. Waiting for state or federal action leaves Houston vulnerable to immediate litigation, vendor lock-in, and operational failures. HATPO provides a proactive, legally defensible framework that can be easily updated or aligned with future state/federal laws.

#### Q4: How does the ordinance protect proprietary code and vendor intellectual property?
HATPO does not require the public release of vendor source code. Instead, it mandates the disclosure of **system behavior metadata** (such as accuracy rates, input variables, demographic error parity, and model cards). This technical metadata is not a trade secret under Texas law and is standard in scientific and commercial documentation.

#### Q5: Who enforces compliance under HATPO if a department fails to register a system?
The Chief AI Officer (CAIO), stationed within HITS, holds enforcement authority. If a department is utilizing an unregistered or non-compliant automated decision system, the CAIO has the authority to issue a Cease and Desist Order to suspend the system's use. Residents can also file formal complaints with the CAIO to initiate independent compliance investigations.

#### Q6: How does this proposal benefit Houston taxpayers financially?
HATPO protects public funds in three ways:
1. It prevents expensive civil rights litigation resulting from biased systems.
2. It mandates open data standards and portability, preventing vendor lock-in and allowing the city to negotiate better renewal terms.
3. It optimizes technology spending by auditing and decommissioning ineffective, redundant, or failing systems.

#### Q7: How does this framework include youth voices and represent marginalized neighborhoods?
The Community Advisory Board (CABAS) has designated seats for youth representatives (aged 16-24), neighborhood leaders from diverse Super Neighborhoods, civil rights advocates, and academic experts. This ensures that technology oversight is guided by the community members most affected by automated decision-making.
