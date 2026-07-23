# Rebuilt TruthInTech Curriculum: University Pathway (Undergrad / Grad)

**Theme:** Professional Policy Analysis & Legislative/Regulatory Design

---

## Lesson 1: Administrative Law and Automated Decision Systems (ADS)

### 1. Complete Instructor Overview

*   **Purpose:** Introduce students to the intersection of administrative law and automated decision systems (ADS) used by government agencies. Students analyze how automated eligibility determinations (for social services, employment, or housing) impact procedural due process under the 14th Amendment and learn how to audit administrative workflows for compliance.
*   **Educational Philosophy:** Professional executive policy research. Students approach technology from a public administration and legal compliance framework, evaluating the balance between state efficiency and individual rights.
*   **Why This Lesson Exists:** Public agencies are increasingly delegating administrative tasks to automated scoring tools. Vetting these systems exposes how software logic can bypass constitutional due process protections when design fails to provide transparency or human appeal paths.
*   **Connection to Previous Pathway:** Rebuilds high school advocacy concepts into advanced legal, regulatory, and public administration frameworks.
*   **Connection to Future Lesson:** Leads to Lesson 2 (Biometric Surveillance Law), transitioning from administrative benefit audits to public surveillance and constitutional searches.
*   **Expected Instructor Preparation:** Verify students have access to the local intranet or workspace to run the interactive compliance simulation. Prepare print/digital templates for the Mathews v. Eldridge balancing test audits.
*   **Common Classroom Challenges:** Students may struggle with the administrative law terminology (e.g., *arbitrary and capricious*, *colorable claim*). Keep legal terms anchored in concrete case scenarios (e.g., "The system cut off Bob's benefits without giving him a letter explaining why").
*   **Learning Science Rationale:** Case-method pedagogy. Grounding abstract administrative requirements (Mathews v. Eldridge three-prong test) in a historical system failure (Michigan MiDAS) anchors legal theory in empirical reality.

---

### 2. Complete Instructor Script

**Instructor:** "Welcome, colleagues! Today, we examine the legal foundations of automated public administration. Under the Fourteenth Amendment of the U.S. Constitution, no state may deprive any person of life, liberty, or property without **due process of law**. 

In administrative law, public benefits—such as unemployment insurance, food stamps, or housing vouchers—constitute protected property interests. This means that before a government agency can terminate or reduce these benefits, it must provide:
1.  Clear, written notice explaining the reasons.
2.  An opportunity for the affected individual to present their case.
3.  A reviewable decision by an impartial officer.

But what happens when an agency deploys an automated fraud detection algorithm, and that algorithm terminates benefits automatically based on a statistical matching score, without human caseworker review? 

As we will see in our case study of the Michigan MiDAS system, fully automated systems often fail these constitutional standards. They generate automated decisions without explanations, leaving citizens with no access to caseworkers or direct appeal channels. 

Today, we will analyze these systems using the landmark Supreme Court framework from *Mathews v. Eldridge* and perform a compliance audit on a mock municipal benefits system."

---

### 3. Student Reading: Textbook Chapter

#### The Digitization of the Administrative State
The modern public sector relies on automated decision systems (ADS) to manage public files, screen applicants, detect fraud, and allocate resources. While these tools promise to reduce processing backlogs and lower administrative costs, they present significant challenges to the core principles of administrative law.

```
+------------------------------------+       +----------------------------+
|  MATHEWS V. ELDRIDGE BALANCE TEST  | ----> |  DUE PROCESS AUDIT MATRIX  |
|  1. Private Interest Affected      |       |  Evaluates notice clarity, |
|  2. Risk of Erroneous Deprivation  |       |  human review access, and  |
|  3. Government Interest / Burden   |       |  factual explanations      |
+------------------------------------+       +----------------------------+
```

#### Due Process and Mathews v. Eldridge (424 U.S. 319)
When an administrative action is challenged on due process grounds, courts apply the three-prong balancing test established in *Mathews v. Eldridge* (1976):
1.  **The Private Interest:** The strength of the individual's interest affected by the official action (e.g., the value of unemployment benefits to a family's basic survival).
2.  **The Risk of Erroneous Deprivation:** The probability that the system's current procedures will result in an incorrect decision, and the probable value of additional procedural safeguards.
3.  **The Government's Interest:** The fiscal and administrative burdens that additional procedural safeguards would impose on the state.

When government agencies deploy "black-box" algorithms that lack clear inputs or explainability metrics, the risk of erroneous deprivation increases because the affected citizen cannot identify or correct the factual errors that led to the system's recommendation, violating due process.

#### Case Study: The Michigan MiDAS System Failure (2013–2015)
In 2013, the Michigan Unemployment Insurance Agency deployed the **Michigan Integrated Data Automated System (MiDAS)**, a software system designed to automate fraud detection.
*   **The System Logic:** MiDAS crawled historical employer databases and tax filings, flagging discrepancies automatically. If a discrepancy was found, the system sent automated questionnaires to the claimant's old online account.
*   **The Error:** If the claimant did not respond within a tight deadline, the system automatically determined they had committed fraud, assessed steep financial penalties (up to four times the benefit amount), and initiated wage garnishments.
*   **The Audit Findings:** An independent audit later revealed that **93% of the 40,000 fraud determinations** generated automatically by MiDAS were incorrect. The system had misinterpreted simple formatting errors or delayed tax filings as fraud. Because the system cut off human caseworker review, claimants had no way to explain the errors, leading to bankruptcies, home foreclosures, and lawsuits. The State of Michigan eventually paid millions in legal settlements.

---

### 4. Visual Learning Components

*   **Infographic: Mathews v. Eldridge Balance Scale**
    *   *Visual Structure:* A classic balance scale diagram.
    *   *Left Pan:* "Private Interest (Severe impact of benefits loss)."
    *   *Right Pan:* "Government Interest (Cost of human caseworkers)."
    *   *Pivot Point:* "Prong 2: Risk of Error (How often does the algorithm make a mistake?)."
*   **Flowchart: The MiDAS Automated Failure Path**
    *   *Visual Structure:* Linear flowchart mapping system automation.
    *   *Step 1:* Data mismatch flagged. -> *Step 2:* Automated notice sent to offline portal. -> *Step 3 (No Response):* 100% Automated Fraud Determination. -> *Step 4:* Immediate wage garnishment (no human caseworker review).

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Due Process Auditor"**
    *   *Platform Functionality:* An administrative workflow vetting sandbox.
    *   *User Interaction:* Students inspect a flowchart of a municipal housing benefit allocation algorithm.
    *   *Core Action:* Students audit the system's workflow logs against the Mathews balancing test parameters. The tool allows students to click on specific points in the system architecture (e.g., automated notification, scoring, appeal, caseworker override) to evaluate compliance. If a student leaves a fully automated denial in place without a manual caseworker override step, the simulator flags a "Due Process Deficit" and calculates the projected litigation liability costs for the city.

---

### 6. Real Case Study

*   **Case Title:** State of Indiana Public Benefits Outsourcing Litigation (2007–2012)
*   **Background:** In 2006, the State of Indiana signed a $1.3 billion contract with a corporate consortium led by IBM to automate and outsource the eligibility screening for welfare, food stamps, and Medicaid.
*   **Timeline:**
    *   *2006:* Project contract signed; automation rollout begins.
    *   *2007-2008:* Automated rejections spike by 400% as the system interprets minor application errors (such as missing a signature or phone appointment) as a "failure to cooperate."
    *   *2009:* Indiana Governor Mitch Daniels terminates the contract due to poor performance.
    *   *2012:* Long-running litigation between IBM and the State concludes with courts ruling on the contract failures and due process violations.
*   **Stakeholders:** Low-income families, Indiana FSSA (Family and Social Services Administration), IBM.
*   **Decision Points:** Indiana chose to replace localized human caseworkers with an automated database screening system to cut administrative costs.
*   **What Happened:** The system could not distinguish between a client who refused to cooperate and a client who missed a call because they were in a hospital. The software generated thousands of automated rejections, which human supervisors rubber-stamped.
*   **Consequences:** Vulnerable populations lost Medicaid and food assistance, causing extreme hardship.
*   **Discussion & Reflection Questions:**
    1.  How does automation alter the relationship between a caseworker and a client?
    2.  What are the limits of using cost-efficiency metrics to evaluate social assistance programs?
*   **Sources for Instructors:** Indiana Supreme Court opinion: *State of Indiana v. IBM Corp.* (2016).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Students may assume that any automated decision system is illegal. Clarify that ADS is entirely legal for *preliminary screening* or *resource mapping*; it becomes unconstitutional only when it generates binding, adverse outcomes without human review and due process.
*   **Accommodations & Differentiations:**
    *   *Accommodations:* Provide pre-structured legal brief outlines for the case analysis.

---

### 8. Assessment

*   **Multiple Choice:**
    1. Which Mathews v. Eldridge prong is directly impacted by a high algorithmic error rate?
       *   (A) The private interest of the state.
       *   *(B) The risk of erroneous deprivation of rights.*
       *   (C) The administrative cost of the computer database.
*   **Short Response:** Describe the administrative law risks of rubber-stamping algorithmic recommendations.
*   **Scenario Analysis:** You are counsel for a municipal agency deploying an AI system to identify high-risk rental properties. The system relies on utility logs and code violations to recommend license suspensions. Apply the Mathews v. Eldridge test to this system, identify two due process vulnerabilities, and propose technical mitigations.
*   **Rubric:**
    *   *Mastery Criteria:* Student applies the Mathews framework correctly, defines administrative terms precisely, and proposes legally sound human-in-the-loop overrides.

---

### 9. Portfolio Project: Due Process Compliance Memorandum

*   **Objective:** Students write a formal 3-page legal memorandum analyzing the due process risks of a municipal benefits screening algorithm.
*   **Format:** A structured legal memo listing:
    1.  Questions Presented.
    2.  Brief Answer.
    3.  Statement of Facts.
    4.  Discussion (applying the Mathews v. Eldridge balancing test).
    5.  Actionable Policy Recommendations for the agency director.
*   **Significance:** Publication-grade legal policy artifact.

---

### 10. Cross-Curricular Connections

*   **Law:** Constitutional law and administrative procedure.
*   **Public Administration:** Public sector budget optimization and program management.

---
---

## Lesson 2: Biometric Surveillance Law and Policy

### 1. Complete Instructor Overview

*   **Purpose:** Guide students to analyze the constitutional limits of public biometric surveillance under the Fourth Amendment, evaluating the legal boundaries of public tracking and drafting local municipal ordinances.
*   **Educational Philosophy:** Critical policy analysis. Students evaluate how technology challenges traditional legal doctrines (such as the third-party doctrine and public space tracking rules) and design local legislative safeguards.
*   **Why This Lesson Exists:** Public surveillance (CCTV, facial recognition, automated license plate readers) is deployed without clear statutory boundaries. Vetting these systems teaches students how to balance public safety goals against constitutional privacy rights.
*   **Connection to Previous Lesson:** Moves from administrative due process (Lesson 1) to Fourth Amendment search protections and privacy law (Lesson 2).
*   **Connection to Future Lesson:** Leads to Lesson 3 (Algorithmic Redlining), transitioning from public surveillance law to private commercial finance equity.
*   **Learning Science Rationale:** Legal policy design. Students analyze real city ordinances to understand how definitions, scopes, and enforcement terms translate abstract civil liberties principles into binding local regulations.

---

### 2. Complete Instructor Script

**Instructor:** "Colleagues, let us look at the Fourth Amendment: 'The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated.' 

Historically, the law was simple: if a police officer walked down a public street and saw you, that was not a search. You had no reasonable expectation of privacy in public spaces because anyone could see you. 

But does this rule hold up when the government connects thousands of public cameras to facial recognition databases, allowing computers to build a permanent, searchable log of every street movement you make? 

In the landmark case *Carpenter v. United States*, the Supreme Court ruled that the continuous tracking of a cell phone's location over a 7-day period constitutes a search under the Fourth Amendment, because the volume and detail of the data reveals the intimate details of a person's life. 

Does real-time facial recognition tracking on public streets violate this *Carpenter* standard? Today, we will act as city attorneys evaluating a municipal facial recognition program and draft a policy response."

---

### 3. Student Reading: Textbook Chapter

#### The Constitutional Boundaries of Biometric Surveillance
Biometric surveillance technologies enable the automated identification and tracking of human beings using facial structures, iris maps, or voice footprints. Unlike human surveillance, which is limited by staff hours and physical focus, algorithmic surveillance operates continuously and at scale.

```
+------------------------------------+       +----------------------------+
|  THE THIRD-PARTY DOCTRINE LIMITS   | vs.   |  THE CARPENTER PRECEDENT   |
|  Historically, public information  |       |  Continuous tracking of    |
|  held no expectation of privacy    |       |  movements reveals private |
|  in public spaces                  |       |  intimacy, requiring warrant|
+------------------------------------+       +----------------------------+
```

#### The Third-Party Doctrine and Digital Tracking
Historically, the **third-party doctrine** stated that an individual has no expectation of privacy in information they voluntarily disclose to third parties (such as banks or telephone companies). 

However, in *Carpenter v. United States* (2018), the Supreme Court recognized that digital technology challenges this doctrine:
*   Cell phone location data is not "voluntarily shared" in a meaningful sense, as carrying a phone is essential for modern life.
*   The continuous tracking of location data over time provides an intimate window into a person's family, medical, political, and religious associations.

As a result, courts increasingly find that automated biometric databases, which catalog public movements at scale, present unique risks to civil liberties, necessitating municipal regulatory boundaries.

#### Case Study: The Portland Municipal Biometric Bans (2020)
In September 2020, Portland, Oregon, enacted the most comprehensive facial recognition ban in the United States. The city passed Ordinance No. 190093, which prohibited all city bureaus—specifically the Portland Police Bureau—from acquiring or utilizing facial recognition technology. 

Simultaneously, the city passed Ordinance No. 190094, which banned private entities (such as retailers, banks, and venues) from using facial recognition in "places of public accommodation" (commercial spaces open to the public). The City Council cited research showing that facial recognition had high error rates for women and minority residents, making it a discriminatory barrier to public space access.

---

### 4. Visual Learning Components

*   **Infographic: Landmark Surveillance Law Precedents**
    *   *Visual Structure:* A horizontal historical timeline.
    *   *Node 1:* Katz v. United States (1967) -> "Reasonable expectation of privacy standard established."
    *   *Node 2:* United States v. Knotts (1983) -> "Beeper tracking in public space is not a search."
    *   *Node 3:* United States v. Jones (2012) -> "Attaching GPS to a car for 28 days is a search."
    *   *Node 4:* Carpenter v. United States (2018) -> "Warrant required for cell site location history."
*   **Diagram: Biometric Data Flow Mapping**
    *   *Visual Structure:* Flowchart detailing camera input -> mathematical vector matching -> database query -> alert trigger.

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Constitutional Shield"**
    *   *Platform Functionality:* An interactive legal vetting sandbox.
    *   *User Interaction:* Students review various municipal surveillance deployment requests (e.g., placing license plate readers near a political convention, using drone facial recognition at a parade).
    *   *Core Action:* Students check off which constitutional exceptions apply (e.g., consent, exigency, plain view). The tool flags whether the proposed program requires a search warrant under the *Jones* and *Carpenter* doctrines, outputting a risk score and a checklist for municipal attorneys.

---

### 6. Real Case Study

*   **Case Title:** The Detroit Police Department Wrongful Arrest Lawsuits (2020-2023)
*   **Background:** DPD facial recognition match errors led to multiple wrongful arrests of Black residents, including Robert Williams and Najeer Parks.
*   **Timeline:**
    *   *2019:* Najeer Parks is arrested and jailed for 10 days based on a false facial recognition match.
    *   *2020:* ACLU files legal complaints against the city.
    *   *2023:* Detroit updates internal police regulations, mandating that facial recognition matches can only be used as investigative leads, not the sole basis for search or arrest warrants.
*   **Stakeholders:** Wrongfully arrested individuals, Detroit Police Department, ACLU.
*   **Decision Points:** DPD chose to rely on facial matches as probable cause to secure arrest warrants, bypassing secondary human identification checks.
*   **What Happened:** The algorithms flagged false matches due to poor image resolution and demographic skews in training models.
*   **Consequences:** Settlements cost the city public funds and eroded trust in municipal law enforcement.
*   **Discussion & Reflection Questions:**
    1.  Why should an algorithmic match be restricted to an "investigative lead" rather than probable cause?
    2.  How do we ensure that human officers maintain critical oversight and do not become complacent when reviewing machine outputs?
*   **Sources for Instructors:** civil rights litigation reports: *Najeer Parks v. City of Detroit* (2021).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Students may think the Fourth Amendment prohibits all public cameras. Clarify that the camera itself is legal; the search occurs when the government uses automated biometric database matching to identify, track, or catalog individuals without a warrant.
*   **Accommodations & Differentiations:**
    *   *Accommodations:* Provide structured flowcharts representing search warrant exception trees.

---

### 8. Assessment

*   **Multiple Choice:**
    1. Why does the *Carpenter* precedent apply to biometric surveillance?
       *   (A) It requires companies to encrypt all public data.
       *   *(B) Continuous automated tracking of public movement reveals intimate details of life.*
       *   (C) It bans all public security cameras.
*   **Short Response:** Describe how the third-party doctrine relates to public databases.
*   **Scenario Analysis:** A city plans to integrate facial recognition with traffic cameras to search for individuals with outstanding child-support warrants. Identify the Fourth Amendment challenges, evaluate the risk of errors, and draft a memo detailing your recommendations.
*   **Rubric:**
    *   *Mastery Criteria:* Student applies the *Carpenter* precedent, maps the legal boundaries of public searches, and writes a legally sound policy recommendation.

---

### 9. Portfolio Project: Biometric Privacy Legislation Draft

*   **Objective:** Students draft a complete municipal ordinance establishing a regulatory ban on facial recognition use by city agencies.
*   **Format:** A structured legislative draft containing:
    1.  Official title and enacting clause.
    2.  Definitions ("Biometric surveillance", "Public space").
    3.  Prohibitions and scope (exemptions for active child abduction alerts).
    4.  Private right of action and enforcement terms.
*   **Significance:** Professional legislative drafting portfolio piece.

---

### 10. Cross-Curricular Connections

*   **Law:** Constitutional law and criminal procedure.
*   **Political Science:** Municipal administration and civic rights advocacy.

---
---

## Lessons 3–6: University Pathway Core Outline

*   **Lesson 3: Algorithmic Redlining and Credit Underwriting**
    *   *Textbook Reading:* Financial Redlining. Explores proxy variables, Equal Credit Opportunity Act (ECOA) metrics, and auditing lending models for disparate impact.
    *   *Script Focus:* "If a zip code acts as a proxy for race, an algorithm that uses zip codes to deny loans is illegal. Let's calculate the disparate impact."
    *   *Interactive Simulator:* **Fair Underwriting Auditor** (calculates the selection ratio and checks compliance with the four-fifths rule).
    *   *Portfolio Project:* Fair Lending Risk Assessment.
*   **Lesson 4: Model Cards and System Metadata Analysis**
    *   *Textbook Reading:* Technical Documentation. Explores model cards, training data provenance, evaluation metrics, and NIST standards.
    *   *Script Focus:* "A model card is a system's label. It must clearly document accuracy, dataset demographics, and operational boundaries."
    *   *Interactive Simulator:* **Model Card Workspace** (builds and validates standard system documentation).
    *   *Portfolio Project:* Professional Technical Model Card.
*   **Lesson 5: Legislative Drafting for Algorithmic Accountability**
    *   *Textbook Reading:* Legislative Mechanics. Explores draft structures, scope definitions, enforcement provisions, and severability clauses.
    *   *Script Focus:* "Drafting law requires absolute precision. A vague term makes the entire code unenforceable. Let's write clear definitions."
    *   *Interactive Simulator:* **Ordinance Draft Checker** (checks legal terminology structure).
    *   *Portfolio Project:* Codified Algorithmic Registry Bill.
*   **Lesson 6: The Policy Memorandum for the State Legislature**
    *   *Textbook Reading:* Writing for Lawmakers. Explores the structure of policy memos, executive summaries, and policy justifications.
    *   *Script Focus:* "A lawmaker has minutes to read your memo. Keep it clear, structure it logically, and justify your recommendations with data."
    *   *Interactive Simulator:* **Policy Memo Builder** (logical formatting template).
    *   *Portfolio Project:* Executive Policy Memorandum.
