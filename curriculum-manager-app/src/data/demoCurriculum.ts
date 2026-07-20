import { Curriculum, Program } from '../types/curriculum';

export const DEMO_PROGRAMS: Program[] = [
  {
    id: 'p-1',
    name: 'TruthInTech Academy',
    description: 'Empowering youth to lead the future of responsible technology, evidence-based AI policy, and ethical algorithms.'
  }
];

export const DEMO_CURRICULA: Curriculum[] = [
  {
    id: 'c-1',
    programId: 'p-1',
    name: 'AI Ethics, Safety, and Democratic Governance (DEMO)',
    description: 'A comprehensive curriculum designed to educate students and future facilitators on the mechanics of artificial intelligence, algorithmic bias, generative misinformation, privacy, and systemic policy solutions.',
    targetAudience: 'High school',
    version: '2.0.0-demo',
    status: 'approved',
    tags: ['AI Ethics', 'AI Governance', 'Policy', 'Digital Literacy', 'Public Interest Tech'],
    internalNotes: 'This is demonstration content structured around our rigorous curriculum mapping system. TruthInTech administrators can replace or modify this content as needed before exporting.',
    units: [
      {
        id: 'u-1',
        curriculumId: 'c-1',
        title: 'Unit 1: Foundations of Artificial Intelligence',
        description: 'Demystifying what artificial intelligence actually is, how it has evolved, and the basic principles of how machines learn from data.',
        order: 1,
        lessons: [
          {
            id: 'l-1',
            unitId: 'u-1',
            title: 'What Artificial Intelligence Is',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            tags: ['Foundations', 'History', 'ML vs AI'],
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Beginner',
            format: 'Lecture',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Basic literacy and comfort using web browsers and computational tools. No programming background required.',
            
            // Program mapping
            competencies: [
              'Understanding AI systems',
              'Communicating about technology responsibly'
            ],

            // Structured learning outcomes
            learningObjectives: {
              knowledge: [
                'Understand the definition of Artificial Narrow Intelligence (ANI) vs. AGI.',
                'Understand the shift from symbolic rules (GOFAI) to statistical learning.'
              ],
              skills: [
                'Classify modern applications as narrow AI, rule-based systems, or science fiction.',
                'Identify AI components in daily software products.'
              ],
              judgment: [
                "Deconstruct marketing claims about 'sentient' or 'conscious' AI systems.",
                'Evaluate whether passing the Turing Test implies true comprehension.'
              ],
              application: [
                'Examine a standard smartphone autocomplete utility and explain how its narrow statistical correlations generate predictions.'
              ],
              reflection: [
                "Consider how human agency is affected when we refer to statistical pattern matching as 'machine intelligence'."
              ]
            },

            keyConcepts: [
              'Artificial Narrow Intelligence (ANI)',
              'Artificial General Intelligence (AGI)',
              'Heuristics vs. Machine Learning',
              'The Turing Test'
            ],
            essentialQuestions: [
              'What does it mean for a machine to be "intelligent"?',
              'Why is it important to distinguish between marketing hype and actual AI technical capabilities?'
            ],
            vocabulary: [
              { word: 'Artificial Intelligence', definition: 'The simulation of human intelligence processes by machines, especially computer systems.' },
              { word: 'Narrow AI', definition: 'AI systems designed and trained for a particular task, such as translation or playing chess, without general cognitive abilities.' },
              { word: 'Symbolic AI', definition: 'An early approach to AI based on high-level human-readable representations of problems, logic, and search (rule-based).' }
            ],
            instructionalExplanation: `### Introduction to AI Core Concepts\n\nArtificial Intelligence (AI) is often spoken of as a single, uniform technology, but it is actually an umbrella term for a diverse suite of methods and technologies. At its core, AI refers to machines performing tasks that would historically require human cognitive capabilities, such as recognizing speech, identifying objects, or making complex predictions.\n\n#### The Two Main Categories of AI\n1. **Artificial Narrow Intelligence (ANI)**: These are systems built to perform specific, well-defined tasks. A modern grammar checker, self-driving lane-assist, or facial recognition system is narrow. It cannot write a physics paper if it was trained on face images.\n2. **Artificial General Intelligence (AGI)**: This represents a theoretical system that can perform any intellectual task a human can, possessing self-awareness, common sense, and general adaptability. **AGI does not exist today**, despite promotional claims by technology companies.\n\n#### Symbolic AI vs. Machine Learning\nIn the 20th century, AI was dominated by **Symbolic AI** (also called Good Old-Fashioned AI or GOFAI). Engineers wrote explicit "if-then" rules to instruct systems. If a user inputs "hello," then output "hi." Today, AI has shifted to **Machine Learning**, where we feed algorithms large datasets, and the machine identifies statistical patterns rather than following hardcoded rules.`,
            discussionQuestions: [
              'If a chatbot passes the Turing Test by convincing you it is human, does it actually understand what it is saying?',
              'Why do media outlets and marketing campaigns often frame Narrow AI as if it were AGI?'
            ],
            interactiveActivities: [
              {
                title: 'The AI Myth-Busters Sorting Game',
                instructions: 'Divide the class into small groups. Present them with cards representing different technologies (e.g., self-driving cars, sentient robots from movies, chess computers, automatic spam filters). Have them classify each card as "Narrow AI," "Symbolic AI," or "AGI/Sci-Fi Fiction" and defend their decisions.',
                duration: '15 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Deep Blue vs. Garry Kasparov (1997)',
                description: 'In 1997, IBM\'s Deep Blue defeated world chess champion Garry Kasparov. Deep Blue did not "think" or understand chess; it used massive computing power to evaluate up to 200 million positions per second using heuristic rules written by human grandmasters.',
                discussionPrompt: 'Does Deep Blue\'s victory demonstrate machine intelligence, or is it merely a triumph of human engineering and brute-force computation?'
              }
            ],
            realWorldExamples: [
              'Smartphone autocomplete suggestions predicting your next word based on previous typing behavior.',
              'Streaming recommendation algorithms suggesting music based on listening patterns of similar users.'
            ],
            debatePrompts: [
              'Should we restrict technology companies from advertising their software as "intelligent" if the software is strictly statistical machine learning?'
            ],
            reflectionQuestions: [
              'What AI system do you interact with most frequently in your daily life, and how would it change if it suddenly stopped working?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is the best definition of Artificial Narrow Intelligence (ANI)?',
                answers: [
                  'A machine that has self-awareness and human-like emotions.',
                  'An AI system built and trained to perform a single, specific task.',
                  'A computer program that operates entirely on human-defined if-then rules.',
                  'A robot capable of physically navigating any human environment.'
                ],
                correctAnswer: 'An AI system built and trained to perform a single, specific task.',
                rubric: 'Multiple choice question testing definition retention.'
              }
            ],
            instructorGuidance: 'Emphasize to students that contemporary AI does not possess feelings, consciousness, or true comprehension. Use terms like "statistical pattern matching" instead of "thinking" to anchor their understanding in realistic terms.',
            commonMisconceptions: [
              'Myth: AI systems understand the meaning of the content they produce. Fact: AI matches statistical correlations; it has no semantic understanding of words or images.'
            ],
            accessibilityConsiderations: 'Provide alt-text descriptions for any diagrams. Allow oral representation for students with writing difficulties during the myth-busters activity.',
            extensionActivities: [
              'Have students research the history of the "AI Winter"—periods when AI research funding dried up due to overpromising and underdelivering—and write a short paragraph comparing those periods to today\'s AI boom.'
            ],
            materialsRequired: [
              'Printed classification cards for the sorting activity',
              'Projector for displaying slides',
              'Whiteboard and markers'
            ],
            supportingResources: [
              'TruthInTech Foundations Slide Deck (Deck-01)',
              'Turing Test Demonstration Video link (video-turing)'
            ],
            internalNotes: 'Initial draft approved. This lesson sets up the distinction between symbolic rules and data-driven learning, which is critical for Lesson 2.',
            revisionHistory: [
              {
                id: 'rev-1',
                timestamp: '2026-07-10T10:00:00Z',
                author: 'Jane Doe (Curriculum Director)',
                changeDescription: 'Initial creation of Lesson 1 under the refactored structured objectives architecture.',
                version: '1.0.0'
              }
            ]
          },
          {
            id: 'l-2',
            unitId: 'u-1',
            title: 'How AI Systems Learn from Data',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            tags: ['Foundations', 'Machine Learning', 'Data Science'],
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 1 (What Artificial Intelligence Is) or equivalent basic knowledge of narrow AI.',
            
            // Program mapping
            competencies: [
              'Understanding AI systems',
              'Understanding privacy and data'
            ],

            // Structured learning outcomes
            learningObjectives: {
              knowledge: [
                'Explain the role of data in training machine learning models.',
                'Compare supervised, unsupervised, and reinforcement learning.'
              ],
              skills: [
                'Build a visual flow diagram of neural network layers (inputs, weights, node computations, outputs).',
                'Differentiate between labeled and unlabeled datasets.'
              ],
              judgment: [
                'Analyze the limitations of training data and identify where poor data representation results in model failure.'
              ],
              application: [
                'Simulate the training loops of a simple classifier using manual node calculations (weight adjustments).'
              ],
              reflection: [
                'Reflect on the ownership of public media and creative works when collected without explicit consent for AI model training.'
              ]
            },

            keyConcepts: [
              'Training Data',
              'Supervised Learning',
              'Unsupervised Learning',
              'Neural Networks',
              'Feature Extraction'
            ],
            essentialQuestions: [
              'How does an algorithm learn from examples rather than instructions?',
              'What happens to an AI system if the training data is low-quality or incomplete?'
            ],
            vocabulary: [
              { word: 'Training Data', definition: 'The initial dataset used to train a machine learning algorithm, allowing it to learn patterns and make predictions.' },
              { word: 'Supervised Learning', definition: 'A type of machine learning where the model is trained on labeled data (input-output pairs).' },
              { word: 'Unsupervised Learning', definition: 'A type of machine learning where the algorithm searches for patterns in data that does not have pre-existing labels.' },
              { word: 'Neural Network', definition: 'A computational model inspired by the structure of biological brains, consisting of interconnected nodes (neurons) in layers.' }
            ],
            instructionalExplanation: `### The Mechanics of Data-Driven Learning\n\nIn classical computer science, programs take in input data and rules, producing output. In **Machine Learning (ML)**, we feed input data and desired outputs (labels) into the machine, which then outputs the *rules* or patterns that map one to the other.\n\n#### The Three Primary Paradigms of Machine Learning\n\n1. **Supervised Learning**: The algorithm is given "labeled" training data. For example, to train a spam filter, we give it 10,000 emails labeled "Spam" and 10,000 emails labeled "Not Spam." The model learns which keywords and patterns correlate with spam.\n2. **Unsupervised Learning**: The algorithm is given unlabeled data and tasked with finding structures on its own. For example, clustering customers into market segments based on purchasing history without predefined category labels.\n3. **Reinforcement Learning**: An agent learns by interacting with an environment, receiving "rewards" for correct actions and "penalties" for mistakes (e.g., teaching an AI to play a video game through trial and error).\n\n#### What is a Neural Network?\nDeep learning uses artificial neural networks. When an image of a cat is inputted, it is converted into pixel values (numbers). These numbers pass through layers of virtual neurons. Each neuron performs a mathematical operation, passing its result to the next layer. The final layer outputs a probability (e.g., "95% probability this is a cat"). If the network is wrong, it adjusts the mathematical weights of its connections via backpropagation until it improves.`,
            discussionQuestions: [
              'If you train an AI model to detect skin cancer using images that only include light-skinned patients, how will it perform on dark-skinned patients?',
              'Is a machine learning model capable of generating original thought, or is it always limited by its training data?'
            ],
            interactiveActivities: [
              {
                title: 'Paper Neuron Simulation',
                instructions: 'Assign students to represent individual neurons in a simple 3-layer neural network. Hand inputs (slips of paper with numbers) to the input layer. Have them perform a basic addition/multiplication rule and pass the output to the next layer. The final layer checks the output against a target answer and tells the network to "adjust weights" (rules) up or down.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Google Quick, Draw!',
                description: 'Google developed an online game where players are prompted to draw an object (e.g., a bicycle) and an AI tries to guess the drawing in under 20 seconds. The model is trained on millions of drawings contributed by users globally, learning the common shapes that represent a bicycle.',
                discussionPrompt: 'How does cultural background affect how people draw objects, and how might that influence what the AI recognizes?'
              }
            ],
            realWorldExamples: [
              'Medical AI models trained on chest X-rays to detect pneumonia.',
              'Credit card fraud detection systems identifying unusual transaction patterns.'
            ],
            debatePrompts: [
              'Should tech platforms be legally required to compensate creators when they use public art, writings, or social media posts as training data?'
            ],
            reflectionQuestions: [
              'Think about a skill you learned recently. Did you learn it through supervised guidance (like a teacher), unsupervised discovery (figuring it out), or reinforcement (trial and error)? How does that compare to AI training?'
            ],
            assessmentQuestions: [
              {
                question: 'What is the main difference between Supervised and Unsupervised Learning?',
                answers: [
                  'Supervised learning requires human oversight during execution; unsupervised does not.',
                  'Supervised learning uses labeled training data; unsupervised learning finds patterns in unlabeled data.',
                  'Supervised learning is only used for robotics; unsupervised is used for text prediction.',
                  'Supervised learning is rule-based; unsupervised learning is statistical.'
                ],
                correctAnswer: 'Supervised learning uses labeled training data; unsupervised learning finds patterns in unlabeled data.',
                rubric: 'Ensures understanding of the core distinction between the two primary learning paradigms.'
              }
            ],
            instructorGuidance: 'Avoid getting bogged down in complex mathematics. Focus on the concept that data acts as the "textbook" for the machine, and the model is only as good as the textbook it is given.',
            commonMisconceptions: [
              'Myth: Neural networks work exactly like the human brain. Fact: Neural networks are simplified mathematical approximations; they lack biological complexity, biological feedback loops, and organic understanding.'
            ],
            accessibilityConsiderations: 'For the paper neuron simulation, ensure math equations are simple (single-digit addition) and provide physical print-outs in large font sizes.',
            extensionActivities: [
              'Students can play with Google\'s Teachable Machine (a free online tool) to train their own image classifier using their webcam, observing how changing the training data changes the model\'s predictions.'
            ],
            materialsRequired: [
              'Pre-written math instruction cards for the "Paper Neuron" activity',
              'Webcam-enabled computer (optional, for Teachable Machine demo)'
            ],
            supportingResources: [
              'Paper Neuron math worksheets (Printout-ML1)',
              'Google Teachable Machine online app guide (Web-Teachable)'
            ],
            internalNotes: 'High-quality foundation. Feeds directly into Unit 2 on Algorithmic Bias.',
            revisionHistory: [
              {
                id: 'rev-2',
                timestamp: '2026-07-11T14:30:00Z',
                author: 'Jane Doe (Curriculum Director)',
                changeDescription: 'Added Quick Draw case study and Teachable Machine extension activity.',
                version: '1.0.0'
              }
            ]
          }
        ]
      },
      {
        id: 'u-2',
        curriculumId: 'c-1',
        title: 'Unit 2: Algorithmic Ethics and Social Impact',
        description: 'Examining the ethical dimensions of AI systems, how human biases slip into algorithms, and the societal consequences of automated decisions.',
        order: 2,
        lessons: [
          {
            id: 'l-3',
            unitId: 'u-2',
            title: 'Bias and Fairness',
            order: 1,
            version: '1.0.0',
            status: 'under review',
            tags: ['Ethics', 'Bias', 'Social Justice'],
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Discussion',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Lesson 2 (How AI Systems Learn from Data) is strongly recommended to understand training datasets.',
            
            // Program mapping
            competencies: [
              'Recognizing bias and limitations',
              'Reasoning about ethical tradeoffs'
            ],

            // Structured learning outcomes
            learningObjectives: {
              knowledge: [
                'Define algorithmic bias and identify its major sources (historical, representation, measurement).',
                'Understand the difference between allocative and representational harms.'
              ],
              skills: [
                'Audit a simple decision rubric to locate systemic proxies (e.g. zip codes, gendered language) that reproduce bias.',
                'Compare different mathematical and societal definitions of fairness.'
              ],
              judgment: [
                "Evaluate the claim that algorithms are 'neutral' because they run on mathematical formulas.",
                'Formulate arguments regarding whether a statistically accurate model is fair if it harms marginalized groups.'
              ],
              application: [
                'Perform a simulated review of a resume filtering algorithm and modify its proxy criteria to reduce demographic bias.'
              ],
              reflection: [
                'Reflect on how historical social inequalities are scaled and reinforced when algorithms automate past decisions.'
              ]
            },

            keyConcepts: [
              'Algorithmic Bias',
              'Historical Bias',
              'Representation Bias',
              'Feedback Loops',
              'Allocative vs. Representational Harm'
            ],
            essentialQuestions: [
              'Can an algorithm be completely objective and value-free?',
              'Who is responsible when an automated system makes a biased or discriminatory decision?'
            ],
            vocabulary: [
              { word: 'Algorithmic Bias', definition: 'Systematic and repeatable errors in a computer system that create unfair outcomes, such as privileging one group over another.' },
              { word: 'Representation Bias', definition: 'Bias that occurs when the training population does not accurately represent the population that will interact with the deployed model.' },
              { word: 'Feedback Loop', definition: 'A situation where the outputs of an algorithm feed back into the system as new inputs, reinforcing and exaggerating initial biases.' }
            ],
            instructionalExplanation: `### Understanding Algorithmic Bias\n\nA common myth is that because computers run on math, they are inherently objective and free from prejudice. However, because machine learning models are trained on historical data created by humans, they inevitably inherit and scale human biases.\n\n#### Sources of Algorithmic Bias\n1. **Historical Bias**: The training data reflects existing historical injustices. For example, if a company trains a hiring tool on its past 10 years of successful hiring decisions, and the company historically hired mostly men, the model will learn that masculine terms on resumes are indicators of success.\n2. **Representation Bias**: The dataset lacks representation of specific subgroups. Facial recognition models trained on 80% light-skinned male faces will perform significantly worse on dark-skinned female faces.\n3. **Measurement Bias**: When the features selected for measurement do not accurately represent the concept. For instance, using "arrest rates" as a proxy for "crime rates" in predictive policing models, when arrest rates reflect policing practices rather than actual criminal activity.\n\n#### Allocative vs. Representational Harm\n- **Allocative Harm**: The system distributes resources or opportunities unequally (e.g., denying credit, housing, or jobs).\n- **Representational Harm**: The system reinforces stereotypes or diminishes groups (e.g., search engines showing only white male faces when searching "doctor" or labeling Black faces as apes).`,
            discussionQuestions: [
              'If a predictive model is mathematically accurate according to the historical data, is it still "unfair" if it has a disproportionate impact on a marginalized community?',
              'How can a diverse product development team prevent algorithmic bias?'
            ],
            interactiveActivities: [
              {
                title: 'Resume Filter Challenge',
                instructions: 'Provide students with a set of 10 resumes for a software engineering job. Give them a secret sorting rule (e.g., subtract points for gap years, penalize resumes with words like "women\'s chess club" or specific zip codes). Have them run the resumes through the filter and analyze who was selected. Discuss how these proxies hide bias.',
                duration: '30 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Amazon\'s Automated Recruitment Tool (2018)',
                description: 'Amazon created an AI hiring tool that rated job applicants. By 2015, they realized the system was actively penalizing resumes containing the word "women\'s" (e.g., "women\'s debate club") and downgrading graduates of two all-women\'s colleges. The tool was eventually disbanded.',
                discussionPrompt: 'Why was the tool unable to ignore gender even after engineers removed explicit gender labels from the data?'
              }
            ],
            realWorldExamples: [
              'Healthcare algorithms in the US predicting patient risk, which assigned lower risk scores to Black patients with the same health issues as white patients because the model measured health cost history (and Black patients had less access to healthcare spending).',
              'Commercial facial analysis software exhibiting error rates up to 34% for darker-skinned women compared to less than 1% for lighter-skinned men.'
            ],
            debatePrompts: [
              'Should we ban the use of AI systems in high-stakes environments like criminal sentencing, hiring, and healthcare, even if developers claim their systems are more accurate than humans?'
            ],
            reflectionQuestions: [
              'Have you ever felt categorized or misjudged by an online algorithm (such as a search suggestion or social media recommendation)? How did that make you feel?'
            ],
            assessmentQuestions: [
              {
                question: 'Which type of harm occurs when an AI system denies a marginalized applicant a bank loan?',
                answers: [
                  'Representational Harm',
                  'Allocative Harm',
                  'Measurement Harm',
                  'Computational Harm'
                ],
                correctAnswer: 'Allocative Harm',
                rubric: 'Tests comprehension of the distinction between material allocation harms and cultural representation harms.'
              }
            ],
            instructorGuidance: 'Ensure that discussions remain analytical. Use historical examples to show that bias is not necessarily a deliberate act of malice by developers, but rather a structural feature of feeding historical data to statistical engines.',
            commonMisconceptions: [
              'Myth: Removing demographics (like race or gender) from the dataset makes the model unbiased. Fact: Algorithms can easily reconstruct protected categories using proxy data like zip codes, names, schools, or vocabulary.'
            ],
            accessibilityConsiderations: 'Ensure printed resumes in the interactive activity have high contrast. Provide print-outs of the Amazon case study text for students who cannot view slides.',
            extensionActivities: [
              'Have students research the "Gender Shades" project by Joy Buolamwini and Timnit Gebru and write a summary of how they audited commercial facial recognition platforms.'
            ],
            materialsRequired: [
              '10 printed mockup resumes for the Resume Filter activity',
              'Instruction sheets explaining the scoring rules'
            ],
            supportingResources: [
              'Joy Buolamwini "Gender Shades" research paper (PDF)',
              'Resume Filter activity mockup resumes (Recruitment-Lab)'
            ],
            internalNotes: 'Undergoing internal review by the policy advisory team. May need additional framing on policy interventions in next revisions.',
            revisionHistory: [
              {
                id: 'rev-3',
                timestamp: '2026-07-12T09:15:00Z',
                author: 'Marcus Vance (Policy Advisor)',
                changeDescription: 'Added allocative vs representational harm definitions to vocabulary and presentation.',
                version: '1.0.0'
              }
            ]
          },
          {
            id: 'l-4',
            unitId: 'u-2',
            title: 'Algorithms and Decision-Making',
            order: 2,
            version: '1.0.0',
            status: 'draft',
            tags: ['Decision Systems', 'Automation', 'ADM'],
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 3 (Bias and Fairness).',
            
            // Program mapping
            competencies: [
              'Understanding governance and accountability',
              'Reasoning about ethical tradeoffs'
            ],

            // Structured learning outcomes
            learningObjectives: {
              knowledge: [
                'Explain Automated Decision-Making (ADM) systems and their municipal/social applications.',
                'Understand the Black-Box problem and the limitations of deep neural network interpretability.'
              ],
              skills: [
                'Analyze risk scoring systems to trace how qualitative human features are quantified.',
                'Identify the role and points of intervention for human-in-the-loop oversight.'
              ],
              judgment: [
                'Formulate criteria for when automated decision systems are ethically acceptable and when decisions must remain human.',
                'Critique the use of proprietary, secret models for distributing public welfare and justice.'
              ],
              application: [
                'Analyze the Dutch Childcare Scandal case study to map how automation bias and lack of audit trails caused systemic harms.'
              ],
              reflection: [
                'Consider the loss of democratic accountability when public agencies delegate administrative decisions to inscrutable software.'
              ]
            },

            keyConcepts: [
              'Automated Decision-Making (ADM)',
              'Black-Box Systems',
              'Algorithmic Transparency',
              'Explainable AI (XAI)',
              'Human-in-the-Loop'
            ],
            essentialQuestions: [
              'When is it appropriate to delegate human decisions to an automated system?',
              'If we cannot explain *how* a machine arrived at a decision, should we trust its outcome?'
            ],
            vocabulary: [
              { word: 'Automated Decision-Making', definition: 'Systems where algorithms process data to make a decision or assist humans in making a decision with minimal human intervention.' },
              { word: 'Black-Box System', definition: 'An AI model whose internal workings are invisible or highly complex, preventing humans from understanding how inputs are translated into outputs.' },
              { word: 'Human-in-the-Loop', definition: 'A model of interaction where a human reviews, overrides, or approves decisions made by an automated system.' }
            ],
            instructionalExplanation: `### Automated Decision-Making & Transparency\n\nSocieties increasingly rely on **Automated Decision-Making (ADM)** systems to assess risks, assign resources, and grade performance. These systems decide who gets bail, who is audited for taxes, and who receives welfare payments.\n\n#### The Black-Box Problem\nMany modern machine learning models, especially deep neural networks, are mathematically complex. They adjust billions of parameters. Because of this complexity, even the developers who built the model cannot explain the precise reasoning behind a single prediction. This is known as the **Black-Box problem**.\n\n#### Why Transparency Matters\nWithout transparency:\n1. **No Appeal Process**: If a system denies you health insurance, how can you appeal the decision if no one knows why you were denied?\n2. **Hidden Biases**: Biased patterns remain embedded in the black box without oversight.\n3. **Erosion of Trust**: Citizens lose confidence in public institutions using unexplained automation.\n\n#### Guardrails: Human-in-the-Loop\nTo mitigate these issues, regulatory frameworks often require a "Human-in-the-Loop." This means the machine acts as an adviser, but a human has the authority to review the recommendation, consider qualitative factors, and override the model\'s output.`,
            discussionQuestions: [
              'Would you rather be graded on a school essay by an AI that is 95% accurate but unexplained, or a human teacher who is 85% accurate but can give written feedback?',
              'What laws should exist to protect citizens from automated errors?'
            ],
            interactiveActivities: [
              {
                title: 'The Bail Calculator Simulation',
                instructions: 'Hand students a scoring rubric used by real-world pre-trial risk assessment algorithms (e.g., COMPAS, simplified). Have them calculate "risk scores" for hypothetical defendants based on criminal history, family history, and employment status. Discuss how systemic factors are converted into numbers and if this represents true risk.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Dutch Childcare Benefits Scandal (Toeslagenaffaire)',
                description: 'The Dutch tax authority used a self-learning algorithm to detect childcare benefit fraud. The model targeted families based on indicators like foreign citizenship or low income, leading to false accusations of fraud for over 26,000 parents, forcing many into severe debt and financial ruin. The Dutch cabinet resigned in 2021 as a result of the scandal.',
                discussionPrompt: 'How did a lack of human oversight and transparency contribute to the scale of this tragedy?'
              }
            ],
            realWorldExamples: [
              'Algorithms used by insurance companies to predict customer lifespans and set premium prices.',
              'Social credit scoring systems or algorithmic profiling used to distribute public transit rights or municipal services.'
            ],
            debatePrompts: [
              'Should it be illegal for public government agencies (schools, police, welfare offices) to use black-box algorithms that cannot explain their outputs?'
            ],
            reflectionQuestions: [
              'If you were falsely accused of something by a computer program, how would you go about proving your innocence?'
            ],
            assessmentQuestions: [
              {
                question: 'What is a "black-box" system in artificial intelligence?',
                answers: [
                  'A secure hardware device used to store critical AI source code.',
                  'An algorithm whose internal logic and weight parameters are too complex for humans to interpret or explain.',
                  'An AI system specifically designed to perform illegal data harvesting.',
                  'A robotic component that operates in extreme environmental conditions.'
                ],
                correctAnswer: 'An algorithm whose internal logic and weight parameters are too complex for humans to interpret or explain.',
                rubric: 'Checks understanding of the term "black box" in AI policy and engineering.'
              }
            ],
            instructorGuidance: 'Connect the lesson to democratic concepts. In a democracy, public decisions require justification. Show how black-box systems challenge this democratic norm of accountability.',
            commonMisconceptions: [
              'Myth: If a human is "in the loop," the system is safe. Fact: Humans often suffer from "automation bias"—the tendency to trust machine suggestions blindly without critical evaluation.'
            ],
            accessibilityConsiderations: 'Provide large-print risk calculation rubrics for the interactive activity. Provide audio narration options for the Dutch Scandal text.',
            extensionActivities: [
              'Have students write a draft "Bill of Rights for Algorithmic Decisions" outlining what protections they believe every citizen deserves.'
            ],
            materialsRequired: [
              'COMPAS-style simplified scoring cards for the Bail Calculator activity',
              'Pens and worksheets'
            ],
            supportingResources: [
              'COMPAS-style pre-trial risk calculation rubric (DOCX)',
              'Dutch Childcare Benefit Scandal timeline mapping (PDF)'
            ],
            internalNotes: 'Draft version. Needs alignment with the TruthInTech draft policy handbook currently in development.',
            revisionHistory: [
              {
                id: 'rev-4',
                timestamp: '2026-07-13T16:00:00Z',
                author: 'Jane Doe (Curriculum Director)',
                changeDescription: 'Initial draft compiled.',
                version: '0.1.0'
              }
            ]
          }
        ]
      },
      {
        id: 'u-3',
        curriculumId: 'c-1',
        title: 'Unit 3: Truth, Trust, and Privacy in the Digital Age',
        description: 'Analyzing the rise of synthetic media, large language models, the distribution of misinformation, and the privacy hazards of tracking networks.',
        order: 3,
        lessons: [
          {
            id: 'l-5',
            unitId: 'u-3',
            title: 'Generative AI and Misinformation',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            tags: ['Generative AI', 'Misinformation', 'Deepfakes', 'Media Literacy'],
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Beginner',
            format: 'Lecture',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 2 (How AI Systems Learn from Data).',
            
            // Program mapping
            competencies: [
              'Evaluating evidence',
              'Communicating about technology responsibly',
              'Participating in informed public discussion'
            ],

            // Structured learning outcomes
            learningObjectives: {
              knowledge: [
                'Explain how generative models (like LLMs and GANs) produce text and synthetic media.',
                'Define "hallucination" and understand why probabilistic models generate falsehoods.'
              ],
              skills: [
                'Deconstruct synthetic media (deepfakes/cheapfakes) by locating visual/audio artifacts and logical inconsistencies.',
                'Apply lateral reading techniques to verify online claims across multiple independent sources.'
              ],
              judgment: [
                "Evaluate the concept of the 'liar's dividend' and its impact on the shared public information ecosystem.",
                'Assess corporate accountability for generative tools that defame individuals or spread propaganda.'
              ],
              application: [
                'Audit an AI-generated summary of a news event by cross-referencing it with the original source reports to locate errors.'
              ],
              reflection: [
                'Reflect on the social trust required for democracy and how infinite, automated text generation weakens that trust.'
              ]
            },

            keyConcepts: [
              'Generative Adversarial Networks (GANs)',
              'Large Language Models (LLMs)',
              'Hallucination',
              'Deepfakes',
              'Cheapfakes',
              'Information Ecosystem'
            ],
            essentialQuestions: [
              'If we can no longer trust our eyes and ears to verify audio and video, how do we establish democratic truth?',
              'What responsibility do AI developers have in preventing the spread of synthetic misinformation?'
            ],
            vocabulary: [
              { word: 'Generative AI', definition: 'AI systems capable of generating text, images, video, or audio in response to prompts, trained on massive libraries of existing content.' },
              { word: 'Hallucination', definition: 'A phenomenon where an LLM confidently generates factually incorrect or completely fabricated information.' },
              { word: 'Deepfake', definition: 'Synthetic media in which a person in an existing image or video is replaced with someone else\'s likeness using neural networks.' }
            ],
            instructionalExplanation: `### The Rise of Synthetic Media and LLMs\n\n**Generative AI** represents a milestone in machine learning. Instead of analyzing or classifying data, generative systems create new data. They work by predicting the most probable next sequence of information based on their training. For example, a text generator predicts the next word, while an image generator predicts the arrangement of pixels.\n\n#### The Mechanics of Large Language Models (LLMs)\nLLMs are trained on billions of sentences harvested from the internet. They learn the statistical relationships between words. When you prompt an LLM, it does not consult a database of facts or retrieve documents; it computes the mathematical probability of words that should follow your prompt. Because they are probability engines rather than lookup databases, they frequently "hallucinate"—generating sentences that sound highly convincing and grammatically perfect, but are completely false.\n\n#### Deepfakes & Misinformation\nUsing Generative Adversarial Networks (GANs)—where two neural networks compete (one generating fake images, the other detecting fakes)—creators can synthesize hyper-realistic video and audio. This creates the "liar\'s dividend": not only can bad actors fabricate fake evidence, but public figures can dismiss genuine evidence as a "deepfake."`,
            discussionQuestions: [
              'How does the ease of generating infinite, automated text change how we do homework, write news, or conduct election campaigns?',
              'If an LLM summarizes a news article incorrectly, who is liable for the defamation: the algorithm, the tech company, or the user who prompted it?'
            ],
            interactiveActivities: [
              {
                title: 'The Deepfake Detection Lab',
                instructions: 'Show students a mix of real photographs/audio and AI-generated ones. Have them examine visual anomalies (distorted fingers, mismatched earrings, background textures, robotic speech patterns). Guide them in mapping these cues, emphasizing that technological improvements are making these errors disappear, meaning we must rely on secondary source verification.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The New Hampshire Robocall Incident (2024)',
                description: 'During the 2024 presidential primary in New Hampshire, thousands of voters received an automated phone call featuring an AI-generated voice mimicking President Joe Biden telling them not to vote in the primary. The call was traced back to a political consultant who used voice-cloning software, leading to a Federal Communications Commission (FCC) ruling banning AI-generated voices in robocalls.',
                discussionPrompt: 'How did this robocall impact voter participation, and what policies are needed to prevent similar incidents in future elections?'
              }
            ],
            realWorldExamples: [
              'Generative chatbots inventing non-existent legal case references, which lawyers submitted to federal judges, leading to official court sanctions.',
              'AI-generated images of an explosion at the Pentagon circulating on social media, briefly causing a drop in the US stock market.'
            ],
            debatePrompts: [
              'Should all generative AI images and texts be legally required to contain invisible digital watermarks identifying them as machine-made?'
            ],
            reflectionQuestions: [
              'How has the rise of ChatGPT and generative art changed your personal trust in the information you see on social media or search engines?'
            ],
            assessmentQuestions: [
              {
                question: 'Why do Large Language Models (LLMs) hallucinate?',
                answers: [
                  'They are programmed to lie by developers to make them more creative.',
                  'They predict the next word based on statistical probabilities rather than matching queries to a database of verified facts.',
                  'They are vulnerable to computer viruses that scramble their storage drives.',
                  'They suffer from memory leaks due to inadequate electrical power.'
                ],
                correctAnswer: 'They predict the next word based on statistical probabilities rather than matching queries to a database of verified facts.',
                rubric: 'Verifies understanding of the root cause of generative text errors.'
              }
            ],
            instructorGuidance: 'Frame the lesson around "critical media literacy." Teach students not just to look for visual cues, but to practice lateral reading—verifying claims across multiple independent, trusted journalistic outlets.',
            commonMisconceptions: [
              'Myth: AI text detectors are highly accurate tools that teachers can trust to catch cheating. Fact: Most AI detectors have high false-positive rates and disproportionately penalize non-native English speakers who write in formal, structured patterns.'
            ],
            accessibilityConsiderations: 'For the Deepfake Detection Lab, provide descriptive audio alternatives highlighting visual markers for visually impaired students.',
            extensionActivities: [
              'Have students research the concept of the "liar\'s dividend" and write a brief analysis of how it undermines public accountability.'
            ],
            materialsRequired: [
              'Sample slides containing side-by-side comparisons of real vs. AI images',
              'Speakers for playing audio samples'
            ],
            supportingResources: [
              'FCC robocall ruling reference documentation (Gov-03)',
              'Deepfake image artifacts checklist (Media-Check)'
            ],
            internalNotes: 'Ensure coordination with external media literacy programs. Highly relevant for secondary-level classrooms.',
            revisionHistory: [
              {
                id: 'rev-5',
                timestamp: '2026-07-14T11:00:00Z',
                author: 'Jane Doe (Curriculum Director)',
                changeDescription: 'Updated New Hampshire case study for 2024 election contexts.',
                version: '1.0.0'
              }
            ]
          },
          {
            id: 'l-6',
            unitId: 'u-3',
            title: 'Privacy and Personal Data',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            tags: ['Privacy', 'Surveillance', 'Data Policy'],
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Lab',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 2 (How AI Systems Learn from Data).',
            
            // Program mapping
            competencies: [
              'Understanding privacy and data',
              'Evaluating evidence'
            ],

            // Structured learning outcomes
            learningObjectives: {
              knowledge: [
                'Describe the digital tracking ecosystem and how personal data is harvested and commodified.',
                'Explain how machine learning algorithms use metadata to build psychographic profiles.'
              ],
              skills: [
                'Conduct a digital footprint audit of personal device location settings and app permissions.',
                'Interpret and analyze privacy policy documents to map data broker flows.'
              ],
              judgment: [
                "Critique the economic assumptions of 'Surveillance Capitalism' and corporate data harvesting.",
                'Evaluate the protective limits of current data regulations (e.g. GDPR, CCPA).'
              ],
              application: [
                'Analyze the Cambridge Analytica scandal to trace how psychographic profile data was used to target political advertisements.'
              ],
              reflection: [
                'Consider how constant digital tracking and behavior prediction influence personal autonomy and freedom of thought.'
              ]
            },

            keyConcepts: [
              'Data Harvesting',
              'Surveillance Capitalism',
              'Psychographic Profiling',
              'Differential Privacy',
              'Right to be Forgotten'
            ],
            essentialQuestions: [
              'If a service is free, what are you actually paying with?',
              'How does mass data profiling affect our individual freedom of thought and expression?'
            ],
            vocabulary: [
              { word: 'Surveillance Capitalism', definition: 'An economic system centered on the commodification of personal data gathered through constant online surveillance.' },
              { word: 'Psychographic Profiling', definition: 'The labeling of consumers based on psychological traits, beliefs, values, and online behaviors to predict and manipulate actions.' },
              { word: 'Differential Privacy', definition: 'A mathematical technique that adds statistical "noise" to datasets so individual identities cannot be reverse-engineered while preserving general data utility.' }
            ],
            instructionalExplanation: `### The Privacy Hazards of the AI Data Grid\n\nAI systems run on data. To build better recommendation engines and predictive models, technology companies gather massive streams of behavioral data from users. Every click, scroll speed, search query, location coordinate, and chat message is harvested.\n\n#### Surveillance Capitalism\nCoined by scholar Shoshana Zuboff, this model turns human experience into free raw material for translation into behavioral data. This data is fed into machine learning engines to create "prediction products" sold in behavioral futures markets (e.g., targeted advertising).\n\n#### Psychographic Profiling\nAlgorithms do not just look at what you buy; they analyze your personality patterns. By tracking your interaction with social media, algorithms can predict your political leaning, sexual orientation, emotional stability, and susceptibility to addiction. During elections, bad actors can buy access to these profiles to serve highly targeted emotional advertisements designed to suppress voter turnout or inflame social divisions.\n\n#### Regulatory Protections\nModern laws have introduced protections:\n1. **GDPR (Europe)**: Gives citizens the "Right to be Forgotten" (requesting data deletion) and mandates clear opt-in consent.\n2. **CCPA (California)**: Provides similar rights to opt-out of the sale of personal information.`,
            discussionQuestions: [
              'If an algorithm can predict your behavior better than your friends or family can, do you still have free will?',
              'Should tech companies be allowed to scrape public Instagram profiles or public student forums to train corporate AI models?'
            ],
            interactiveActivities: [
              {
                title: 'Data Footprint Audit',
                instructions: 'Have students log into their phone settings and examine their location history, app permissions, and ad personalization settings. Ask them to list 5 pieces of sensitive information their apps gather. Review the privacy policies of a common app to find where it shares data.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Cambridge Analytica Scandal (2018)',
                description: 'In 2018, it was revealed that political consulting firm Cambridge Analytica harvested the personal data of over 87 million Facebook users through a personality quiz app. They used this data to build psychographic profiles and target voters in the 2016 US Presidential Election and the UK Brexit referendum with highly manipulative political ads.',
                discussionPrompt: 'How does personal data harvesting threaten democratic election integrity?'
              }
            ],
            realWorldExamples: [
              'Target stores predicting a teenager was pregnant before her family knew, based on changes in her purchase history of unscented lotion and supplements, and sending baby vouchers to her home.',
              'Data brokers aggregating location data from cell towers to sell lists of individuals visiting reproductive health clinics.'
            ],
            debatePrompts: [
              'Should we pass a federal law banning all targeted advertising based on psychographic profiling, allowing only contextual advertising?'
            ],
            reflectionQuestions: [
              'Would you agree to install a tracking app that monitors your entire phone activity in exchange for $50 a month? Why or why not?'
            ],
            assessmentQuestions: [
              {
                question: 'What is the "Right to be Forgotten" under modern privacy regulations like GDPR?',
                answers: [
                  'The right of users to turn off their computer screens during updates.',
                  'The legal right of individuals to request that a company delete their personal data from its database.',
                  'A rule that prevents algorithms from learning new vocabulary words.',
                  'The right to browse the internet without seeing any advertisement banners.'
                ],
                correctAnswer: 'The legal right of individuals to request that a company delete their personal data from its database.',
                rubric: 'Validates understanding of core regulatory rights under GDPR.'
              }
            ],
            instructorGuidance: 'Avoid making students feel paranoid, but encourage healthy digital skepticism. Shift the focus from individual responsibility (e.g., "you should adjust your settings") to systemic policy issues (e.g., "why is the default setting invasive?").',
            commonMisconceptions: [
              'Myth: Incognito mode prevents companies and ISPs from tracking your activity. Fact: Incognito mode only prevents your local browser from saving search history on your machine; websites, ISPs, and routers still track your movements.'
            ],
            accessibilityConsiderations: 'For students who do not own smartphones, provide mock settings screenshots so they can participate in the Data Footprint Audit.',
            extensionActivities: [
              'Have students download their own data archive from Google or Instagram (Takeout) and write a short reflection on what they discover about their logged behavior.'
            ],
            materialsRequired: [
              'Sample print-outs of app permission screens',
              'Whiteboard'
            ],
            supportingResources: [
              'Privacy footprint audit checklist (Audit-Sheet)',
              'Cambridge Analytica psychographic profile slides (Slide-CA)'
            ],
            internalNotes: 'Perfect alignment with our policy goals. Ensure the CCPA and GDPR details are kept updated as state laws evolve.',
            revisionHistory: [
              {
                id: 'rev-6',
                timestamp: '2026-07-15T15:00:00Z',
                author: 'Marcus Vance (Policy Advisor)',
                changeDescription: 'Corrected CCPA scope details.',
                version: '1.0.0'
              }
            ]
          }
        ]
      },
      {
        id: 'u-4',
        curriculumId: 'c-1',
        title: 'Unit 4: Governance and Future Horizons',
        description: 'Exploring how AI impacts schools, universities, and public institutions, and examining national and international frameworks for AI governance.',
        order: 4,
        lessons: [
          {
            id: 'l-7',
            unitId: 'u-4',
            title: 'AI in Education',
            order: 1,
            version: '1.0.0',
            status: 'draft',
            tags: ['Education', 'Pedagogy', 'Academic Integrity'],
            targetAgeGroup: 'Educators & Facilitators',
            educationalLevel: 'Educators and facilitators',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 5 (Generative AI and Misinformation) to understand LLM capabilities.',
            
            // Program mapping
            competencies: [
              'Reasoning about ethical tradeoffs',
              'Communicating about technology responsibly'
            ],

            // Structured learning outcomes
            learningObjectives: {
              knowledge: [
                'Analyze the benefits and structural risks of integrating generative AI in classrooms.',
                'Deconstruct equity concerns surrounding remote proctoring algorithms and automated essay grading.'
              ],
              skills: [
                'Draft balanced, inclusive classroom guidelines for AI use.',
                'Design educational assignments that evaluate critical analysis rather than rote recall.'
              ],
              judgment: [
                'Assess the fairness of using AI plagiarism detectors that exhibit high false-positive rates for non-native English speakers.',
                'Critique the role of automated grading in reducing qualitative teacher-student feedback loops.'
              ],
              application: [
                'Redesign a standard homework prompt into a co-writing assignment that teaches students how to critically critique and audit AI drafts.'
              ],
              reflection: [
                'Reflect on what kinds of learning are uniquely human and how education should adapt when fact-retrieval is automated.'
              ]
            },

            keyConcepts: [
              'Adaptive Learning Platforms',
              'Academic Integrity',
              'AI Writing Detection',
              'Automated Grading Systems',
              'Equity in Access'
            ],
            essentialQuestions: [
              'How does the role of a teacher change when students have instant access to generative writing assistants?',
              'How do we ensure AI tools in education do not widen the gap between wealthy and underfunded schools?'
            ],
            vocabulary: [
              { word: 'Adaptive Learning', definition: 'Educational technology that uses algorithms to analyze a student\'s performance in real-time and customize learning activities.' },
              { word: 'Algorithmic Proctoring', definition: 'Automated software that uses webcams, eye-tracking, and keyboard monitoring to detect cheating during remote exams.' }
            ],
            instructionalExplanation: `### AI\'s Footprint in Classroom Pedagogy\n\nArtificial Intelligence is transforming education, offering both powerful tools for personalized learning and severe challenges to traditional teaching methods.\n\n#### The Generative Shift\nWhen tools like ChatGPT can generate well-structured essays in seconds, traditional homework assignments must adapt. Rather than banning these systems (which is technically impossible to enforce and disadvantages students without home internet bypasses), educators are exploring how to teach "critique-driven writing" where students co-write, fact-check, and expand on machine drafts.\n\n#### Automated Grading & Proctoring Equity\n- **Algorithmic Proctoring**: Software used during remote testing often triggers false cheating alerts for students with low-bandwidth connections, noisy home environments, or physical ticks. Facial analysis tools also struggle to recognize darker-skinned students in dim lighting, forcing them to shine bright lights on their faces.\n- **Automated Essay Grading**: These systems grade based on structural complexity rather than truth or depth. They can be gamed by inserting paragraphs of buzzwords that satisfy the model\'s statistical parameters but make no actual sense.`,
            discussionQuestions: [
              'Should schools use automated proctoring software if it causes high anxiety and disproportionately flags minority students?',
              'If a student uses an LLM to explain a math concept they did not understand in class, is that cheating or tutoring?'
            ],
            interactiveActivities: [
              {
                title: 'Policy Design Studio',
                instructions: 'Divide participants (educators) into groups. Provide them with different classroom profiles (e.g., underfunded public middle school vs. well-resourced private high school). Have them write a draft "Academic Integrity Policy for AI Use" that balances student accessibility with authentic assessment.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The UK A-Levels Grading Fiasco (2020)',
                description: 'During the COVID-19 pandemic, standard exams were cancelled in the UK. The government used an algorithm to predict student grades based on historical school performance and mock exam data. The model systematically downgraded students from public schools while inflating grades for private schools. Following massive protests, the grades were scrapped and replaced with teacher assessments.',
                discussionPrompt: 'What happens when an algorithm decides a student\'s university admission based on their school\'s historic performance rather than their individual work?'
              }
            ],
            realWorldExamples: [
              'Adaptive math platforms that serve easier or harder questions based on student response speed, occasionally leaving struggling students stuck in repetitive loops.',
              'Teachers using automated plagiarism checkers that falsely flag essays written by ESL students due to structured sentence patterns.'
            ],
            debatePrompts: [
              'Should AI tools like ChatGPT be blocked on school networks, or should they be integrated into standard curricula as a mandatory subject?'
            ],
            reflectionQuestions: [
              'How would you design a test that is completely impossible for an AI to pass, but a human student could?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is a major ethical concern regarding algorithmic proctoring systems?',
                answers: [
                  'They do not run on mobile phones.',
                  'They systematically exhibit high false-positive rates for students with disabilities or darker skin tones.',
                  'They cost too much for individual students to buy.',
                  'They force students to memorize equations.'
                ],
                correctAnswer: 'They systematically exhibit high false-positive rates for students with disabilities or darker skin tones.',
                rubric: 'Tests comprehension of equity concerns surrounding remote proctoring.'
              }
            ],
            instructorGuidance: 'This lesson is geared toward adult educators. Focus the conversation on moving away from punitive measures toward designing assessments that value human reasoning, personal voice, and local community contexts.',
            commonMisconceptions: [
              'Myth: AI systems can grade essays as fairly as humans. Fact: Algorithms cannot understand meaning or context; they score purely based on statistical structures, word counts, and structural complexity.'
            ],
            accessibilityConsiderations: 'Provide digital templates for the Policy Design Studio for participants who prefer assistive typing devices.',
            extensionActivities: [
              'Have educators create an assignment rubric that explicitly grades a student\'s ability to fact-check an AI-generated response on a historical topic.'
            ],
            materialsRequired: [
              'Policy Design sheets',
              'UK A-Levels case study sheets'
            ],
            supportingResources: [
              'UK A-Levels grading scandal case notes (Edu-Case-2020)',
              'Classroom AI guidelines draft templates (Doc-AI-Class)'
            ],
            internalNotes: 'Draft version. Crucial for our teacher outreach workshops.',
            revisionHistory: [
              {
                id: 'rev-7',
                timestamp: '2026-07-16T18:00:00Z',
                author: 'Marcus Vance (Policy Advisor)',
                changeDescription: 'Added UK A-Levels case study.',
                version: '1.0.0'
              }
            ]
          },
          {
            id: 'l-8',
            unitId: 'u-4',
            title: 'AI Governance and Accountability',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            tags: ['Governance', 'Policy', 'Regulations', 'Accountability'],
            targetAgeGroup: 'Policy Analysts & Tech Leaders',
            educationalLevel: 'Advanced policy and technology audiences',
            difficulty: 'Advanced',
            format: 'Discussion',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Unit 2 and Unit 3 foundations.',
            
            // Program mapping
            competencies: [
              'Understanding governance and accountability',
              'Reasoning about ethical tradeoffs',
              'Participating in informed public discussion'
            ],

            // Structured learning outcomes
            learningObjectives: {
              knowledge: [
                'Analyze major global AI regulatory frameworks, specifically the EU AI Act risk levels.',
                'Describe the methods, challenges, and limits of independent algorithmic auditing.'
              ],
              skills: [
                'Classify software products into appropriate regulatory risk levels (Unacceptable, High, Limited, Minimal).',
                'Draft public-interest policy recommendations for algorithmic oversight.'
              ],
              judgment: [
                'Evaluate the corporate capture of AI safety boards and compare self-regulation to binding statutory law.',
                'Debate the division of liability between open-source developers and downstream deployers.'
              ],
              application: [
                'Analyze the FTC vs. Everalbum ruling to evaluate algorithmic disgorgement (mandated model destruction) as a regulatory tool.'
              ],
              reflection: [
                'Reflect on how citizens and civil society can play an active role in democratic technology governance rather than leaving choices to developers.'
              ]
            },

            keyConcepts: [
              'Risk-Based Regulation',
              'Algorithmic Auditing',
              'Corporate Compliance',
              'Prohibited AI Practices',
              'Democratic Oversight'
            ],
            essentialQuestions: [
              'How do you regulate a technology that updates and changes every week?',
              'Who should decide what AI systems are too dangerous to build: corporate CEOs, government regulators, or citizens?'
            ],
            vocabulary: [
              { word: 'EU AI Act', definition: 'The first comprehensive regulatory framework for artificial intelligence, classifying systems by risk levels and imposing strict requirements on high-risk use cases.' },
              { word: 'Algorithmic Audit', definition: 'A systematic evaluation of an AI system\'s code, data, and decisions to verify compliance, accuracy, fairness, and security.' },
              { word: 'Red Teaming', definition: 'The practice of systematically testing a model for vulnerabilities, toxic outputs, or unsafe behaviors to find safety gaps.' }
            ],
            instructionalExplanation: `### Frameworks for Democratic AI Oversight\n\nAs AI expands into high-stakes sectors, voluntary ethical codes are being replaced by binding legal frameworks. The challenge for policymakers is creating regulations that protect rights without stifling beneficial research.\n\n#### The European Union AI Act (Risk-Based Governance)\nThe EU AI Act is the global benchmark. It categorizes AI systems into four risk levels:\n1. **Unacceptable Risk**: Systems that violate fundamental human rights (e.g., social scoring, subliminal manipulation, real-time public biometric surveillance). **Banned entirely**.\n2. **High Risk**: Systems in health, education, employment, and law enforcement. Subject to strict testing, logs, and human oversight before deployment.\n3. **Limited Risk**: Systems like chatbots. Subject to basic transparency rules (users must know they are interacting with AI).\n4. **Minimal Risk**: Video games or spam filters. No regulatory restrictions.\n\n#### The Challenge of Algorithmic Auditing\nTo enforce these laws, regulators rely on **Algorithmic Auditing**. Independent auditors evaluate the models. However, auditors face massive obstacles:\n- **Proprietary Trade Secrets**: Tech corporations refuse to share source code or training data, claiming intellectual property rights.\n- **Dynamic Nature**: Models change dynamically after release, meaning an audit is only a static snapshot.`,
            discussionQuestions: [
              'Does the EU AI Act\'s risk-based model successfully balance innovation and public safety, or does it leave too many loopholes?',
              'How can civil society organizations hold multi-billion-dollar tech giants accountable for algorithm harms?'
            ],
            interactiveActivities: [
              {
                title: 'EU Risk Classifier Panel',
                instructions: 'Assign participants to represent either corporate compliance officers or civil liberties advocates. Present them with descriptions of new AI products (e.g., an automated border control scanner, an AI mental health app, a predictive credit scoring tool). Have them argue which risk category under the EU AI Act the product falls under and what testing is required.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The FTC vs. Everalbum (2021)',
                description: 'The US Federal Trade Commission (FTC) ruled against photo-storage app Everalbum. The company used users\' photos to train its facial recognition algorithms without explicit consent. The FTC ordered Everalbum to delete the data AND destroy all facial recognition models trained on that illicit data.',
                discussionPrompt: 'Why was ordering the destruction of the algorithm (algorithmic disgorgement) a groundbreaking regulatory intervention compared to a standard monetary fine?'
              }
            ],
            realWorldExamples: [
              'Bans on facial recognition software by municipal governments in cities like San Francisco and Boston.',
              'Independent researchers red-teaming large language models to bypass safety filters and generate instructions for building explosive devices, proving safety gaps.'
            ],
            debatePrompts: [
              'Should AI developers be held legally liable for any damages caused by their open-source models, or does liability rest solely with the person who deploys the model?'
            ],
            reflectionQuestions: [
              'What does "accountability" mean to you when there is no single human programmer who wrote the specific lines of code that caused a machine error?'
            ],
            assessmentQuestions: [
              {
                question: 'Which risk level under the EU AI Act does a predictive policing system fall under?',
                answers: [
                  'Minimal Risk',
                  'Limited Risk',
                  'High Risk',
                  'Unacceptable Risk'
                ],
                correctAnswer: 'High Risk',
                rubric: 'Tests comprehension of classification standards under the EU AI Act.'
              }
            ],
            instructorGuidance: 'This lesson is designed for policy and technology audiences. Focus on the mechanics of enforcement—how trade secrets, lack of technical knowledge in agencies, and global jurisdictions make regulation difficult. Discuss the concept of "regulatory capture."',
            commonMisconceptions: [
              'Myth: Self-regulation (tech companies auditing themselves) is sufficient to ensure safety. Fact: Voluntary safety commitments are non-binding and often set aside under market pressure to launch features quickly.'
            ],
            accessibilityConsiderations: 'Provide screen-reader compatible digital worksheets containing risk definitions. Ensure visual slides have text backups.',
            extensionActivities: [
              'Have participants research the "Blueprint for an AI Bill of Rights" and compare its scope and approach to the EU AI Act.'
            ],
            materialsRequired: [
              'Risk classification sheets matching the EU AI Act risk definitions',
              'Corporate vs. Activist role cards'
            ],
            supportingResources: [
              'EU AI Act classification flowchart (EU-Chart)',
              'FTC Everalbum algorithmic disgorgement ruling analysis (FTC-Ever)'
            ],
            internalNotes: 'Perfect advanced content. Fits TruthInTech\'s policy team training objectives. Ready for pilot.',
            revisionHistory: [
              {
                id: 'rev-8',
                timestamp: '2026-07-17T11:00:00Z',
                author: 'Marcus Vance (Policy Advisor)',
                changeDescription: 'Initial draft. Aligned with 2024 final drafts of the EU AI Act.',
                version: '1.0.0'
              }
            ]
          }
        ]
      }
    ]
  }
];
