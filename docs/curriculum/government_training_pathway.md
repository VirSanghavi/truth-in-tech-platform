# Rebuilt TruthInTech Curriculum: Government & Public Sector Training Pathway

**Theme:** Municipal AI Governance, Responsible Procurement & Public Transparency

---

## Lesson 1: Municipal ADS Registries

### 1. Complete Instructor Overview

*   **Purpose:** Guide government and public sector officials to design, populate, and maintain public registries of Automated Decision Systems (ADS) used by municipal departments. Learners understand the compliance mandates of registries and learn how to draft system registry entries.
*   **Educational Philosophy:** Algorithmic transparency and public trust. This lesson focuses on establishing institutional accountability and democratic oversight as standard operational requirements for public agencies.
*   **Why This Lesson Exists:** Public trust in municipal automation requires transparency. Without a centralized, public-facing database, agencies operate in silos, creating compliance risks and public skepticism.
*   **Connection to Previous Pathway:** Operationalizes university-level regulatory policy (University Pathway) into day-to-day administrative guidelines for public officials.
*   **Connection to Future Lesson:** Leads to Lesson 2 (Ethical Procurement Rules), transitioning from cataloging systems to vetting vendor contracts.
*   **Expected Instructor Preparation:** Verify access to computers for the interactive registry entry sandbox. Prepare standard system templates.
*   **Common Classroom Challenges:** Public officials may worry that listing details of safety systems (e.g., security cameras, transit routing) presents security risks. Emphasize that registries list *metadata and policy structures*, not proprietary source code or access credentials.
*   **Learning Science Rationale:** Document analysis and application. By drafting entries for realistic municipal systems (e.g., traffic routing, housing waitlists), officials apply abstract transparency goals to standard agency operations.

---

### 2. Complete Instructor Script

**Instructor:** "Welcome, colleagues! Today, we address a fundamental principle of democratic governance: public transparency. 

As municipal agencies, we are deploying automated decision systems (ADS) to manage public files, allocate social services, and monitor traffic flow. 

While these tools improve our operating speed, they also make decisions that directly affect our residents' lives. In a democracy, the public has a right to know:
1.  What automated systems are active in our departments.
2.  What data inputs these systems analyze.
3.  Who wrote the rules and who is responsible for oversight.

To resolve this, cities like New York, San Jose, and Amsterdam have established public **Algorithmic Registries**. 

A registry is an online, searchable inventory of all active municipal automated systems. Today, we will learn how to write a registry entry that meets professional standards, ensuring our departments are compliant with public transparency goals."

---

### 3. Student Reading: Textbook Chapter

#### The Mechanics of Algorithmic Transparency
An Algorithmic Systems Registry is a public-facing database that catalog details of automated tools used by city agencies. It serves as the primary tool for transparency, allowing residents, journalists, and oversight panels to inspect municipal technology deployments.

```
+------------------------------------+       +----------------------------+
|  MUNICIPAL ADS SYSTEM (Active)     | ----> |  PUBLIC REGISTRY ENTRY     |
|  e.g., Automated permit routing    |       |  Metadata, input sources,  |
|                                    |       |  rules, and oversight lead  |
+------------------------------------+       +----------------------------+
```

#### What Appears in a Registry Entry?
To provide meaningful transparency without compromising security or proprietary code, registry entries focus on **metadata and policy parameters**:
*   **System Identity:** Department, system name, version, and vendor.
*   **System Purpose:** The administrative job the algorithm is designed to perform.
*   **Data Inputs:** The categories of information analyzed by the model (e.g., historic building codes, square footage).
*   **Decision Logic:** A plain-language summary of how the model weighs inputs to produce outcomes.
*   **Oversight Lead:** The specific municipal official responsible for compliance audits and appeals.

#### Case Study: The New York City Algorithmic Directory
In accordance with local legislation, the City of New York established the Algorithmic Systems Directory, managed by the Office of Technology and Innovation (OTI).
*   **The Policy:** City departments must report all active "algorithmic tools" that make or facilitate decisions impacting the public.
*   **The Impact:** The directory lists tools ranging from the Department of Education's school matching algorithm to the Department of Sanitation's route optimization software, providing a central reference library for civic organizers and oversight teams.

---

### 4. Visual Learning Components

*   **Infographic: Registry Interface Layout**
    *   *Visual Structure:* A mock website page wireframe.
    *   *Elements:* A search bar at the top ("Filter by Department"). Cards representing system entries (e.g., "HPD Patrol Routing: Inactive", "HITS Permit Classifier: Active").
*   **Diagram: System Description Breakdown**
    *   *Visual Structure:* A table dividing complex technical code (left) into its plain-language description (right).

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Registry Entry Workspace"**
    *   *Platform Functionality:* An interactive registry form builder.
    *   *User Interaction:* Students act as a Department of Public Works manager deploying an automated solar permit router.
    *   *Core Action:* The student completes the form sections, selecting plain-language descriptions of inputs and decision logic from dropdown menus. If the student enters vague or overly technical language (e.g., "Random forest classifier on tensor fields"), the tool flags a "Readability Alert" and prompts them to translate it into consumer-friendly language.

---

### 6. Real Case Study

*   **Case Title:** The San Jose IT Department Algorithmic Registry (2022-2023)
*   **Background:** The City of San Jose, California, co-founded the GovAI Coalition and established its own algorithmic registry portal to document municipal AI use.
*   **Timeline:**
    *   *2022:* San Jose City Council updates Policy 1.7.12 to mandate technology review procedures.
    *   *2023:* The city launches its public Algorithmic Registry in partnership with community organizations.
*   **Stakeholders:** City CIO, department directors, San Jose residents, coalition partners.
*   **Decision Points:** San Jose chose to publish details of all active tools, including automated license plate readers, to build public trust before scaling surveillance technologies.
*   **What Happened:** The registry provided clear public entries detailing the scope and data retention limits of ALPR cameras, reducing community privacy concerns.
*   **Consequences:** The registry became a blueprint for mid-sized U.S. cities adopting technology governance.
*   **Discussion & Reflection Questions:**
    1.  Why did publishing the surveillance camera rules reduce community backlash?
    2.  How does a registry protect a city from lawsuits?
*   **Sources for Instructors:** City of San Jose IT Department public registry documentation (2023).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Officials often assume that registering a system makes it vulnerable to hacking. Clarify that registries do *not* list security configurations, network diagrams, or source code; they list operational rules, input types, and accountability leads, which is public metadata under state records laws.
*   **Accommodations & Differentiations:**
    *   *Accommodations:* Provide pre-completed registry examples for various department roles (e.g. Police, Housing, IT).

---

### 8. Assessment

*   **Multiple Choice:**
    1. What is the primary purpose of a public municipal ADS registry?
       *   (A) To store candidate resumes for hiring.
       *   *(B) To build public trust and provide oversight of automated tools.*
       *   (C) To hide proprietary code from competitors.
*   **Short Response:** Describe the difference between public metadata and proprietary source code in technology records.
*   **Scenario Analysis:** Your department plans to deploy an automated email response tool that reads incoming citizen complaints and routes them to specific offices. Draft a 4-sentence registry entry describing this tool's purpose, inputs, and accountability lead.
*   **Rubric:**
    *   *Mastery Criteria:* Student drafts a clear, readable registry entry, categorizes system metadata correctly, and identifies the appropriate oversight framework.

---

### 9. Portfolio Project: Municipal Registry Entry Draft

*   **Objective:** Students draft a complete public registry entry for a real or proposed municipal automated system.
*   **Format:** A structured registry entry worksheet containing:
    1.  Agency and System Name.
    2.  Purpose and Scope.
    3.  Category of Inputs (e.g. demographic, geographic).
    4.  Logic Description (plain language).
    5.  Oversight/Appeal officer contact details.
*   **Significance:** Core operational governance portfolio piece.

---

### 10. Cross-Curricular Connections

*   **Public Administration:** Public record compliance and customer service protocols.
*   **Communication:** Technical writing and plain-language policy translation.

---
---

## Lesson 2: Ethical Procurement Rules

### 1. Complete Instructor Overview

*   **Purpose:** Guide municipal procurement officials to integrate ethical AI standards, bias testing metrics, and data ownership riders directly into Requests for Proposals (RFPs) and vendor contracts.
*   **Educational Philosophy:** Strategic administrative design. Officials treat purchasing power as a regulatory lever to force software vendors to meet safety standards.
*   **Why This Lesson Exists:** Public technology is acquired from private vendors. If contract documents fail to establish data ownership, audit rights, and bias metrics, the city loses control of public data and faces compliance liabilities.
*   **Connection to Previous Lesson:** Moves from cataloging active systems (Lesson 1) to drafting standard purchasing rules (Lesson 2).
*   **Connection to Future Lesson:** Leads to Lesson 3 (Risk Assessment), translating contract clauses into pre-procurement risk analysis.
*   **Learning Science Rationale:** Contract analysis and drafting. Vetting realistic software contract terms helps officials identify liability gaps and draft protective clauses.

---

### 2. Complete Instructor Script

**Instructor:** "Colleagues, welcome back! Today, we look at the most powerful tool a city holds: the pocketbook. 

When a city purchases software, we are not just consumers; we are the market. If we require all software vendors to prove their algorithms are fair before we buy them, the industry will adapt. 

But if our contracts fail to mention data ownership or bias, vendors will lock us into proprietary platforms, charge us to access our own data, and shield themselves from liability when their models make mistakes. 

Under the **TruthInTech Procurement Rider**, every software contract must include:
1.  **Bias Testing Proof:** Vendors must show disparate impact ratios comply with the four-fifths rule.
2.  **Data Portability:** Vendors must export all city logs in open formats.
3.  **Indemnification:** Vendors must share liability for algorithmic errors.

Today, we will analyze a mock software RFP and insert these protective riders."

---

### 3. Student Reading: Textbook Chapter

#### Leveraging the Purchasing Power of the State
Most municipal AI applications are developed by private vendors. When a city buys these technologies, the contract documents dictate who controls the data, who evaluates performance, and who holds liability for errors.

```
+------------------------------------+       +----------------------------+
|  STANDARD SOFTWARE CONTRACT        | ----> |  ETHICAL PROCUREMENT RIDER |
|  Proprietary data formats, vendor   |       |  Mandates open formats,    |
|  exemption from liability          |       |  bias test verification    |
+------------------------------------+       +----------------------------+
```

#### Key Procurement Clauses
To prevent vendor lock-in and protect civil rights, city IT acquisitions must include:
*   **Data Portability:** Mandates that all data gathered by the tool remains the sole property of the city, exportable in unencrypted, open formats (CSV, JSON) upon contract termination.
*   **Indemnification:** Requires the vendor to defend the city against any legal claims resulting from algorithmic bias or system failures.
*   **Independent Audit Access:** Secures the city's right to run independent bias validation tests on the software system.

#### Case Study: The San Jose Procurement Review Guidelines (2023)
In 2023, the City of San Jose updated its software procurement protocols, establishing an internal Review Committee to vet all AI acquisitions.
*   **The Policy:** Vendors bidding on city contracts must submit a complete AI questionnaire detailing training datasets, bias mitigations, and compliance with the city's privacy policy.
*   **The Result:** The city successfully blocked several high-risk surveillance tools before contract execution, avoiding public controversy and litigation liabilities.

---

### 4. Visual Learning Components

*   **Infographic: The Procurement Rider Checklist**
    *   *Visual Structure:* A checklist infographic.
    *   *Checkboxes:* "1. Data Ownership Retained", "2. Open Formats Mandated", "3. Bias Testing Verified", "4. Liability Indemnification Clause Included."
*   **Diagram: Vendor Lock-In Cycle**
    *   *Visual Structure:* Loop diagram showing proprietary data formats -> expensive renewal rates -> high data migration costs -> forced vendor reliance.

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The RFP Vetting Workspace"**
    *   *Platform Functionality:* An interactive contract editor.
    *   *User Interaction:* Students review a mock software acquisition contract.
    *   *Core Action:* Students highlight risk clauses (e.g., "Vendor retains ownership of all logs," "Vendor holds no liability for bias outcomes") and replace them with standard protective clauses. The tool tracks their progress and generates an "RFP Safety Certificate" when all risks are mitigated.

---

### 6. Real Case Study

*   **Case Title:** The Massachusetts State Agency Software Lock-In (2021)
*   **Background:** A state agency deployed a proprietary database system to manage welfare records, without securing data export rights in the contract.
*   **Timeline:**
    *   *2019:* Contract signed; vendor migrates historical records.
    *   *2021:* Agency attempts to transition to a competitor platform; vendor demands steep data-export fees.
    *   *2022:* State reviews procurement templates.
*   **Stakeholders:** State agency, private software developer, taxpayers.
*   **Decision Points:** Procurement officers accepted the vendor's standard service agreement without modifying data portability clauses.
*   **What Happened:** The state was forced to pay extra fees to access public records, highlighting the importance of data ownership terms.
*   **Consequences:** Massachusetts updated its IT procurement policies to mandate standard data portability terms.
*   **Discussion & Reflection Questions:**
    1.  Why is data portability critical for protecting public funds?
    2.  How does vendor lock-in reduce city negotiating power?
*   **Sources for Instructors:** Massachusetts Operational Services Division procurement guidelines (2022).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Officials may believe that standard vendor agreements cannot be changed. Clarify that cities hold massive buying power; vendors will sign custom riders to secure lucrative municipal contracts.
*   **Accommodations & Differentiations:**
    *   *Accommodations:* Provide a checklist of target contract terms.

---

### 8. Assessment

*   **Multiple Choice:**
    1. What does the "Data Portability" clause in a contract guarantee?
       *   (A) The software can run on mobile phones.
       *   *(B) The city retains ownership of data and can export it in open formats.*
       *   (C) The vendor will handle all data entry.
*   **Short Response:** Describe how a lack of contract indemnification clauses exposes a city to liability.
*   **Scenario Analysis:** You are drafting an RFP for an automated customer queue routing system for the local health clinic. Draft a 3-sentence procurement requirement clause mandating bias testing from the vendor.
*   **Rubric:**
    *   *Mastery Criteria:* Student identifies contract vulnerabilities, uses professional procurement terms, and drafts legally protective clauses.

---

### 9. Portfolio Project: Standard RFP Algorithmic Safety Rider

*   **Objective:** Students draft a complete, 2-page contract rider to be appended to all municipal software acquisition contracts.
*   **Format:** A structured legal document containing:
    1.  Title and Preamble.
    2.  Data Ownership & Portability section.
    3.  Algorithmic Bias Testing & Verification section.
    4.  Indemnification & Legal Liability section.
*   **Significance:* Core procurement governance portfolio piece.

---

### 10. Cross-Curricular Connections

*   **Contract Law:** General principles of government contracting.
*   **Economics:** Monopolies and vendor negotiation dynamics.

---
---

## Lessons 3–6: Government Training Core Outline

*   **Lesson 3: Algorithmic Risk Assessment**
    *   *Textbook Reading:* Assessing Risk. Details risk frameworks (NIST AI RMF, OMB M-24-10) and conducting pre-procurement Algorithmic Impact Assessments (AIAs).
    *   *Script Focus:* "We must evaluate a tool's risk profile before purchase, classifying systems to allocate vetting resources."
    *   *Interactive Simulator:* **AIA Scorer** (scores systems on safety and civil rights impacts).
    *   *Portfolio Project:* Complete Algorithmic Impact Assessment.
*   **Lesson 4: Public Records & Algorithmic Accountability**
    *   *Textbook Reading:* Open Records. Explores balancing records disclosures (TPIA) with trade secret protections (Section 552.110).
    *   *Script Focus:* "If a citizen asks for the code rules of our zoning classifier, we must determine what is public and what is proprietary."
    *   *Interactive Simulator:* **TPIA Request Vetting Tool** (reviews open records requests).
    *   *Portfolio Project:* Public Information Disclosure Determination Memo.
*   **Lesson 5: Managing Algorithmic Incidents**
    *   *Textbook Reading:* Incident Response. Details response plans, safety alerts, and vendor remediation protocols.
    *   *Script Focus:* "When our routing algorithm fails during a flood, we need an immediate containment plan."
    *   *Interactive Simulator:* **Incident Response Simulator** (handling public relations and technical mitigation).
    *   *Portfolio Project:* Algorithmic Incident Response Plan.
*   **Lesson 6: The Municipal AI Strategy Guide**
    *   *Textbook Reading:* Technology Strategy. Explores writing city technology plans, budgeting, and inter-agency coordination.
    *   *Script Focus:* "Let's combine our registries, procurement rules, and audit plans into a comprehensive municipal AI strategy."
    *   *Interactive Simulator:* **Strategy Blueprint Designer** (structural framework tool).
    *   *Portfolio Project:* Municipal AI Strategy Report.
