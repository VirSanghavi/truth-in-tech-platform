import { Curriculum, Program } from '../types/curriculum';

export const DEMO_PROGRAMS: Program[] = [
  {
    id: 'p-1',
    name: 'TruthInTech Flagship Educational Ecosystem',
    description: 'An award-winning national curriculum and community action pathway preparing students to audit, govern, and responsibly shape artificial intelligence in their own communities.'
  }
];

export const DEMO_CURRICULA: Curriculum[] = [
  {
    id: 'c-4',
    programId: 'p-1',
    name: 'Algorithmic Curiosity & Observation Guild (Elementary School)',
    description: 'An inquiry pathway for grades 3-5, guiding students to recognize algorithms in daily life and ask critical questions about how automated recommendations shape play.',
    targetAudience: 'Elementary school',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Observation', 'Smart Tools', 'Everyday Algorithms'],
    internalNotes: 'Official curriculum for elementary school chapters (grades 3-5). Emphasizes classroom observation and home logs.',
    units: [
      {
        id: 'u-e1',
        curriculumId: 'c-4',
        title: 'Unit 1: Everyday Smart Helpers',
        description: 'Exploring how automated tools make choices based on rules. Culminates in a smart helper map.',
        order: 1,
        lessons: [
          {
            id: 'l-e1',
            unitId: 'u-e1',
            title: 'Mapping Smart Helpers in Our School',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on identifying algorithms. Format: Field Investigation.',
            revisionHistory: [],
            tags: ['Everyday AI', 'Observation', 'Digital Literacy'],
            competencies: ['Understanding AI systems', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: ['Define an algorithm as a list of step-by-step instructions written by humans.', 'Identify smart systems in everyday environments.'],
              skills: ['Log and map daily technology interactions.'],
              judgment: ['Distinguish between human choices and machine executions.'],
              application: ['Draw a flow map of inputs and outputs of a classroom helper device.'],
              reflection: ['Reflect on how delegating tasks to machines changes how we learn.']
            },
            targetAgeGroup: '8-10 years',
            educationalLevel: 'Elementary school',
            difficulty: 'Beginner',
            format: 'Lab',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'None',
            keyConcepts: ['Algorithm', 'Smart Helper', 'Data Input', 'Human Designer'],
            essentialQuestions: ['What is happening when a machine makes a choice for us?', 'Why does it matter who wrote the rules?'],
            vocabulary: [
              { word: 'Algorithm', definition: 'A step-by-step list of instructions written by humans to tell a computer how to complete a task.' },
              { word: 'Smart Helper', definition: 'A machine or application that performs a specific job using instructions and data, like suggesting a video or routing traffic.' }
            ],
            instructionalExplanation: 'Algorithms are human instructions. Every automated decision begins with human design. When a tablet recommends a video, it follows rules written by a designer.',
            discussionQuestions: ['Who wrote the instructions for our school lights?', 'Can a robot think on its own?'],
            interactiveActivities: [
              {
                title: 'Smart Helper Flow Mapper',
                instructions: 'Use the interactive drag-and-drop tool to connect sensors to specific output rules.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Playlists and YouTube Kids Recommendations',
                description: 'The recommendation engine on YouTube Kids uses automated filtering algorithms to suggest the next cartoon.',
                discussionPrompt: 'How does the system decide what cartoon you should watch next, and who holds the power to shape that list?'
              }
            ],
            realWorldExamples: ['Smart speaker playing a song when it hears a voice command.'],
            debatePrompts: ['Should tablet screen limits be set by rules on the screen or by parents?'],
            reflectionQuestions: ['Which smart helpers in your home save you time? Which ones sometimes make mistakes?'],
            assessmentQuestions: [
              {
                question: 'Complete your Smart Helper Scavenger map and list the rules.',
                rubric: 'Examine student maps for: (1) Clear identification of at least two systems. (2) Accurate categorization of inputs/outputs.'
              }
            ],
            instructorGuidance: 'Keep language playful. Emphasize that all algorithms are created by people.',
            commonMisconceptions: ['Myth: Smart robots have real human brains. Fact: Smart systems only run mathematical instructions.'],
            accessibilityConsiderations: 'Provide large-print checklists for the scavenger hunt.',
            extensionActivities: ['Design a poster showing a helper robot and write five rules you would give it.'],
            materialsRequired: ['Classroom map templates', 'Scavenger checklists'],
            supportingResources: ['TruthInTech Elementary Curriculum Guide 1'],
            instructionalFormat: 'field investigations',
            portfolioArtifactName: 'Smart Helper Scavenger Map',
            portfolioArtifactDescription: 'A hand-drawn map of classroom automated helpers showing inputs (sensors/buttons) and outputs (actions), annotated with rules.',
            instructorScript: 'Welcome class! Today we are going to be technology detectives. When you walk into a room and the lights turn on, is there a tiny ghost flipping the switch? No! It is an algorithm. Let\'s go find them!',
            facilitationGuidance: '0-10m: Introduction. 10-40m: Scavenger hunt. 40-50m: Mapping. 50-60m: Reflection.',
            classroomManagement: 'Set clear boundaries for classroom exploration. Keep students in pairs.',
            studentWorksheet: 'Name of Smart Helper:\nWhere is it located?:\nWhat is the input (e.g. motion, button)?:\nWhat is the output (e.g. light, sound)?:\nWho wrote the rules?:',
            expectedStudentResponses: 'Student should identify a motion sensor light, input is body movement, output is light, human programmers wrote the rules.',
            interdisciplinaryConnections: ['Social Studies: Community infrastructure', 'Science: Sensors and energy'],
            localAdaptation: 'Adapt checklists to match devices available in your specific school building.'
          }
        ]
      }
    ]
  },
  {
    id: 'c-3',
    programId: 'p-1',
    name: 'The Community AI Inquiry Lab (Middle School)',
    description: 'An investigation and auditing program for grades 6-8, focusing on data representation, feed algorithms, and conducting school or local system audits.',
    targetAudience: 'Middle school',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Auditing', 'Inquiry', 'Data Bias'],
    internalNotes: 'Official curriculum for middle school chapters (grades 6-8). Focuses on systemic investigation and community stakeholder interviews.',
    units: [
      {
        id: 'u-m1',
        curriculumId: 'c-3',
        title: 'Unit 1: Social Feeds & Feedback Loops',
        description: 'Analyzing how engagement optimization affects representation, bias, and daily information diets.',
        order: 1,
        lessons: [
          {
            id: 'l-m1',
            unitId: 'u-m1',
            title: 'Who Feeds the Feed? Analyzing Recommendation Feeds',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on feedback loops. Format: Collaborative Mapping.',
            revisionHistory: [],
            tags: ['Social Feeds', 'Data Privacy', 'Media Literacy'],
            competencies: ['Understanding AI systems', 'Understanding privacy and data', 'Recognizing bias and limitations'],
            learningObjectives: {
              knowledge: ['Explain how recommendation feeds use user interaction data to maximize engagement.', 'Describe feedback loops.'],
              skills: ['Track and analyze how personal device interactions change subsequent feed outputs.'],
              judgment: ['Evaluate the tradeoffs between customized user convenience and information bubble creation.'],
              application: ['Formulate a personal digital governance plan to control algorithmic profiles.'],
              reflection: ['Reflect on how algorithms shape our perceptions of peer groups.']
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Intermediate',
            format: 'Discussion',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'None',
            keyConcepts: ['Recommendation Feed', 'Engagement Metric', 'Feedback Loop', 'Filter Bubble'],
            essentialQuestions: ['How do recommendation engines decide what we see next?'],
            vocabulary: [],
            instructionalExplanation: '',
            discussionQuestions: [],
            interactiveActivities: [],
            caseStudies: [],
            realWorldExamples: [],
            debatePrompts: [],
            reflectionQuestions: [],
            assessmentQuestions: [],
            instructorGuidance: '',
            commonMisconceptions: [],
            accessibilityConsiderations: '',
            extensionActivities: [],
            materialsRequired: [],
            supportingResources: []
          }
        ]
      }
    ]
  },
  {
    id: 'c-2',
    programId: 'p-1',
    name: 'High School Pathway (Grades 9-12)',
    description: 'Investigating algorithmic bias, writing formal policy resolutions, and testifying to municipal bodies.',
    targetAudience: 'High school',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Policy', 'Surveillance', 'Civic Action'],
    internalNotes: 'Focuses on systemic investigation and community stakeholder interviews.',
    units: [
      {
        id: 'u-h1',
        curriculumId: 'c-2',
        title: 'Unit 1: Algorithmic Systems & Civil Rights',
        description: 'Vetting automated systems and participating in public comment hearings.',
        order: 1,
        lessons: [
          {
            id: 'l-h1',
            unitId: 'u-h1',
            title: 'Auditing Algorithmic Bias in Real Time',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Real-time NLP auditing checks.',
            revisionHistory: [],
            tags: ['Linguistic Bias', 'NLP'],
            competencies: ['Understanding AI systems', 'Evaluating evidence'],
            learningObjectives: { knowledge: [], skills: [], judgment: [], application: [], reflection: [] },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Lab',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'None',
            keyConcepts: ['Linguistic Stereotype'],
            essentialQuestions: [],
            vocabulary: [],
            instructionalExplanation: '',
            discussionQuestions: [],
            interactiveActivities: [],
            caseStudies: [],
            realWorldExamples: [],
            debatePrompts: [],
            reflectionQuestions: [],
            assessmentQuestions: [],
            instructorGuidance: '',
            commonMisconceptions: [],
            accessibilityConsiderations: '',
            extensionActivities: [],
            materialsRequired: [],
            supportingResources: []
          }
        ]
      }
    ]
  },
  {
    id: 'c-1',
    programId: 'p-1',
    name: 'University Pathway (Undergrad / Grad)',
    description: 'Rigorous legal analysis, comparative international governance, and drafting professional regulatory proposals.',
    targetAudience: 'University students',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Law', 'Governance', 'Drafting'],
    internalNotes: 'Aimed at law, public policy, and computer science students.',
    units: [
      {
        id: 'u-u1',
        curriculumId: 'c-1',
        title: 'Unit 1: Algorithmic Public Auditing and Municipal Governance',
        description: 'Analyzing constitutional due process, biometrics, pricing redlining, and legislative drafting.',
        order: 1,
        lessons: [
          {
            id: 'l-u1-1',
            unitId: 'u-u1',
            title: 'Lesson 1: The Automated State & Due Process',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'First lesson in the digital platform series. Focuses on procedural due process in welfare automation.',
            revisionHistory: [],
            tags: ["Administrative Law", "Due Process", "Welfare Automation"],
            competencies: ["Understanding governance and accountability", "Reasoning about ethical tradeoffs"],
            learningObjectives: {
              knowledge: [
                "Define procedural due process under the 14th Amendment in the context of government benefits.",
                "Apply the Mathews v. Eldridge balancing test to evaluate the legality of automated decision systems."
              ],
              skills: [
                "Audit government benefit workflows to identify missing notice and human-in-the-loop safeguards."
              ],
              judgment: [
                "Evaluate the ethical and constitutional tradeoffs between state administrative efficiency and individual property rights."
              ],
              application: [
                "Draft a formal Due Process Compliance Memorandum reviewing a municipal benefit distribution algorithm."
              ],
              reflection: [
                "Consider how automated denials of support impact low-income and vulnerable populations."
              ]
            },
            targetAgeGroup: "18-24 years",
            educationalLevel: "University students",
            difficulty: "Advanced",
            format: "Seminar",
            estimatedDuration: "90 minutes",
            requiredPriorKnowledge: "None",
            keyConcepts: ["Procedural Due Process", "Mathews v. Eldridge Test", "Automated Decision System (ADS)", "Welfare Automation", "Property Interest"],
            essentialQuestions: [
              "How does the constitutional guarantee of due process restrict automated state actions?",
              "Who holds liability when an administrative algorithm makes a systemic error?"
            ],
            vocabulary: [
              {
                word: "Procedural Due Process",
                definition: "The constitutional requirement that the government must follow fair procedures before depriving a person of life, liberty, or property."
              },
              {
                word: "Mathews v. Eldridge Test",
                definition: "A three-prong balancing test used by courts to determine how much procedural protection is required before a government deprivation occurs."
              }
            ],
            instructionalExplanation: "# Lesson Introduction: The Rise of the Machine Caseworker\n\nImagine walking to your mailbox on a cold Tuesday afternoon. You open a letter from the state social services department. The letter does not list a caseworker's name or a phone number. Instead, a single computer-printed line states: 'Your monthly food assistance has been terminated due to an automated mismatch anomaly. You owe the state $4,500 in retroactive overpayments.' There is no explanation of what data was mismatched, no path to contact a human agent, and no direct appeal link.\n\nThis scenario is not a science fiction premise. Over the past two decades, state and municipal governments across the United States have outsourced their welfare, disability, and unemployment eligibility systems to automated decision systems (ADS). These automated systems crawl massive databases, match tax records, and flag eligibility status using complex predictive models. While these systems promise to reduce administrative overhead and accelerate processing times, they often bypass the foundational protections of the United States Constitution.\n\nAt the center of this legal challenge is the Fourteenth Amendment, which mandates that no state shall 'deprive any person of life, liberty, or property, without due process of law.' Under administrative law, public assistance is not a charitable gift; it is a protected property interest. Before a government agency can reduce or terminate a citizen's benefits, it must provide clear notice, a factual explanation, and an opportunity for a fair hearing. When we automate the caseworker, we risk automating the violation of civil rights.\n\n---\n\n# Detailed Instructional Content: Constitutional Limits of Automation\n\n### The 14th Amendment and the Property Interest\n\nIn the landmark case Goldberg v. Kelly (1970), the Supreme Court ruled that welfare benefits are a form of 'statutory entitlement' that constitutes property under the Due Process Clause. The court recognized that for a family living in poverty, the termination of benefits is a matters of basic survival. Therefore, due process requires a pre-termination evidentiary hearing where the recipient can confront witnesses and present evidence before an impartial decision-maker.\n\n### The Mathews v. Eldridge Balancing Test\n\nSix years later, the Supreme Court refined this standard in Mathews v. Eldridge (1976). Rather than requiring a full trial-like hearing for every administrative action, the court established a three-prong balancing test to determine the level of procedure required:\n\n1.  The Private Interest: The weight of the individual's interest affected by the official action.\n2.  The Risk of Error: The probability that the existing procedure will result in an incorrect decision, and the value of additional safeguards.\n3.  The Government's Interest: The fiscal and administrative burden of providing additional procedures.\n\nWhen a government agency deploys an automated decision system that terminates benefits without explanation or caseworker review, it severely skews this balance. The risk of error spikes because the 'black-box' nature of the system prevents applicants from identifying factual errors, while the private interest remains high.",
            discussionQuestions: [
              "Why did the Supreme Court define public benefits as a property interest?",
              "How does vendor proprietary code conflict with public records acts?"
            ],
            interactiveActivities: [
              {
                title: "The Due Process Workflow Auditor",
                instructions: "Vet the automated municipal welfare system logs. Connect caseworker review overrides to the database matching steps to prevent unconstitutional benefit cutoffs.",
                duration: "30 minutes"
              }
            ],
            caseStudies: [
              {
                title: "The Michigan MiDAS System Failure (2013-2015)",
                description: "In 2013, the Michigan Unemployment Insurance Agency deployed the MiDAS system to automate fraud detection. The system crawled databases, flagged mismatches, sent notices to old online accounts, and automatically charged claimants with fraud if they did not respond. Garnishments and 400% interest rates were assessed without caseworker review. An audit later revealed that 93% of the 40,000 fraud determinations were incorrect, resulting in bankruptcies and home foreclosures.",
                discussionPrompt: "What specific prongs of the Mathews balancing test did the MiDAS system violate, and how would you redesign the automated alert system?"
              }
            ],
            realWorldExamples: [
              "The Indiana welfare automation initiative in partnership with IBM (2007)."
            ],
            debatePrompts: [
              "Should public benefit systems be legally prohibited from using fully automated eligibility determinations?"
            ],
            reflectionQuestions: [
              "If you were falsely accused of fraud by an algorithm, how would you document your appeal without human caseworkers?"
            ],
            assessmentQuestions: [
              {
                question: "A state agency deploys an automated eligibility system for disability benefits that has an error rate of 12%. The agency provides no caseworker hotline. Apply the Mathews test. Which prong is the most critical vulnerability?",
                answers: [
                  "Prong 1: The state's budget is too low.",
                  "Prong 2: The high error rate and lack of hotlines create an unconstitutional risk of erroneous deprivation.",
                  "Prong 3: The government's interest overrides the individuals' claims."
                ],
                correctAnswer": "Prong 2: The high error rate and lack of hotlines create an unconstitutional risk of erroneous deprivation.",
                "rubric": "Grade short answers for (1) Identification of the Mathews balancing test prongs. (2) Logical application to database matching errors."
              }
            ],
            instructorGuidance: "# Facilitation Guidance: Mathews Test Application\n\n*   Focus: Guide students to calculate risk margins. Highlight that cost savings (Prong 3) never justify high error rates that deprive citizens of basic survival needs.",
            commonMisconceptions: [
              "Myth: Automated systems are objective and free of human error. Fact: Algorithms reflect database errors, outdated schemas, and human assumptions."
            ],
            accessibilityConsiderations: "All interactive scales and sliders support keyboard inputs and screen reader descriptions.",
            extensionActivities: [
              "Review the Colorado Department of Human Services automated benefit audits."
            ],
            materialsRequired: ["Mathews v. Eldridge case briefs", "Audit memo templates"],
            supportingResources: ["Center on Budget and Policy Priorities reports"],
            instructionalFormat: "case-based legal analysis",
            portfolioArtifactName: "Administrative Due Process Audit Memo",
            portfolioArtifactDescription: "A formal legal memorandum reviewing the constitutional compliance of a municipal automated benefit distribution workflow under Mathews v. Eldridge."
          },
          {
            id: 'l-u1-2',
            unitId: 'u-u1',
            title: 'Lesson 2: Biometric Surveillance & Constitutional Searches',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on public surveillance cameras, facial recognition, and the Fourth Amendment.',
            revisionHistory: [],
            tags: ["Biometrics", "Fourth Amendment", "Surveillance"],
            competencies: ["Understanding governance and accountability", "Evaluating evidence"],
            learningObjectives: {
              knowledge: [
                "Explain how the Fourth Amendment applies to automated biometric tracking in public spaces.",
                "Compare the reasonable expectation of privacy standard in physical spaces vs. continuous digital tracking."
              ],
              skills: [
                "Audit camera deployment plans against Fourth Amendment search warrant exceptions."
              ],
              judgment: [
                "Evaluate the security and civil liberties tradeoffs of municipal facial recognition systems."
              ],
              application: [
                "Draft a municipal surveillance ban ordinance regulating biometric database matching."
              ],
              reflection: [
                "Reflect on how public biometric logging impacts freedom of expression and assembly."
              ]
            },
            targetAgeGroup: "18-24 years",
            educationalLevel: "University students",
            difficulty: "Advanced",
            format: "Discussion",
            estimatedDuration: "90 minutes",
            requiredPriorKnowledge: "Lesson 1",
            keyConcepts: ["Fourth Amendment", "Surveillance", "Facial Recognition", "Carpenter Precedent", "Biometrics"],
            essentialQuestions: [
              "Does continuous public facial recognition tracking constitute a search under the Fourth Amendment?",
              "How do local ordinances regulate private and public biometric databases?"
            ],
            vocabulary: [
              {
                word: "Third-Party Doctrine",
                definition: "A legal rule stating that individuals have no reasonable expectation of privacy in information they voluntarily share with third parties."
              },
              {
                word: "Carpenter Precedent",
                definition: "The Supreme Court ruling that continuous digital tracking of a person's movements over time requires a warrant."
              }
            ],
            instructionalExplanation: "# Lesson Introduction: The Algorithmic Panopticon\n\nWhen you walk down a public street, are you entitled to remain anonymous? Under traditional legal doctrines, police officers can watch you in public because you expose your movements to anyone. But does this rule hold up when municipal networks connect thousands of high-definition street cameras to central facial recognition databases? These systems convert your face into a unique vector map, comparing it in real time against databases, creating a searchable log of your daily life.\n\n---\n\n# Detailed Instructional Content: Biometrics and the Constitution\n\n### The Fourth Amendment in the Digital Age\n\nThe Fourth Amendment protects citizens against 'unreasonable searches and seizures.' Historically, a search required physical trespass. In Katz v. United States (1967), the Supreme Court expanded this, protecting areas where a person has a 'reasonable expectation of privacy.'\n\n### The Carpenter Standard\n\nIn Carpenter v. United States (2018), the court evaluated whether cell site location history (CSLH) logs required a warrant. The court held that because cell phones track movements continuously, location logs reveal an intimate map of a person's life, demanding a search warrant. Continuous biometric facial tracking in public spaces presents an identical risk, demanding similar legal guardrails.",
            discussionQuestions: [
              "Does public surveillance chill First Amendment speech?",
              "Should municipal police be banned from using facial recognition?"
            ],
            interactiveActivities: [
              {
                title: "The Constitutional Shield Vetting Workspace",
                instructions: "Review police camera requests. Determine which deployments require search warrants under Carpenter and Katz.",
                duration: "30 minutes"
              }
            ],
            caseStudies: [
              {
                title: "The Detroit Police Facial Recognition Lawsuits (2020-2023)",
                description: "Detroit Police utilized facial recognition software to identify a suspect in a shoplifting case, leading to the wrongful arrest of Robert Williams in front of his family. The algorithm matched his driver's license photo despite low-resolution surveillance footage. Following ACLU lawsuits, Detroit updated policies, restricting facial recognition to investigative leads rather than probable cause for arrests.",
                discussionPrompt: "Why did the investigators rely on the algorithm's output over the lack of supporting evidence, and how does this show automation bias?"
              }
            ],
            realWorldExamples: [
              "The Portland private and public biometric bans (2020)."
            ],
            debatePrompts: [
              "Should municipal ordinances ban private businesses from using facial recognition on customers?"
            ],
            reflectionQuestions: [
              "How would you change your behavior in public if you knew every camera was logging your name?"
            ],
            assessmentQuestions: [
              {
                question: "Which legal precedent mandates a search warrant for continuous location tracking?",
                answers: [
                  "Katz v. United States",
                  "Carpenter v. United States",
                  "Mathews v. Eldridge"
                ],
                correctAnswer": "Carpenter v. United States",
                "rubric": "Check for correct identification of the Carpenter ruling."
              }
            ],
            instructorGuidance: "# Facilitation Guidance: Biometric Privacy\n\n*   Focus: Emphasize that the Fourth Amendment limits government surveillance; private database tracking requires municipal consumer privacy regulations.",
            commonMisconceptions: [
              "Myth: The Fourth Amendment protects you from private store cameras. Fact: The Fourth Amendment only limits government actors; private businesses are regulated by consumer privacy codes."
            ],
            accessibilityConsiderations: "All images have text alternatives for screen reader users.",
            extensionActivities: [
              "Draft a public comment regarding local traffic camera surveillance policies."
            ],
            materialsRequired: ["Carpenter v. United States case outlines", "Ordinance templates"],
            supportingResources: ["ACLU and Electronic Frontier Foundation surveillance reports"],
            instructionalFormat: "constitutional law analysis",
            portfolioArtifactName: "Municipal Biometric Regulation Ordinance Draft",
            portfolioArtifactDescription: "A complete municipal ordinance draft outlining restrictions on city department acquisitions of biometric and facial recognition software."
          },
          {
            id: 'l-u1-3',
            unitId: 'u-u1',
            title: 'Lesson 3: Algorithmic Redlining & Underwriting Audits',
            order: 3,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on financial lending algorithms, proxy variables, and credit auditing.',
            revisionHistory: [],
            tags: ["Lending", "Disparate Impact", "Underwriting"],
            competencies: ["Understanding AI systems", "Recognizing bias and limitations"],
            learningObjectives: {
              knowledge: [
                "Explain disparate impact and the four-fifths rule in credit underwriting.",
                "Identify how proxy variables (like zip codes) perpetuate historic redlining."
              ],
              skills: [
                "Calculate disparate impact ratios on credit underwriting datasets."
              ],
              judgment: [
                "Evaluate the fairness tradeoffs between loan default prediction accuracy and historical equity."
              ],
              application: [
                "Compile a Consumer Pricing Equity Assessment reviewing algorithmic lending models."
              ],
              reflection: [
                "Consider how credit exclusions affect generational family wealth."
              ]
            },
            targetAgeGroup: "18-24 years",
            educationalLevel: "University students",
            difficulty: "Advanced",
            format: "Lab",
            estimatedDuration: "90 minutes",
            requiredPriorKnowledge: "Lesson 2",
            keyConcepts: ["Disparate Impact", "Proxy Variable", "Algorithmic Redlining", "Four-Fifths Rule", "Credit Underwriting"],
            essentialQuestions: [
              "How do historical lending patterns bias modern credit models?",
              "How can a zip code act as an illegal proxy for race in finance?"
            ],
            vocabulary: [
              {
                word: "Disparate Impact",
                definition: "A legal doctrine referring to practices in employment or housing that are facially neutral but disproportionately exclude protected groups."
              },
              {
                word: "Proxy Variable",
                definition: "A data point that acts as a substitute for another variable (e.g. using zip code to predict race due to segregated neighborhoods)."
              }
            ],
            instructionalExplanation: "# Lesson Introduction: Digital Redlining\n\nFor generations, banks utilized physical maps marked with red ink to exclude minority neighborhoods from mortgages. Today, this practice—called redlining—is illegal. But while physical red ink is gone, algorithmic red ink has taken its place. Financial lending models process thousands of consumer variables to predict default risk. If these models utilize variables that correlate strongly with race or income (such as zip codes or subprime cards), the algorithm will generate disparate outcomes.\n\n---\n\n# Detailed Instructional Content: The Math of Fairness\n\n### The Four-Fifths Rule\n\nIn fair lending audits, regulators utilize the Four-Fifths Rule to identify disparate impact. The rule states that the selection rate for a protected demographic group must be at least 80% (0.80) of the selection rate for the group with the highest selection rate. If the ratio falls below 0.80, the system exhibits disparate impact.\n\n### Proxy Variables\n\nAlgorithms are designed to find correlations. If we delete direct race labels from a lending model, the model will find other variables that co-occur with race, such as a zip code. If the model penalizes specific zip codes to reduce default risk, it is functionally replicating racial redlining.",
            discussionQuestions: [
              "Can an algorithm be fair if the historical data it trains on is biased?",
              "Who should set the acceptable risk threshold for lending models?"
            ],
            interactiveActivities: [
              {
                title: "Underwriting Disparate Impact Auditor",
                instructions: "Audit the mortgage database. Calculate selection ratios across demographic groups and remove proxy variables that violate the 80% rule.",
                duration: "30 minutes"
              }
            ],
            caseStudies: [
              {
                title: "The Apple Card Credit Determination Investigation (2019)",
                description: "In 2019, users reported that the Apple Card algorithm (managed by Goldman Sachs) allocated significantly lower credit limits to women than to men with identical financial assets. While the bank stated that gender was not used as an input variable, audits revealed that the algorithm weighted secondary transaction variables that correlated with gendered spending patterns, producing disparate limits.",
                discussionPrompt: "How can a system generate gender-biased outcomes if developers do not explicitly include gender as an input variable?"
              }
            ],
            realWorldExamples: [
              "The Princeton Review geographic dynamic pricing investigation (2015)."
            ],
            debatePrompts: [
              "Should banks be required to open-source all credit underwriting models for public audits?"
            ],
            reflectionQuestions: [
              "How would your family life change if you were denied a mortgage based on your neighborhood history?"
            ],
            assessmentQuestions: [
              {
                question: "A mortgage algorithm approves 60% of Black applicants and 80% of white applicants. Calculate the disparate impact ratio and determine compliance.",
                answers: [
                  "Ratio: 0.75. Non-compliant (fails the 80% rule).",
                  "Ratio: 1.33. Compliant.",
                  "Ratio: 0.80. Compliant."
                ],
                correctAnswer": "Ratio: 0.75. Non-compliant (fails the 80% rule).",
                "rubric": "Assess short answers for step-by-step ratio calculations."
              }
            ],
            instructorGuidance: "# Facilitation Guidance: Disparate Impact Math\n\n*   Focus: Ensure students write out the mathematical steps for the four-fifths calculation: divide the minority rate by the majority rate, then compare to 0.80.",
            commonMisconceptions: [
              "Myth: Removing race data from a model prevents racial bias. Fact: Algorithms find proxies (zip codes, universities) that recreate racial disparities."
            ],
            accessibilityConsiderations: "All math equations are formatted in clean text with audio descriptions.",
            extensionActivities: [
              "Review the CFPB reports on credit scoring bias."
            ],
            materialsRequired: ["Workforce demographics datasets", "Calculator templates"],
            supportingResources: ["Consumer Financial Protection Bureau (CFPB) credit reports"],
            instructionalFormat: "quantitative policy audit",
            portfolioArtifactName: "Consumer Pricing Equity Assessment",
            portfolioArtifactDescription: "An empirical audit document mapping demographic selection ratios, proxy correlation coefficients, and compliance with the 80% disparate impact rule."
          },
          {
            id: 'l-u1-4',
            unitId: 'u-u1',
            title: 'Lesson 4: Model Cards & Technical Metadata Analysis',
            order: 4,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on technical documentation, NIST standard frameworks, and system evaluation.',
            revisionHistory: [],
            tags: ["Metadata", "Model Cards", "NIST Framework"],
            competencies: ["Understanding AI systems", "Communicating about technology responsibly"],
            learningObjectives: {
              knowledge: [
                "Explain the structure and purpose of a Model Card in system documentation.",
                "Identify system limitations, dataset provenance, and performance telemetry under the NIST standard framework."
              ],
              skills: [
                "Audit technical system telemetry logs to identify drift and data anomalies."
              ],
              judgment: [
                "Evaluate the adequacy of system disclosure cards for public transparency compliance."
              ],
              application: [
                "Compile a Model Card Vetting Brief for a municipal software deployment proposal."
              ],
              reflection: [
                "Consider how clear technical disclosures prevent institutional complacency."
              ]
            },
            targetAgeGroup: "18-24 years",
            educationalLevel: "University students",
            difficulty: "Advanced",
            format: "Workshop",
            estimatedDuration: "90 minutes",
            requiredPriorKnowledge: "Lesson 3",
            keyConcepts: ["Model Card", "NIST AI RMF", "System Telemetry", "Dataset Provenance", "Performance Drift"],
            essentialQuestions: [
              "What technical metadata is required to verify a system's safety?",
              "How do system cards prevent the deployment of unvetted machine learning models?"
            ],
            vocabulary: [
              {
                word: "Model Card",
                definition: "A short document providing structured, standardized info about a machine learning model's performance, datasets, and limitations."
              },
              {
                word: "NIST AI RMF",
                definition: "The National Institute of Standards and Technology AI Risk Management Framework, a voluntary system safety guideline."
              }
            ],
            instructionalExplanation: "# Lesson Introduction: Technical Transparency\n\nWhen a city purchases a fleet of police cars, we receive detailed manuals. But when a city purchases a machine learning model to route school buses or schedule municipal courts, we often receive nothing but a sales brochure. To resolve this, tech pioneers have designed Model Cards—standardized technical labels that document model inputs, training data demographics, accuracy margins, and critical limitations.\n\n---\n\n# Detailed Instructional Content: Standardized Model Metadata\n\n### The Structure of a Model Card\n\nOriginally proposed by Margaret Mitchell and Timnit Gebru, Model Cards standardize machine learning documentation. A complete card contains Model Details, Intended Use, Factors, Metrics, Training Data, and Ethical Considerations.\n\n### The NIST Risk Management Framework\n\nThe NIST AI RMF structures risk management into four core functions:\n*   Govern: Establish a culture of risk management.\n*   Map: Identify contexts, limitations, and risks.\n*   Measure: Test and analyze system performance and bias metrics.\n*   Manage: Implement risk-mitigation safeguards and logs.",
            discussionQuestions: [
              "Should model cards be legally mandated for all public sector technology acquisitions?",
              "How can a model card protect a developer from liability?"
            ],
            interactiveActivities: [
              {
                title: "Model Card Sandbox",
                instructions: "Build and audit a complete Model Card for a municipal traffic router. Identify missing dataset descriptors and log performance parameters.",
                duration: "30 minutes"
              }
            ],
            caseStudies: [
              {
                title: "The GPT-4 System Card Vetting",
                description: "Upon launching GPT-4, OpenAI released a 90-page System Card documenting safety testing, red-teaming audits, risks (e.g., cyberattacks, bias), and implemented safeguards. This documentation set a standard for large language model disclosures, allowing researchers to study model safety risks.",
                discussionPrompt: "What is the value of a system card to external security researchers, and what limitations does self-reporting introduce?"
              }
            ],
            realWorldExamples: [
              "Google Model Card releases for Face Detection models (2020)."
            ],
            debatePrompts: [
              "Are voluntary frameworks like the NIST AI RMF sufficient to guarantee public safety without binding federal laws?"
            ],
            reflectionQuestions: [
              "What information would you want to see on a label for an AI model that grades your essays?"
            ],
            assessmentQuestions: [
              {
                question: "Which section of a Model Card documents the demographic makeup of the training data?",
                answers: [
                  "Intended Use",
                  "Metrics",
                  "Training Data"
                ],
                correctAnswer": "Training Data",
                "rubric": "Verify correct matching of model card components."
              }
            ],
            instructorGuidance: "# Facilitation Guidance: Documentation Vetting\n\n*   Focus: Emphasize that model cards must list when the system fails (limitations) just as clearly as they list accuracy rates.",
            commonMisconceptions: [
              "Myth: A model card is a marketing brochure. Fact: A model card is a technical risk disclosure sheet; it must outline failure modes."
            ],
            accessibilityConsiderations: "The document builder form features keyboard shortcuts for quick navigation.",
            extensionActivities: [
              "Review the Hugging Face model repository cards for active models."
            ],
            materialsRequired: ["NIST AI RMF templates", "Sample model cards"],
            supportingResources: ["Hugging Face Model Card documentation guides"],
            instructionalFormat: "technical documentation audit",
            portfolioArtifactName: "Technical Model Card Vetting Brief",
            portfolioArtifactDescription: "A technical audit report reviewing a machine learning model's training data representation, accuracy metrics, and boundary constraints under NIST standards."
          },
          {
            id: 'l-u1-5',
            unitId: 'u-u1',
            title: 'Lesson 5: Legislative Drafting & Public Testimony',
            order: 5,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Final capstone lesson. Focuses on legislative drafting, public hearings, and civic advocacy.',
            revisionHistory: [],
            tags: ["Advocacy", "Legislative Drafting", "Public Comment"],
            competencies: ["Participating in informed public discussion", "Communicating about technology responsibly"],
            learningObjectives: {
              knowledge: [
                "Explain the legislative structure of a municipal ordinance (title, scope, enforcement).",
                "Describe the rules and time constraints of public comment procedures at city council hearings."
              ],
              skills: [
                "Draft legally precise regulatory clauses and public testimonies."
              ],
              judgment: [
                "Evaluate the effectiveness of different civic advocacy approaches (e.g. litigation, public education, direct testimony)."
              ],
              application: [
                "Draft a complete Written Public Testimony and policy pitch brief."
              ],
              reflection: [
                "Consider your role and agency as a civic participant in technology governance."
              ]
            },
            targetAgeGroup: "18-24 years",
            educationalLevel: "University students",
            difficulty: "Advanced",
            format: "Seminar",
            estimatedDuration: "90 minutes",
            requiredPriorKnowledge: "Lesson 4",
            keyConcepts: ["Ordinance Structure", "Public Comment", "Civic Testimony", "Advocacy Brief", "Enacting Clause"],
            essentialQuestions: [
              "How do local citizens translate tech concerns into binding municipal regulations?",
              "What strategies ensure that public testimony influences elected officials?"
            ],
            vocabulary: [
              {
                word: "Enacting Clause",
                definition: "The formal phrase in a bill stating that the legislature authorizes the following text as law."
              },
              {
                word: "Public Comment",
                definition: "A designated period during public meetings where residents can address governing bodies directly."
              }
            ],
            instructionalExplanation: "# Lesson Introduction: Taking the Floor\n\nAll your work in this unit—auditing due process, analyzing biometrics, calculating disparate impact, and reviewing model cards—leads to this moment: civic action. In a democracy, technical expertise is meaningless if it remains locked in a lab. To protect public safety and civil rights, we must translate technical findings into binding laws. Today, we step into the halls of government, learning how to draft local ordinances and deliver testimonies that influence policy.\n\n---\n\n# Detailed Instructional Content: Civic Actions & Legislative Precision\n\n### The Anatomy of an Ordinance\n\nA municipal ordinance is local law. To be enforceable, it must follow a precise legislative structure: Title, Enacting Clause, Definitions, Prohibitions, Scope, and Enforcement.\n\n### Delivering Effective Testimony\n\nAt city council hearings, citizens are typically allocated exactly two to three minutes to deliver public comments. To influence lawmakers, your testimony must have: The Hook, The Data, The Story, and The Ask.",
            discussionQuestions: [
              "What makes local municipal policy more accessible than federal legislation?",
              "How can grassroots coalitions build technical auditing capacity?"
            ],
            interactiveActivities: [
              {
                title: "Interactive Legislative Editor",
                instructions: "Draft and edit key clauses for a municipal algorithmic registry bill. Verify definition terms to close vendor loopholes.",
                duration: "30 minutes"
              }
            ],
            caseStudies: [
              {
                title: "The Oakland Privacy Commission Ordinance (2019)",
                description: "In 2019, the Oakland Privacy Advisory Commission worked with local advocacy groups to draft a municipal ban on facial recognition. Grassroots organizers packed public hearings, delivered testimonies detailing database errors, and successfully secured a unanimous vote. The ordinance established a model for community-led technology oversight panels, showing the power of local civic advocacy.",
                discussionPrompt: "Why did local organizing succeed in passing this ban where federal legislation has stalled?"
              }
            ],
            realWorldExamples: [
              "The Boston City Council public hearings on facial recognition bans (2020)."
            ],
            debatePrompts: [
              "Should public comment procedures be updated to allow virtual, pre-recorded video submissions at all council meetings?"
            ],
            reflectionQuestions: [
              "What local algorithmic issue in your city (e.g., traffic routing, housing) would you testify about?"
            ],
            assessmentQuestions: [
              {
                question: "Which component of an ordinance defines the specific penalties for system non-compliance?",
                answers: [
                  "Definitions",
                  "Enforcement & Remedies",
                  "Enacting Clause"
                ],
                correctAnswer": "Enforcement & Remedies",
                "rubric": "Verify understanding of legislative drafting structures."
              }
            ],
            instructorGuidance: "# Facilitation Guidance: Public Testimony Prep\n\n*   Focus: Force students to read their testimonies aloud with a timer. Help them edit filler phrases to keep the final speech under 120 seconds.",
            commonMisconceptions: [
              "Myth: You must be a lawyer to draft local policy or testify. Fact: Local governments rely on testimonies from ordinary residents, students, and community advocates."
            ],
            accessibilityConsiderations: "The speech editor supports voice-to-text input dictation for students with writing accommodations.",
            extensionActivities: [
              "Review the public video records of your local City Council public comment hearings."
            ],
            materialsRequired: ["City council comment guides", "Testimony draft sheets"],
            supportingResources: ["Oakland Privacy legislative templates and organizing guides"],
            instructionalFormat: "legislative advocacy seminar",
            portfolioArtifactName: "Written Public Testimony & Advocacy Brief",
            portfolioArtifactDescription: "A complete public comment speech draft and evidence brief prepared for a municipal committee hearing, structured for a 120-second delivery."
          }
        ]
      }
    ]
  },
  {
    id: 'c-5',
    programId: 'p-1',
    name: 'Adult & Community Education Pathway',
    description: 'Consumer rights defense, safety from automated scammers, and understanding digital labor rights.',
    targetAudience: 'Adult/community education',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Consumer Rights', 'Security', 'Advocacy'],
    internalNotes: 'Community workshop series.',
    units: [
      {
        id: 'u-a1',
        curriculumId: 'c-5',
        title: 'Unit 1: Consumer Agency & Personal Protection',
        description: 'Auditing personal scoring tools and setting home boundaries.',
        order: 1,
        lessons: [
          {
            id: 'l-a1',
            unitId: 'u-a1',
            title: 'Credit Scoring and You',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Consumer credit dispute template guide.',
            revisionHistory: [],
            tags: ['Finance', 'Consumer Protection'],
            competencies: ['Reasoning about ethical tradeoffs'],
            learningObjectives: { knowledge: [], skills: [], judgment: [], application: [], reflection: [] },
            targetAgeGroup: 'Adults',
            educationalLevel: 'Adult/community education',
            difficulty: 'Beginner',
            format: 'Workshop',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'None',
            keyConcepts: ['FCRA Rights'],
            essentialQuestions: [],
            vocabulary: [],
            instructionalExplanation: '',
            discussionQuestions: [],
            interactiveActivities: [],
            caseStudies: [],
            realWorldExamples: [],
            debatePrompts: [],
            reflectionQuestions: [],
            assessmentQuestions: [],
            instructorGuidance: '',
            commonMisconceptions: [],
            accessibilityConsiderations: '',
            extensionActivities: [],
            materialsRequired: [],
            supportingResources: []
          }
        ]
      }
    ]
  }
];
