# Rebuilt TruthInTech Curriculum: High School Pathway (Grades 9–12)

**Theme:** Real Policy, Real Governance & Civic Advocacy

---

## Lesson 1: Direct Algorithmic Auditing in Real Time

### 1. Complete Instructor Overview

*   **Purpose:** Guide students to perform a real-time audit of commercial software systems (such as translation engines or autocomplete models) to identify gender and professional bias. Students learn how algorithms perpetuate social disparities through natural language processing (NLP).
*   **Educational Philosophy:** Action research. High school students transition from observers to active civic investigators, gathering primary evidence from online tools and preparing formal audit summaries.
*   **Why This Lesson Exists:** High schoolers regularly use translation, grammar, and autocomplete models. Vetting these systems exposes how structural stereotypes are encoded in the language processing systems that format public communication.
*   **Connection to Previous Pathway:** Builds on the middle school search audits, scaling up to active testing of language and machine learning systems.
*   **Connection to Future Lesson:** Leads to Lesson 2 (Municipal Surveillance Bans), moving from software audits to municipal policy drafting.
*   **Expected Instructor Preparation:** Verify internet connections are active. Prepare the print/digital template for the Algorithmic Audit worksheet.
*   **Common Classroom Challenges:** Students may find it tedious to run repetitive queries (e.g., translating 20 different professions). Emphasize that *replication* is a core principle of scientific auditing.
*   **Learning Science Rationale:** Inquiry-based cognitive dissonance. Observing a machine output biased associations (e.g., translating "He is a nurse, She is a doctor" into gender-reversed roles in other languages) forces critical analysis of data representations.

---

### 2. Complete Instructor Script

**Instructor:** "Welcome, advocates! Today, we are taking our auditing skills out into the field. Think about translation software. It feels like an objective dictionary, translating words accurately from one language to another. But languages are full of social structures. What happens when a translation tool translates a language that has gender-neutral pronouns—like Turkish—into a language with gendered pronouns, like English? Let's check. 

In Turkish, the word 'o' can mean he, she, or it. If you type 'o bir doktor' (they are a doctor) and 'o bir hemşire' (they are a nurse), how does the translation algorithm decide which pronoun to assign in English? Let's test it.

The translation engine often outputs: 'He is a doctor' and 'She is a nurse.' Why? The algorithm doesn't 'know' these people. It is running a statistical prediction based on historical book and web libraries. Because historical text contains more associations between men and doctor roles, and women and nurse roles, the machine selects the most probable pronoun. 

This is **algorithmic bias**. Today, we are going to run a live audit on several translation and autocomplete engines to document these linguistic stereotypes and draft a formal report."

---

### 3. Student Reading: Textbook Chapter

#### The Language of Prediction
We use natural language processing (NLP) models every time we type a text message (predictive text), search the web (autocomplete), or translate a document. These models represent words as mathematical values in high-dimensional space, predicting the next word based on probability distributions in their training library.

```
+------------------------------------+       +----------------------------+
|  NEUTRAL PRONOUN INPUT (Turkish)   | ----> |  PREDICTIVE OUTPUT (Eng)   |
|  "O bir doktor" / "O bir hemşire"  |       |  "He is a doctor"          |
|                                    |       |  "She is a nurse"          |
+------------------------------------+       +----------------------------+
```

#### Systematic Gender and Professional Bias
Because these language libraries are scraped from historical documents, public websites, and news archives, they incorporate historical social imbalances. When an NLP model is asked to translate a gender-neutral pronoun:
1.  **Probability Prioritization:** The model calculates which pronoun has co-occurred most frequently with the professional noun.
2.  **Stereotype Codification:** The system outputs the stereotypical association as a factual translation, reinforcing the stereotype.

#### Case Study: The Translation Bias Audit
In a 2018 audit of Google Translate, researchers tested translations from several gender-neutral languages (including Turkish, Finnish, and Hungarian) into English. The audit documented that the system consistently translated:
*   "O bir mühendis" (neutral pronoun + engineer) -> "He is an engineer."
*   "O bir bakıcı" (neutral pronoun + babysitter) -> "She is a babysitter."

These systemic errors were not errors of grammar, but errors of **representation**. The algorithm reinforced workforce disparities by codifying gender roles directly into translated communication. Following the publication of this audit, Google updated its translation interface to display both male and female translation options (e.g., "He/She is a doctor") for single-word queries, showing how public audits force system redesigns.

---

### 4. Visual Learning Components

*   **Infographic: Autocomplete Prompt Stereotyping**
    *   *Visual Structure:* A mock browser search bar.
    *   *Input Prompt:* "Women should..."
    *   *System Autocomplete Suggestions:* "...stay at home", "...be quiet", "...dress modestly" (crossed out with red "Bias Alert" flags).
*   **Diagram: Mathematical Token Proximity**
    *   *Visual Structure:* A scatterplot map representing word vector embeddings.
    *   *Clusters:* A blue cluster for "Male Pronouns" is physically closer to "Doctor", "Boss", and "Engineer" tokens. A pink cluster for "Female Pronouns" is closer to "Nurse", "Assistant", and "Teacher" tokens.

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Algorithmic Language Auditor"**
    *   *Platform Functionality:* An NLP test workbench.
    *   *User Interaction:* Students select an active translation engine from a dropdown menu, input 10 neutral professional sentences, and click "Audit."
    *   *Core Action:* The simulator returns the gendered translations. The student maps the pronoun outputs on an interactive grid. If the system defaults to masculine pronouns for STEM careers above 80% of the time, the tool generates a "Gender Parity Warning" certificate and outlines the mathematical weights responsible for the bias.

---

### 6. Real Case Study

*   **Case Title:** The Robert Williams Wrongful Arrest (Detroit, 2020)
*   **Background:** The Detroit Police Department utilized commercial facial recognition software to identify a suspect in a shoplifting incident.
*   **Timeline:**
    *   *2018:* Shoplifting incident occurs; surveillance footage is captured.
    *   *2019:* Facial recognition algorithm flags Robert Williams' driver's license photo as a match.
    *   *2020:* Williams is arrested in front of his family; he is held for 30 hours before being released when detectives realize the facial match was incorrect.
*   **Stakeholders:** Robert Williams and his family, Detroit Police Department, ACLU Michigan.
*   **Decision Points:** DPD chose to arrest Williams based solely on the algorithmic photo match, violating internal guidelines that required secondary physical evidence before warrants were sought.
*   **What Happened:** The facial recognition algorithm misclassified Williams due to poor lighting in the surveillance footage and demographic error skews in the model's training dataset.
*   **Consequences:** Williams filed civil rights lawsuits; Detroit police implemented stricter human-in-the-loop validation policies.
*   **Discussion & Reflection Questions:**
    1.  Why did the police officers trust the algorithm's choice over the lack of supporting evidence?
    2.  Should police departments be banned from using facial recognition for public arrests?
*   **Sources for Instructors:** ACLU Michigan legal complaint: Williams v. City of Detroit (2020).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Students may think that algorithms actively "intend" to discriminate. Clarify that algorithms are statistical calculators; they have no consciousness, only data-fed probability weights.
*   **Accommodations & ELL Support:**
    *   *ELL Support:* Allow bilingual students to run the audit using their native languages (e.g., Spanish, Vietnamese) to inspect pronoun mappings.

---

### 8. Assessment

*   **Multiple Choice:**
    1. Why do translation systems often translate gender-neutral pronouns for "engineer" to "he"?
       *   (A) Computers are programmed by men to ignore women.
       *   *(B) Historical text databases contain more co-occurrences of male terms with engineering.*
       *   (C) Engineering requires masculine physical strength.
*   **Short Response:** Explain how autocomplete suggestions reflect historical stereotypes.
*   **Scenario Analysis:** You search "successful corporate executive" in image search, and 29 of the top 30 images show older white men in suits. Compare this to actual executive workforce data (30% female, 20% minority), and write a paragraph explaining how the search engine got this way and how to correct it.
*   **Rubric:**
    *   *Mastery Criteria:* Student calculates representation gaps, details the role of historical data in NLP model biases, and drafts a structured audit summary.

---

### 9. Portfolio Project: Algorithmic Audit Report

*   **Objective:** Students execute an audit on a local language or image system, write an executive summary, and compile a formal audit report.
*   **Format:** A structured report listing:
    1.  System audited (e.g., Google Translate, Bing Image Search).
    2.  Methodology (queries tested, sample sizes).
    3.  Tally table of demographic outputs.
    4.  Written analysis and recommendations for the developer.
*   **Significance:** Core entry for the civic action portfolio.

---

### 10. Cross-Curricular Connections

*   **Language Arts:** Analyzing syntax, pronouns, and semantics.
*   **Computer Science:** Natural Language Processing (NLP) and word embeddings.
*   **Civics:** Institutional bias and equal protection advocacy.

---
---

## Lesson 2: Facial Recognition and Municipal Surveillance Bans

### 1. Complete Instructor Overview

*   **Purpose:** Guide students to analyze the civil liberties risks of biometric surveillance. Students draft a formal municipal ordinance (based on Seattle or Portland models) to restrict police use of facial recognition.
*   **Educational Philosophy:** Critical civic action. Students map technology to constitutional rights (Fourth Amendment) and learn the mechanics of legislative drafting.
*   **Why This Lesson Exists:** Facial recognition is deployed in public spaces and housing units. High schoolers must understand the legal guardrails that govern surveillance to advocate for community privacy.
*   **Connection to Previous Lesson:** Moves from auditing software bias (Lesson 1) to drafting legislative bans (Lesson 2).
*   **Connection to Future Lesson:** Leads to Lesson 3 (Dynamic Pricing), expanding policy analysis from public surveillance to commercial algorithmic discrimination.
*   **Learning Science Rationale:** Scaffolded legislative writing. By using a structured template, students translate policy ideas into formal legal clauses, developing professional writing competencies.

---

### 2. Complete Instructor Script

**Instructor:** "Advocates, today we look at public space. When you walk down the street, are you entitled to privacy? Or can the government track your face and log your movements without a warrant? Under the Fourth Amendment of the U.S. Constitution, you are protected against unreasonable searches. 

But facial recognition technology has bypassed our traditional laws. By connecting high-resolution cameras to databases of driver's licenses, law enforcement can track thousands of citizens in real time. 

And as we saw in the case of Robert Williams, these algorithms make mistakes, particularly for individuals with darker skin tones. A false match can lead to wrongful arrest. 

So how do we protect our communities? We use municipal law. Cities like Boston, San Francisco, and Portland have passed ordinances banning city agencies from acquiring or using facial recognition. Today, we are going to draft a municipal surveillance ban ordinance for our City Council. Let's look at the sections we need."

---

### 3. Student Reading: Textbook Chapter

#### The Biometric Eye
Biometric surveillance refers to the automated tracking of individuals based on unique physiological traits, such as face geometry, iris patterns, or gait analysis. Facial recognition algorithms map key landmarks on a face (distance between eyes, nose shape) to create a digital "faceprint," comparing it against database records.

```
+------------------------------------+       +----------------------------+
|  SURVEILLANCE CAMERA INPUT         | ----> |  BIOMETRIC MATCH SYSTEM    |
|  Public Street Feed                |       |  Compares faceprint to     |
|                                    |       |  mugshot database          |
+------------------------------------+       +----------------------------+
```

#### Constitutional Violations
The public deployment of facial recognition triggers significant constitutional concerns:
*   **The Fourth Amendment:** Protects citizens against warrantless searches. Public tracking of a citizen's movements over long periods constitutes a search under the *Carpenter v. United States* Supreme Court precedent.
*   **The First Amendment:** Protects free speech and assembly. The knowledge that cameras are tracking faces at political rallies or protests has a chilling effect on civic expression.

#### Case Study: The Portland Biometric Bans (2020)
In September 2020, the City of Portland, Oregon, passed the strictest biometric regulations in the United States. The City Council passed two ordinances:
1.  **Ordinance 190093:** Banned all city bureaus, including the Portland Police Bureau, from acquiring or using facial recognition technology.
2.  **Ordinance 190094:** Banned private businesses (such as stores, hotels, and restaurants) from using facial recognition in public spaces.

The City Council acted after local advocacy groups gathered data showing that facial recognition software had higher error rates for Black and Asian residents, presenting a risk of discriminatory exclusion from public accommodations.

---

### 4. Visual Learning Components

*   **Infographic: Faceprint Landmark Mapping**
    *   *Visual Structure:* A photo of a student's face overlayed with a mesh grid of blue lines and circles (landmarks).
    *   *Annotations:* "Landmark 1: Interpupillary distance", "Landmark 2: Nose bridge height", "Landmark 3: Jawline curvature."
*   **Diagram: Legislative Structure of an Ordinance**
    *   *Visual Structure:* A pyramid block layout.
    *   *Base:* Title & Purpose.
    *   *Middle:* Definitions & Prohibitions.
    *   *Top:* Enforcement & Effective Date.

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Municipal Surveillance Mapper"**
    *   *Platform Functionality:* An interactive city map sandbox.
    *   *User Interaction:* Students see a mock city grid containing municipal buildings, public parks, and neighborhood streets.
    *   *Core Action:* Students place surveillance cameras on the grid. The simulator displays the tracking radius and maps the percentage of community movement logged. If the student places cameras near a community center or protest site without a warrant, the "First/Fourth Amendment Compliance Meter" drops into the red zone, triggering a warning report: "Constitutional Privacy Infringement Detected!"

---

### 6. Real Case Study

*   **Case Title:** The Oakland Privacy Coalition Campaign (2019)
*   **Background:** In 2019, the Oakland Privacy Advisory Commission worked with community organizations to draft an ordinance banning facial recognition use by the city.
*   **Timeline:**
    *   *2018:* Community members learn the Oakland Police Department is evaluating facial recognition contracts.
    *   *2019:* Public hearings are held by the Privacy Commission.
    *   *2019:* Oakland City Council votes unanimously to ban facial recognition.
*   **Stakeholders:** Oakland residents, Privacy Commission, local police, tech vendors.
*   **Decision Points:** City Council chose to enact a complete ban rather than a regulation framework because vendors could not prove zero-bias error rates across demographics.
*   **What Happened:** Community coalition members showed that facial recognition errors would disproportionately impact Oakland's diverse neighborhoods, leading to civil rights violations.
*   **Consequences:** Oakland became a national model for community-led privacy oversight, leading other Bay Area cities to follow.
*   **Discussion & Reflection Questions:**
    1.  Why did Oakland choose a complete ban instead of a licensing regulation?
    2.  How does a local Privacy Commission protect citizen rights?
*   **Sources for Instructors:** Oakland City Council Ordinance No. 13575 C.M.S. (2019).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Students may assume that private security cameras are subject to the Fourth Amendment. Clarify that the Fourth Amendment only restrains *government action*; private commercial surveillance is governed by local consumer privacy laws, not the Constitution.
*   **Accommodations & Differentiations:**
    *   *Accommodations:* Provide pre-written ordinance clauses (e.g., standard definitions section) to assist students with writing blocks.

---

### 8. Assessment

*   **Multiple Choice:**
    1. Why does public facial recognition violate the First Amendment?
       *   (A) It drains the battery of smart speakers.
       *   *(B) It has a chilling effect on people attending peaceful protests.*
       *   (C) It stops people from using search engines.
*   **Short Response:** Describe the difference between private commercial surveillance and government surveillance under the law.
*   **Scenario Analysis:** Your school wants to install facial recognition cameras at the front doors to track student attendance. Draft a 3-sentence statement explaining the privacy risks and proposing an alternative attendance tracking method.
*   **Rubric:**
    *   *Mastery Criteria:* Student identifies constitutional issues (First/Fourth Amendments), uses professional legislative terms, and drafts a structured ordinance clause.

---

### 9. Portfolio Project: Municipal Surveillance Ban Resolution

*   **Objective:** Students draft a formal resolution for City Council to ban municipal use of facial recognition.
*   **Format:** A structured legislative draft containing:
    1.  Title.
    2.  "Whereas" clauses (evidence-based justifications).
    3.  "Be it Resolved" clauses (prohibitions, scope).
    4.  Enforcement mechanism.
*   **Significance:** Core advocacy portfolio artifact.

---

### 10. Cross-Curricular Connections

*   **Law:** Constitutional law (First and Fourth Amendments).
*   **Government:** Municipal legislative procedures and local charters.

---
---

## Lessons 3–6: High School Pathway Core Outline

*   **Lesson 3: Dynamic Pricing and Algorithmic Redlining**
    *   *Textbook Reading:* Surge Exploitation. Details how delivery, ride-share, and retail algorithms fluctuate prices based on demographic data and neighborhood zip codes.
    *   *Script Focus:* "If an algorithm charges more for a ride because you live in a lower-income zip code, is that efficiency or redlining?"
    *   *Interactive Simulator:* **Pricing Surge Map** (alter demographics of neighborhoods to inspect pricing multipliers).
    *   *Portfolio Project:* Consumer Pricing Equity Report.
*   **Lesson 4: Preparing Civic Testimony**
    *   *Textbook Reading:* Speaking at City Hall. Explores public comment procedures, drafting testimonies, and time constraint strategies.
    *   *Script Focus:* "You have exactly two minutes to speak before the City Council. Every word must count. Let's structure your pitch."
    *   *Interactive Simulator:* **Public Comment Clock** (speech writer and pacing tool).
    *   *Portfolio Project:* Written Public Testimony.
*   **Lesson 5: Building a Coalition for Algorithmic Safety**
    *   *Textbook Reading:* Community Mobilizing. Explores community organizing frameworks, mapping allies, and running public meetings.
    *   *Script Focus:* "One voice is a whisper; a coalition is a megaphone. Let's map our community partners."
    *   *Interactive Simulator:* **Coalition Organizer Tool** (maps community stakeholders and resources).
    *   *Portfolio Project:* Community Mobilization Plan.
*   **Lesson 6: Simulating the City Council Hearing**
    *   *Textbook Reading:* The Public Vote. Explores voting protocols, committee reports, and defending proposals against objections.
    *   *Script Focus:* "Council members will ask tough questions. Prepare your answers, present your data, and advocate for our resolution."
    *   *Interactive Simulator:* **City Council Roleplay Engine** (facilitates mock hearings).
    *   *Portfolio Project:* Policy Pitch & Advocacy Brief.
