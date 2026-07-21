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
    description: 'An observation and inquiry pathway for grades 3-5, guiding students to recognize algorithms in daily life and ask critical questions about how automated recommendations shape play.',
    targetAudience: 'Elementary school',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Observation', 'Smart Tools', 'Everyday Algorithms'],
    internalNotes: 'Official curriculum for elementary school chapters (grades 3-5). Emphasizes classroom observation and home logs.',
    units: [
      {
        id: 'u-e1',
        curriculumId: 'c-4',
        title: 'Unit 1: Unveiling Hidden Algorithms',
        description: 'Exploring how everyday objects and tools make decisions based on human instructions. Culminates in a signature portfolio project mapping household smart systems.',
        order: 1,
        lessons: [
          {
            id: 'l-e1',
            unitId: 'u-e1',
            title: 'Finding Algorithmic Helpers in Our Daily Lives',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on the Action Plan: Identification. Quietly integrates the Access and Truth principles of the TRANSPARENT Framework.',
            revisionHistory: [
              {
                id: 'rev-le1-1',
                timestamp: '2026-07-21T08:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official flagship curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Everyday AI', 'Observation', 'Digital Literacy'],
            competencies: ['Understanding AI systems', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: [
                'Define an algorithm as a list of step-by-step instructions written by humans.',
                'Identify at least three algorithmic systems encountered in everyday life.'
              ],
              skills: [
                'Log and categorize daily technology interactions.',
                'Formulate critical questions about how a smart system functions.'
              ],
              judgment: [
                'Distinguish between human decision-making and automated machine execution.',
                'Recognize that humans control the rules and guidelines of smart helper tools.'
              ],
              application: [
                'Create a visual map tracing how information flows into a smart home system.'
              ],
              reflection: [
                'Consider how life changes when decisions are delegated to automated systems.'
              ]
            },
            targetAgeGroup: '8-10 years',
            educationalLevel: 'Elementary school',
            difficulty: 'Beginner',
            format: 'Lab',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Familiarity with basic web browsing and smart devices.',
            keyConcepts: ['Algorithm', 'Smart Helper', 'Data Input', 'Human Designer'],
            essentialQuestions: [
              'What is happening when a machine makes a choice for us?',
              'Why does it matter who wrote the instructions?',
              'What can I realistically do to understand the systems in my life?'
            ],
            vocabulary: [
              { word: 'Algorithm', definition: 'A step-by-step list of instructions written by humans to tell a computer how to complete a task.' },
              { word: 'Smart Helper', definition: 'A machine or application that performs a specific job using instructions and data, like suggesting a video or routing traffic.' },
              { word: 'Human Designer', definition: 'The programmer or design team responsible for creating the rules and database that guide an automated system.' }
            ],
            instructionalExplanation: `ALGORITHMS ARE HUMAN GUIDES

An algorithm is not a magical brain. It is simply a list of step-by-step instructions written by human programmers. When you search for a book in the library, or look at suggested games on a tablet, a computer program is executing rules. The computer is looking at the examples it has been given and matching them to your search.

WHO MAKES THE CHOICE

Every automated decision begins with human design. If a smart vacuum cleans a room, a programmer decided how it should map the floors. If an educational app suggests a math problem, a teacher and a developer chose how to trigger that question. Because these systems are designed by people, they can inherit the values and limitations of the creators.

OUR ROLE AS OBSERVERS

To be responsible technology citizens, we must first learn to see these systems. By mapping where smart helpers are used in our schools and homes, we can ensure that we use them to support human goals and protect public trust.`,
            discussionQuestions: [
              'If a smart toy robot can repeat words you say, does it understand the words?',
              'Why is it important to remember that humans write the rules for all smart tools?'
            ],
            interactiveActivities: [
              {
                title: 'Smart Helper Scavenger Hunt',
                instructions: 'Students work in pairs with a checklist to explore the classroom or school library. They search for automated systems like motion-sensing lights, electronic catalog search terminals, smart speakers, and automated thermostats. They log what inputs the device uses (e.g., motion, touch, temperature) and what choices the device makes, sketching their findings on a map.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Playlists and YouTube Kids Recommendations',
                description: 'The recommendation engine on YouTube Kids uses automated filtering algorithms to suggest the next cartoon. It analyzes past view history and groups videos by color, topic, and title keywords.',
                discussionPrompt: 'How does the system decide what cartoon you should watch next, and who holds the power to shape that list?'
              }
            ],
            realWorldExamples: [
              'Smart speaker playing a song when it hears your voice command.',
              'A streaming video platform showing a thumbnail image of a cartoon based on similar shows you viewed.'
            ],
            debatePrompts: [
              'Should a tablet screen automatically lock after 30 minutes to protect eye health, or should kids decide when to take a break?'
            ],
            reflectionQuestions: [
              'Which smart helpers in your home save you time? Which ones sometimes make mistakes?'
            ],
            assessmentQuestions: [
              {
                question: 'Portfolio Deliverable: My Algorithmic Day Diary',
                rubric: 'Examine student diary submissions for: (1) Clear identification of at least two real-world algorithmic systems. (2) Accurate categorization of the input data used by the system. (3) Formulation of three thoughtful questions directed at the human designer regarding how the system makes choices.'
              }
            ],
            instructorGuidance: 'Keep language playful. Avoid technical jargon. Emphasize that all algorithms are created by people, so they are not always perfect and can be questioned.',
            commonMisconceptions: [
              'Myth: Smart robots have real human brains and feelings. Fact: Smart systems only run mathematical math instructions written by human programmers.'
            ],
            accessibilityConsiderations: 'Provide large-print checklists for the scavenger hunt. Allow students to dictate their observations.',
            extensionActivities: [
              'Design a poster showing a helper robot and write five clear rules you would give it to help classmates.'
            ],
            materialsRequired: [
              'Classroom map templates',
              'Smart Helper Scavenger checklists'
            ],
            supportingResources: [
              'Google Quick Draw online tool link',
              'TruthInTech Elementary Curriculum Guide 1'
            ]
          },
          {
            id: 'l-e2',
            unitId: 'u-e1',
            title: 'How Smart Machines Learn from Examples',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Introduces training data and machine learning classifiers. Quietly aligns with the Trust and Precision principles of the TRANSPARENT Framework.',
            revisionHistory: [
              {
                id: 'rev-le2-1',
                timestamp: '2026-07-21T08:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official flagship curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Machine Learning', 'Training Data', 'Inquiry'],
            competencies: ['Understanding AI systems', 'Understanding privacy and data'],
            learningObjectives: {
              knowledge: [
                'Explain that machine learning means training a computer by showing it many examples.',
                'Explain that a computer classifier can make mistakes if the examples are incomplete.'
              ],
              skills: [
                'Train a simple image or sound classifier using a webcam or visual cards.',
                'Identify when a database lacks diverse training examples.'
              ],
              judgment: [
                'Evaluate whether a computer guess is correct based on the inputs provided.',
                'Understand that a computer only knows what is in its training library.'
              ],
              application: [
                'Create a corrected set of training examples to fix a classification error.'
              ],
              reflection: [
                'Reflect on how humans learn from diverse experiences, and why computers need the same.'
              ]
            },
            targetAgeGroup: '8-10 years',
            educationalLevel: 'Elementary school',
            difficulty: 'Beginner',
            format: 'Lab',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 1 (Finding Algorithmic Helpers).',
            keyConcepts: ['Machine Learning', 'Training Examples', 'Classifier', 'Incomplete Data'],
            essentialQuestions: [
              'How do computers learn to recognize objects?',
              'Why does the variety of examples matter?',
              'What can we do to help computers make fairer choices?'
            ],
            vocabulary: [
              { word: 'Machine Learning', definition: 'A method where computers learn to find patterns and make decisions by looking at thousands of examples instead of just following fixed rules.' },
              { word: 'Training Examples', definition: 'The images, sounds, or texts fed into a computer system to help it learn what different things look or sound like.' },
              { word: 'Classifier', definition: 'A machine learning program that sorts inputs into groups, such as separating pictures of apples from oranges.' }
            ],
            instructionalExplanation: `LEARNING FROM EXAMPLE SETS

Instead of typing thousands of specific rules, programmers today train computers using machine learning. We feed the system a library of training examples. For instance, to teach a computer to recognize a dog, we show it thousands of dog photos. The computer analyzes the lines, colors, and shapes to find common patterns.

THE LIMITS OF TRAINING DATA

A computer does not actually know what a dog is. It only knows the math patterns in the images it was shown. If you only show the computer pictures of brown, fluffy dogs, it will not recognize a white, short-haired dog. It will assume the white dog is a cat or something else. The computer can only make choices based on the exact database we provide.

RECOGNIZING INCOMPLETE DATA

When smart systems make mistakes in the real world, it is often because their training data was incomplete or not diverse enough. If we want systems that work well for everyone, we must verify that the training data represents all different possibilities and communities.`,
            discussionQuestions: [
              'If a computer only saw pictures of apples, what would it say when you showed it a banana?',
              'How can programmers make sure they do not use incomplete data sets?'
            ],
            interactiveActivities: [
              {
                title: 'Teachable Machine Drawing Class',
                instructions: 'Students use Google Teachable Machine at https://teachablemachine.withgoogle.com or paper card sorting. They train a computer model to tell the difference between drawings of smiley faces and frowny faces. They capture 10 examples of each. They then test the model with a drawing that is half-smiling, noting the computer confidence level and where it makes mistakes.',
                duration: '30 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Apple vs Tomato Classifier',
                description: 'A sorting machine was trained to separate red apples from green leaves. When a researcher placed a round red tomato on the conveyor belt, the machine sorted it into the apple bin because it had only learned to sort by color and roundness.',
                discussionPrompt: 'Why did the machine get confused, and how would you expand the training library to fix this error?'
              }
            ],
            realWorldExamples: [
              'An email app learning to mark messages as spam because you clicked delete on similar emails.',
              'A digital camera drawing a yellow square around faces by looking for eyes and mouth shapes.'
            ],
            debatePrompts: [
              'If a computer makes a mistake sorting toys, is it the computer\'s fault or the programmer\'s fault?'
            ],
            reflectionQuestions: [
              'How do you learn a new game? Do you learn by reading rules, or by practicing with examples?'
            ],
            assessmentQuestions: [
              {
                question: 'Portfolio Deliverable: Training Dataset Audit Card',
                rubric: 'Examine student audit cards for: (1) Accurate description of the model goal. (2) Identification of what training examples were shown. (3) Identification of what examples were missing or skipped. (4) Clear step-by-step proposal of new examples to add to make the classifier more accurate.'
              }
            ],
            instructorGuidance: 'Provide hands-on visual classifiers. Focus on the concept that data is human-chosen, and thus reflects human choices.',
            commonMisconceptions: [
              'Myth: Computers learn on their own from the air. Fact: Computers can only learn from the specific data collections that humans gather and label.'
            ],
            accessibilityConsiderations: 'Use high-contrast physical colored blocks for students who do not have access to webcams for Teachable Machine.',
            extensionActivities: [
              'Create a physical card sorting game where you train a friend to recognize a fictional creature based on 5 positive card examples.'
            ],
            materialsRequired: [
              'Webcams or paper drawing cards',
              'Teachable Machine audit worksheets'
            ],
            supportingResources: [
              'Google Teachable Machine platform link',
              'TruthInTech Elementary Curriculum Guide 2'
            ]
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
        title: 'Unit 1: Investigating Social Data & Feedback Loops',
        description: 'Analyzing how data classification and engagement optimization affect representation, bias, and daily information diets. Culminates in a community inquiry portfolio.',
        order: 1,
        lessons: [
          {
            id: 'l-m1',
            unitId: 'u-m1',
            title: 'Who Feeds the Feed? Analyzing Recommendation Feeds',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on the Action Plan: Investigate. Quietly integrates the Representation and Equity principles of the TRANSPARENT Framework.',
            revisionHistory: [
              {
                id: 'rev-lm1-1',
                timestamp: '2026-07-21T08:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official flagship curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Social Feeds', 'Data Privacy', 'Media Literacy'],
            competencies: ['Understanding AI systems', 'Understanding privacy and data', 'Recognizing bias and limitations'],
            learningObjectives: {
              knowledge: [
                'Explain how recommendation feeds use user interaction data to maximize engagement.',
                'Describe the concept of an algorithmic feedback loop.'
              ],
              skills: [
                'Track and analyze how personal device interactions change subsequent feed outputs.',
                'Interview school librarians or teachers regarding algorithmic media delivery.'
              ],
              judgment: [
                'Evaluate the societal tradeoffs between customized user convenience and information bubble creation.',
                'Assess how engagement-driven sorting rules can highlight sensational or biased content.'
              ],
              application: [
                'Formulate a personal digital governance plan to control algorithmic profiles.'
              ],
              reflection: [
                'Reflect on how algorithms shape our perceptions of peer groups and current events.'
              ]
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'General experience using social media search tools.',
            keyConcepts: ['Recommendation Feed', 'Engagement Metric', 'Feedback Loop', 'Filter Bubble'],
            essentialQuestions: [
              'How do recommendation engines decide what we see next?',
              'Why does engagement-driven sorting matter to our community?',
              'What can we realistically do to break out of algorithmic bubbles?'
            ],
            vocabulary: [
              { word: 'Recommendation Feed', definition: 'An algorithm that curates and displays posts, videos, or products based on predictions of what a user will click.' },
              { word: 'Feedback Loop', definition: 'A system design where outputs (e.g., clicks) are fed back into the algorithm as inputs, reinforcing a specific pattern of suggestions.' },
              { word: 'Filter Bubble', definition: 'A state of intellectual isolation that can result from personalized searches when a website algorithm selectively guesses what information a user would like to see.' }
            ],
            instructionalExplanation: `THE MECHANICS OF ENGAGEMENT

Recommendation algorithms on search platforms and video networks are designed with a primary goal: to maximize your screen time. The software tracks every interaction: what you pause on, what you comment on, what you share, and what you click. It uses these variables to build a profile of your interests.

FEEDBACK LOOPS AND POLARIZATION

By constantly showing you content that matches your profile, the system creates a feedback loop. If you click on one video about a hobby, the system will recommend ten more. Over time, the algorithm filters out alternative viewpoints, wrapping you in a filter bubble. Because sensational or controversial content tends to capture attention quickly, engagement metrics can prioritize extreme views over balanced news, impacting school discussions and community understanding.

REGAINING CONTROL

We do not have to accept algorithmic feeds passively. We can actively disrupt the profile tracking. By turning off autoplay, clearing search histories, seeking out diverse sources directly, and establishing strict device boundaries, we can construct a more intentional, balanced relationship with technology.`,
            discussionQuestions: [
              'How do recommendation feeds change what hobbies or music are popular in your school?',
              'Why might a company prioritize engagement metrics over content accuracy?'
            ],
            interactiveActivities: [
              {
                title: 'Algorithmic Profile Mapping Activity',
                instructions: 'Students interview a school librarian on how physical libraries organize books compared to how digital search engines sort information. They then draw a flowchart contrasting a human-curated library layout with an algorithm-driven video feed layout, identifying where inputs, sorting rules, and outputs occur.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Infinite Scroll Loop',
                description: 'A study by the Center for Humane Technology analyzed how infinite scroll designs and automated recommendations increased teenager screen time by 50 percent compared to paginated structures.',
                discussionPrompt: 'Is infinite scrolling a user helper tool or an engagement trap, and how should platforms be redesigned?'
              }
            ],
            realWorldExamples: [
              'Social media app recommending gaming accounts because you liked a single esports video.',
              'Shopping websites displaying similar shoes next to the checkout screen.'
            ],
            debatePrompts: [
              'Should schools block recommendation-driven apps on their local Wi-Fi, or should students learn to manage their own settings?'
            ],
            reflectionQuestions: [
              'How does your digital screen feed make you feel after 30 minutes? Calm, curious, or anxious?'
            ],
            assessmentQuestions: [
              {
                question: 'Portfolio Deliverable: Collaborative Feed Action Guide',
                rubric: 'Assess student guides for: (1) Technical explanation of recommendation feeds and filter bubbles. (2) Summary of librarian interview insights. (3) Inclusion of three actionable, step-by-step strategies for students to reset, bypass, or monitor algorithmic feeds.'
              }
            ],
            instructorGuidance: 'Focus the activity on systemic mapping. Help students see that algorithms are business tools designed to monetize attention.',
            commonMisconceptions: [
              'Myth: The feed displays the best or most accurate information. Fact: The feed displays whatever content is predicted to keep you browsing the longest.'
            ],
            accessibilityConsiderations: 'Provide transcript options for the librarian interview. Allow graphic flowcharts or written explanations.',
            extensionActivities: [
              'Conduct a home media diary tracking screen time, cataloging every time you followed an automated recommendation.'
            ],
            materialsRequired: [
              'Interview note cards',
              'Flowchart templates'
            ],
            supportingResources: [
              'Center for Humane Technology resources link',
              'TruthInTech Middle School Lab Guide 1'
            ]
          },
          {
            id: 'l-m2',
            unitId: 'u-m1',
            title: 'Visual Systems and Representation: Auditing Facial Search Engines',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on visual classification database bias. Quietly aligns with the Representation, Safeguards, and Equity principles of the TRANSPARENT Framework.',
            revisionHistory: [
              {
                id: 'rev-lm2-1',
                timestamp: '2026-07-21T08:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official flagship curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Visual Classification', 'Bias Audit', 'Digital Ethics'],
            competencies: ['Understanding AI systems', 'Recognizing bias and limitations', 'Understanding governance and accountability'],
            learningObjectives: {
              knowledge: [
                'Explain how facial classification software maps eyes, nose, and mouth coordinates to group faces.',
                'Identify historical research (e.g., Gender Shades study) documenting database representation gaps.'
              ],
              skills: [
                'Perform a mock audit of a visual search tool or database classifier.',
                'Compile visual representation statistics from search engine results.'
              ],
              judgment: [
                'Evaluate the civic implications of deploying biased image recognition software in retail or security.',
                'Synthesize arguments for database diversity regulations.'
              ],
              application: [
                'Design a database improvement protocol to counter classification bias.'
              ],
              reflection: [
                'Reflect on how visual classification errors affect user identity and public fairness.'
              ]
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Intermediate',
            format: 'Lab',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 1 (Who Feeds the Feed?).',
            keyConcepts: ['Facial Mapping', 'Classification Database', 'Algorithmic Bias', 'Gender Shades Study'],
            essentialQuestions: [
              'How do visual algorithms analyze human faces?',
              'Why does representation in training databases matter for public safety?',
              'What can we do to ensure database tools treat all communities fairly?'
            ],
            vocabulary: [
              { word: 'Facial Mapping', definition: 'The computational tracking of facial geometry points, such as the distance between eyes or mouth width, to classify or identify faces.' },
              { word: 'Algorithmic Bias', definition: 'Systematic errors in computer systems that produce unfair or skewed decisions, often stemming from unrepresentative training databases.' },
              { word: 'Gender Shades Study', definition: 'A landmark academic audit in 2018 proving that commercial facial analysis tools had significantly higher error rates for dark-skinned females compared to light-skinned males.' }
            ],
            instructionalExplanation: `HOW COMPUTER VISION MAPS FACES

Computer vision applications use facial mapping to locate faces in pictures. The program measures specific pixel configurations, calculating coordinates for key landmarks like eyes, eyebrows, nose, and mouth. The computer sorts these points into categories (e.g., age, gender, mood) by comparing them to images stored in its classification database.

THE IMPACT OF UNREPRESENTATIVE DATABASES

If the training database consists primarily of images of one demographic group, the visual model will be highly accurate for that group but inaccurate for others. The Gender Shades study by Joy Buolamwini and Timnit Gebru documented this issue, showing that top commercial facial models had error rates up to 34.7 percent for dark-skinned women, while maintaining nearly perfect accuracy for light-skinned men. When schools or security systems use these tools, visual misidentifications can lead to wrongful access restrictions or unfair treatment.

AUDITING AND DEMANDING BALANCE

To correct this bias, we must conduct independent audits of automated systems. By testing software against diverse test sets, we can hold creators accountable. Developers must rebuild databases to include representative training samples and establish rigorous pre-release bias testing.`,
            discussionQuestions: [
              'What could happen if a store uses a biased camera to check if customers are shoplifters?',
              'How can we prove to a company that their image recognition software is biased?'
            ],
            interactiveActivities: [
              {
                title: 'Search Engine Representation Audit',
                instructions: 'Students search for general terms like doctor, leader, or engineer in image search engines. They count the gender and ethnic presentation of the top 30 images, calculate percentages, and compare these results to real-world employment statistics. They map the discrepancies on poster paper.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Gender Shades Audit (2018)',
                description: 'Researchers evaluated face recognition software from three major technology vendors. The audit revealed that dark-skinned female subjects were misclassified significantly more often, sparking global conversations on AI accountability and database equity.',
                discussionPrompt: 'Why did the companies fail to catch these errors before launching their software, and how does public auditing protect civil liberties?'
              }
            ],
            realWorldExamples: [
              'A photo-tagging app failing to recognize a face because of low lighting or skin-tone classification bias.',
              'Security turnstiles at an airport terminal misreading traveler credentials.'
            ],
            debatePrompts: [
              'Should public buildings be prohibited from using face recognition software until error rates are equal for all demographic groups?'
            ],
            reflectionQuestions: [
              'How would you feel if a automated scanner failed to recognize you at a school entrance?'
            ],
            assessmentQuestions: [
              {
                question: 'Portfolio Deliverable: Community Representation Matrix & Corrective Proposal',
                rubric: 'Examine student proposals for: (1) Inclusion of search engine image audit statistics. (2) Accurate explanation of facial mapping and database bias. (3) Written critique of how database bias impacts community fairness. (4) Implementation plan detailing how to build a diverse, representative training database.'
              }
            ],
            instructorGuidance: 'Guide students to look at structural factors (training databases) rather than treating errors as random computer glitches. Ensure conversations are professional.',
            commonMisconceptions: [
              'Myth: Visual cameras see the world exactly like human eyes. Fact: Camera systems only recognize abstract mathematical arrays; they are fully dependent on training sets.'
            ],
            accessibilityConsiderations: 'Provide pre-calculated image search datasets for students who need assistance with online navigation.',
            extensionActivities: [
              'Draft an email to an image search company sharing your audit statistics and requesting information on database guidelines.'
            ],
            materialsRequired: [
              'Internet access for image searches',
              'Calculator sheets',
              'Representation matrix templates'
            ],
            supportingResources: [
              'Gender Shades official project website link',
              'Algorithmic Justice League public resources link'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'c-1',
    programId: 'p-1',
    name: 'The TruthInTech Civic Leadership Pathway (High School)',
    description: 'An advanced civic leadership curriculum for grades 9-12, focused on policy critique, stakeholder representation, and community governance proposals.',
    targetAudience: 'High school',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Civic Engagement', 'Stakeholder Analysis', 'Policy Evaluation'],
    internalNotes: 'Flagship curriculum for high school chapters (grades 9-12). Prepares students for formal policy evaluation and presenting to school boards or city councils.',
    units: [
      {
        id: 'u-h1',
        curriculumId: 'c-1',
        title: 'Unit 1: Algorithmic Governance in Public Institutions',
        description: 'Analyzing how Automated Decision Systems impact public trust, grading, and civil rights. Culminates in professional policy recommendations.',
        order: 1,
        lessons: [
          {
            id: 'l-h1',
            unitId: 'u-h1',
            title: 'Automated Decisions in Education: Grading and Scheduling Algorithms',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on the Action Plan: Evaluate & Design. Quietly integrates the Safeguards, Accountability, and Precision principles of the TRANSPARENT Framework.',
            revisionHistory: [
              {
                id: 'rev-lh1-1',
                timestamp: '2026-07-21T08:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official flagship curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['School Policy', 'Automated Decision Systems', 'Accountability'],
            competencies: ['Understanding governance and accountability', 'Reasoning about ethical tradeoffs', 'Understanding privacy and data'],
            learningObjectives: {
              knowledge: [
                'Define Automated Decision Systems (ADS) and their application in education.',
                'Analyze the legal and ethical obligations of public schools regarding algorithmic transparency.'
              ],
              skills: [
                'Draft a formal, professional email evaluating algorithmic scheduling policy to a superintendent.',
                'Conduct a multi-stakeholder interest analysis for automated grading models.'
              ],
              judgment: [
                'Evaluate the societal tradeoffs between administrative speed and individual human appeal mechanisms.',
                'Critique the validity of automated essay scoring database parameters.'
              ],
              application: [
                'Design a school board policy brief incorporating data safeguards and manual review processes.'
              ],
              reflection: [
                'Reflect on the value of human teacher feedback compared to automated performance scores.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Basic understanding of statistical averages and local school board operations.',
            keyConcepts: ['Automated Decision System', 'Algorithmic Transparency', 'Stakeholder Analysis', 'Appeal Right'],
            essentialQuestions: [
              'What happens when algorithms evaluate student academic performance?',
              'Why does algorithmic opacity matter to students and parents?',
              'What can we realistically do to ensure school software remains accountable?'
            ],
            vocabulary: [
              { word: 'Automated Decision System', definition: 'A system that uses data and algorithms to make or assist in decisions affecting individuals, such as grading essays or assigning school schedules.' },
              { word: 'Algorithmic Transparency', definition: 'The principle that the rules, parameters, and training data of an automated system must be open to inspection by those affected.' },
              { word: 'Appeal Right', definition: 'The guaranteed legal or policy mechanism allowing an individual to request a manual review of an automated decision by a qualified human examiner.' }
            ],
            instructionalExplanation: `THE RISE OF EDUCATIONAL AUTOMATION

School boards and educational publishers increasingly adopt Automated Decision Systems (ADS) to manage scheduling, predict drop-out risks, and grade student essays. These software models process past performance records, attendance histories, and essay sentence structures to output numerical scores and placements. Proponents argue these tools reduce administrative burdens and grade assignments quickly.

THE CHALLENGE OF ALGORITHMIC OPACITY

Unlike a human teacher, automated grading software cannot explain the qualitative reason for a score. If the training data contains biases (such as penalizing dialect variations or complex sentence structures), the system will reproduce those biases systematically. When school districts keep these algorithms private under commercial trade secret protections, students and parents are denied algorithmic transparency, leaving them unable to identify or correct unfair errors.

ESTABLISHING STUDENT SAFEGUARDS

Under democratic governance, public institutions must be accountable to the communities they serve. Any school district implementing automated systems should establish clear policies: mandatory pre-purchase reviews, open database standards, and a guaranteed right to appeal to a human educator. By drafting professional proposals, students can advocate for these safeguards before their local school boards.`,
            discussionQuestions: [
              'If a grading tool gives you a C minus on an essay but cannot explain why, has it fulfilled its educational purpose?',
              'How would you balance a school\'s need for fast grading with a student\'s right to detailed feedback?'
            ],
            interactiveActivities: [
              {
                title: 'School Board Simulation Lab',
                instructions: 'Students assume roles as school board members, parents, teachers, and student advocates. They review a proposal to purchase an automated essay-grading platform. Students negotiate specific policy constraints, such as requiring manual audits of essays scoring below a threshold, and vote on a final policy amendment.',
                duration: '40 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The UK A-Level Grading Controversy (2020)',
                description: 'During the pandemic, the UK government used an algorithm to estimate student grades. The system used historical school performance data, disproportionately downgrading students from lower-income schools while keeping private school grades steady. Public protests led to the system being abandoned.',
                discussionPrompt: 'How did the algorithm create systemic inequity, and what does this teach us about using historical data to predict individual performance?'
              }
            ],
            realWorldExamples: [
              'State standardized exams utilizing AI software to screen and grade written responses.',
              'High school software predicting course failure risk based on attendance and zip-code databases.'
            ],
            debatePrompts: [
              'Should school districts be legally barred from purchasing proprietary grading algorithms that do not permit open public code inspection?'
            ],
            reflectionQuestions: [
              'How does knowing your work is graded by a computer change your writing style or motivation?'
            ],
            assessmentQuestions: [
              {
                question: 'Portfolio Deliverable: School Board Executive Summary & Professional Email',
                rubric: 'Evaluate student submissions for: (1) A professional 1-page executive summary assessing the risks of automated grading algorithms. (2) A clear multi-stakeholder interest analysis. (3) A professional email addressed to a superintendent proposing specific policy safeguards, including human-in-the-loop review and appeal mechanisms.'
              }
            ],
            instructorGuidance: 'Encourage students to frame their arguments using policy terminology rather than emotional language. Focus on the procedural safeguards.',
            commonMisconceptions: [
              'Myth: Computer grading is always more objective than human grading. Fact: Grading software is trained on human teacher data, meaning it learns and repeats human biases.'
            ],
            accessibilityConsiderations: 'Provide templates for the policy brief. Structure role-playing positions clearly to guide participation.',
            extensionActivities: [
              'Obtain and review your school district\'s current software procurement guidelines, analyzing if they mention data privacy or algorithmic reviews.'
            ],
            materialsRequired: [
              'Simulation scenario briefs',
              'Executive summary writing guides'
            ],
            supportingResources: [
              'Official reports on the 2020 UK A-Level algorithm controversy',
              'TruthInTech High School Policy Brief Template'
            ]
          },
          {
            id: 'l-h2',
            unitId: 'u-h1',
            title: 'Evaluating Predictive Algorithmic Systems in Local Law Enforcement',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Covers predictive policing and municipal database auditing. Quietly integrates the Networks, Resilience, and Innovation principles of the TRANSPARENT Framework.',
            revisionHistory: [
              {
                id: 'rev-lh2-1',
                timestamp: '2026-07-21T08:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official flagship curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Predictive Policing', 'Civil Liberties', 'Ordinance Review'],
            competencies: ['Understanding governance and accountability', 'Recognizing bias and limitations', 'Understanding privacy and data'],
            learningObjectives: {
              knowledge: [
                'Explain how predictive policing algorithms process historical crime data to allocate resources.',
                'Analyze the relationship between historical arrest bias and automated output bias.'
              ],
              skills: [
                'Analyze municipal predictive policing ordinances.',
                'Structure a policy review matrix comparing algorithm efficiency with civil liberty protections.'
              ],
              judgment: [
                'Evaluate the risk of feedback loops in patrol dispatch algorithms.',
                'Assess how predictive maps affect neighborhood stigma and community trust.'
              ],
              application: [
                'Draft specific amendment recommendations for a local municipal surveillance ordinance.'
              ],
              reflection: [
                'Reflect on how data-driven tools shape relations between police departments and local residents.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Lesson 1 (Automated Decisions in Education).',
            keyConcepts: ['Predictive Policing', 'Feedback Loop', 'Stretching Data', 'Municipal Ordinance'],
            essentialQuestions: [
              'How do predictive policing systems forecast crime locations?',
              'Why does historical arrest data bias affect predictive accuracy?',
              'What can local communities do to regulate automated police tools?'
            ],
            vocabulary: [
              { word: 'Predictive Policing', definition: 'The application of analytical techniques to identify locations and times where crimes are predicted to occur, directing police patrols.' },
              { word: 'Stretching Data', definition: 'The use of historical arrest data as a proxy for crime occurrence, ignoring the reality that arrests reflect police focus and deployment history.' },
              { word: 'Municipal Ordinance', definition: 'A law passed by a local government (such as a city council) regulating public services, technologies, or safety protocols.' }
            ],
            instructionalExplanation: `PREDICTIVE POLICING MECHANICS

Predictive policing software uses historical crime databases to generate daily hot-spot maps. The algorithm categorizes crime records by date, location, and type, processing these vectors to forecast where future incidents are likely to happen. Police departments use these maps to dispatch patrols, claiming this maximizes resource efficiency.

THE DATA PROXY TRAP

A critical vulnerability in these systems is their reliance on arrest records as a proxy for crime occurrence. Arrest records do not reflect all crime; they reflect where officers historically conducted stops and arrests. If a police department historically sent more patrols to a lower-income neighborhood, those patrols generated more arrest records. Feeding this biased data into the algorithm tells the system to send more officers back to the same neighborhood, creating a self-fulfilling feedback loop that deepens neighborhood stigma and undermines civil liberties.

MUNICIPAL SAFEGUARDS AND PUBLIC HEARINGS

Many city councils have responded by passing municipal ordinances that require public hearings, impact assessments, and strict bans on facial recognition or predictive tracking before local police departments can purchase surveillance software. By reviewing local policies and participating in city council simulations, students learn how local communities govern emerging systems.`,
            discussionQuestions: [
              'If a predictive map only directs officers to neighborhoods where arrests already occurred, does it predict crime or recreate patrol patterns?',
              'How should a city council weigh police efficiency claims against resident privacy concerns?'
            ],
            interactiveActivities: [
              {
                title: 'Ordinance Review Lab',
                instructions: 'Students read a real-world municipal surveillance ordinance draft (e.g., Seattle or Oakland surveillance laws). They work in small groups to identify the accountability gaps (e.g., lack of independent auditor, missing public comment periods) and write specific line edits to correct the text.',
                duration: '45 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The PredPol Oakland Simulation (2016)',
                description: 'Researchers applied a predictive policing algorithm to historical drug arrest data in Oakland, California. The algorithm directed patrols almost exclusively to minority neighborhoods, even though public health data showed drug use was equal across the city.',
                discussionPrompt: 'Why did the algorithm focus on minority areas, and what does this teach us about the difference between real-world drug use and arrest data?'
              }
            ],
            realWorldExamples: [
              'A city using automated software to predict property crime risk corridors.',
              'Local police using mobile license plate readers to log car movements in public streets.'
            ],
            debatePrompts: [
              'Should predictive policing software be banned entirely, or can it be regulated with transparent public audits?'
            ],
            reflectionQuestions: [
              'How does the presence of automated surveillance tools in your neighborhood impact your sense of privacy and safety?'
            ],
            assessmentQuestions: [
              {
                question: 'Portfolio Deliverable: Civic Ordinance Review Matrix',
                rubric: 'Assess student matrices for: (1) Technical critique of how predictive algorithms create feedback loops. (2) Line-by-line critique of the selected municipal ordinance. (3) Inclusion of specific, actionable drafting edits that mandate independent audit reports and public comment hearings.'
              }
            ],
            instructorGuidance: 'Maintain a neutral, analytical environment. Focus on statutory construction, civil rights precedents, and democratic processes of local government.',
            commonMisconceptions: [
              'Myth: Algorithms ignore human prejudice and only evaluate facts. Fact: Algorithms process data generated by humans, meaning they reflect and codify historical human bias.'
            ],
            accessibilityConsiderations: 'Provide simplified summaries of ordinance drafts alongside the full legal texts to support diverse reading levels.',
            extensionActivities: [
              'Research whether your municipal government or police department has a public policy regarding automated database tools or surveillance software.'
            ],
            materialsRequired: [
              'Oakland/Seattle ordinance copies',
              'Ordinance review matrix worksheets'
            ],
            supportingResources: [
              'Human Rights Watch reports on predictive policing bias',
              'City council municipal policy guides'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'c-2',
    programId: 'p-1',
    name: 'The Algorithmic Justice & Governance Clinic (University & Professional)',
    description: 'A rigorous public policy, law, and systems analysis curriculum for university students, preparing them to produce consulting briefs, testimony, and frameworks for real-world policymakers.',
    targetAudience: 'University students',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Policy Analysis', 'Law', 'Risk Assessment', 'Procurement'],
    internalNotes: 'Graduate-level rigor. Focuses on advanced legal and policy analysis, procurement frameworks, and drafting legislative testimony.',
    units: [
      {
        id: 'u-u1',
        curriculumId: 'c-2',
        title: 'Unit 1: Legislative Policy and Public Procurement Governance',
        description: 'Analyzing high-stakes regulatory architectures, federal algorithmic accountability, and municipal procurement constraints.',
        order: 1,
        lessons: [
          {
            id: 'l-u1',
            unitId: 'u-u1',
            title: 'Auditing Automated Hiring Systems and the Algorithmic Accountability Act',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on the Action Plan: Investigate & Present. Quietly integrates the Safeguards, Accountability, and Equity principles of the TRANSPARENT Framework.',
            revisionHistory: [
              {
                id: 'rev-lu1-1',
                timestamp: '2026-07-21T08:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official flagship curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Federal Policy', 'Hiring Algorithms', 'Independent Audits'],
            competencies: ['Understanding governance and accountability', 'Recognizing bias and limitations', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: [
                'Analyze the federal regulatory landscape for Automated Decision Systems, focusing on the proposed Algorithmic Accountability Act.',
                'Explain the statutory requirements for independent third-party algorithmic audits in hiring.'
              ],
              skills: [
                'Draft a professional, evidence-based 2-page Legislative Policy Brief.',
                'Design a hiring software audit protocol with specific disparity ratio metrics.'
              ],
              judgment: [
                'Critique the balance between commercial trade secrets and regulatory oversight.',
                'Assess how proxy variables (e.g., gap years, word choices) hide discrimination in screening algorithms.'
              ],
              application: [
                'Formulate a risk classification matrix for automated hiring screening tools.'
              ],
              reflection: [
                'Reflect on the ethical implications of using automated scoring models to determine employment access.'
              ]
            },
            targetAgeGroup: '18-22 years',
            educationalLevel: 'University students',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '120 minutes',
            requiredPriorKnowledge: 'Familiarity with employment non-discrimination law (Title VII) and basic regression statistics.',
            keyConcepts: ['Algorithmic Accountability Act', 'Third-Party Audit', 'Title VII Compliance', 'Proxy Variable', 'Disparate Impact'],
            essentialQuestions: [
              'How should federal policy regulate automated hiring tools to protect applicant rights?',
              'Why is proprietary opacity an obstacle to regulatory compliance?',
              'What specific legislative recommendations will improve algorithmic accountability?'
            ],
            vocabulary: [
              { word: 'Algorithmic Accountability Act', definition: 'Proposed federal legislation requiring corporations to perform impact assessments and independent audits of high-risk automated decision systems.' },
              { word: 'Disparate Impact', definition: 'A legal doctrine under Title VII where an employer practice (including an algorithm) disproportionately screens out protected groups, unless business necessity is proven.' },
              { word: 'Proxy Variable', definition: 'An seemingly neutral data point (e.g., zip code or extracurricular sports) that correlates strongly with a protected status (e.g., race or disability), leading to indirect discrimination.' }
            ],
            instructionalExplanation: `REGULATING EMPLOYMENT AUTOMATION

Large corporations increasingly rely on Automated Hiring Systems (AHS) to parse resumes, analyze webcam video interviews, and grade cognitive assessment tests. These models process candidate profiles and output compatibility ranks. However, civil rights organizations have documented instances where screening tools disproportionately eliminated female and minority applicants. For instance, Amazon abandoned an internal resume screening tool in 2018 after discovering it penalized resumes containing the word womens because it was trained on historical hires who were predominantly male.

THE LEGAL FRAMEWORK OF ALGORITHMIC DISCRIMINATION

Under Title VII of the Civil Rights Act, employment tools that produce a disparate impact are illegal unless the employer can prove the tool is job-related and consistent with business necessity. Proving this in court is difficult when vendor companies refuse to reveal their source code, citing trade secret protections. The proposed federal Algorithmic Accountability Act seeks to address this by mandating that companies deploy third-party audits to evaluate bias, accuracy, and security before launch.

DRAFTING POLICY INTERVENTIONS

As policy analysts, university students must be capable of critiquing existing legislative proposals and drafting actionable recommendations. A professional policy brief must balance business innovation with applicant rights, offering clear enforcement mechanisms, risk thresholds, and disclosure standards suitable for congressional legislative offices.`,
            discussionQuestions: [
              'How does an algorithm\'s use of proxy variables challenge existing Title VII non-discrimination laws?',
              'Should hiring algorithm audits be public, or should results be restricted to regulatory agencies?'
            ],
            interactiveActivities: [
              {
                title: 'Regulatory Drafting Workshop',
                instructions: 'Students review the text of the proposed Algorithmic Accountability Act or a local equivalent (e.g., New York City Local Law 144 on Automated Employment Decision Tools). Working in teams of two, they draft specific policy amendments defining: (1) what constitutes a high-risk system, (2) specific mathematical thresholds for disparate impact, and (3) penalties for non-compliance.',
                duration: '50 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Amazon Automated Resume Bias (2018)',
                description: 'Amazon engineers built an algorithm to rate applicants from one to five stars. The model was trained on resumes submitted to the company over a 10-year period. Because the tech industry was male-dominated, the model taught itself that male candidates were preferred, penalizing resume words associated with women.',
                discussionPrompt: 'How did historical hiring patterns warp the training database, and what metrics should developers monitor to detect bias?'
              }
            ],
            realWorldExamples: [
              'Video interview tools tracking candidate facial movements and vocal tones to predict corporate fit.',
              'Online job boards automatically filtering out resumes that lack specific keyword combinations.'
            ],
            debatePrompts: [
              'Should candidates have a legal right to bypass AI resume screening and request an initial manual review by a human resources professional?'
            ],
            reflectionQuestions: [
              'How does automated screening affect the diversity of workplaces and the way candidates format their profiles?'
            ],
            assessmentQuestions: [
              {
                question: 'Portfolio Deliverable: Two-Page Legislative Policy Brief',
                rubric: 'Evaluate student briefs against graduate-level public policy standards: (1) Inclusion of a concise executive summary. (2) Analytical critique of NYC LL144 or the federal Algorithmic Accountability Act. (3) Concrete, evidence-based recommendations regarding audit standards, proxy variables, and enforcement. (4) Clean formatting using professional policy tables.'
              }
            ],
            instructorGuidance: 'Structure the lesson as a professional consulting clinic. Students should write in a neutral, objective, and analytical policy tone, relying on legal precedents and statistical data.',
            commonMisconceptions: [
              'Myth: Standard statistical audits automatically eliminate bias. Fact: Auditing only measures disparities against predefined targets; it cannot evaluate the underlying justice of the criteria.'
            ],
            accessibilityConsiderations: 'Ensure all regulatory texts are screen-reader accessible. Provide analytical frameworks for policy briefs.',
            extensionActivities: [
              'Obtain a public audit report from an employer currently using automated tools and evaluate whether it satisfies NYC Local Law 144 compliance.'
            ],
            materialsRequired: [
              'Federal AAA bill draft excerpts',
              'NYC LL144 audit guidelines'
            ],
            supportingResources: [
              'Congressional Research Service policy summaries',
              'Legal journals on Title VII and algorithmic disparate impact'
            ]
          },
          {
            id: 'l-u2',
            unitId: 'u-u1',
            title: 'Municipal AI Procurement and Risk Management Frameworks',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Addresses municipal procurement constraints and risk assessment models. Quietly integrates the Safeguards, Precision, and Resilience principles of the TRANSPARENT Framework.',
            revisionHistory: [
              {
                id: 'rev-lu2-1',
                timestamp: '2026-07-21T08:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official flagship curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Procurement Policy', 'Risk Mitigation', 'Municipal Government'],
            competencies: ['Understanding governance and accountability', 'Understanding privacy and data', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: [
                'Analyze the procurement procedures municipal governments use to acquire software.',
                'Formulate risk management frameworks categorized by severity levels.'
              ],
              skills: [
                'Draft a formal Legislative Testimony for a municipal public hearing.',
                'Construct a Risk Mitigation Matrix for city-level automated services.'
              ],
              judgment: [
                'Evaluate the fiscal and social impacts of vendor indemnity clauses in technology contracts.',
                'Critique municipal algorithms used for resource distribution, such as housing or school scheduling.'
              ],
              application: [
                'Create a standard procurement questionnaire for city departments seeking algorithmic services.'
              ],
              reflection: [
                'Reflect on how public trust is altered when public services are outsourced to private software corporations.'
              ]
            },
            targetAgeGroup: '18-22 years',
            educationalLevel: 'University students',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '120 minutes',
            requiredPriorKnowledge: 'Lesson 1 (Auditing Automated Hiring Systems).',
            keyConcepts: ['Software Procurement', 'Risk Mitigation Matrix', 'Indemnity Clause', 'Legislative Testimony'],
            essentialQuestions: [
              'How can municipal governments protect public values when buying private technology?',
              'Why do procurement rules represent the most effective point of algorithmic intervention?',
              'What specific procurement guidelines will protect privacy and ensure public oversight?'
            ],
            vocabulary: [
              { word: 'Software Procurement', definition: 'The formal administrative and legal process public agencies use to request proposals, evaluate bids, and contract with private tech vendors.' },
              { word: 'Risk Mitigation Matrix', definition: 'A management tool that identifies potential system failures, assesses their probability and impact, and outlines specific safeguards to counter them.' },
              { word: 'Indemnity Clause', definition: 'A contractual provision where one party agrees to assume liability and cover legal costs for damages, often used by tech vendors to shift lawsuit risks onto cities.' }
            ],
            instructionalExplanation: `PROCUREMENT AS GOVERNANCE

While federal regulation often moves slowly, municipal governments hold a powerful leverage point for technology governance: their purchasing power. Every year, cities buy millions of dollars in software to manage water distribution, route public transit, screen public housing applicants, and calculate benefit eligibility. By writing algorithmic accountability standards directly into procurement requirements, municipal agencies can force tech vendors to comply with public standards or lose lucrative government contracts.

CONTRACTUAL ROADBLOCKS TO ACCOUNTABILITY

A major obstacle in public technology acquisition is the standard vendor agreement. Private corporations often include clauses shielding their software from independent audits, asserting that code and training data are proprietary trade secrets. Furthermore, vendor indemnity clauses often shift all legal liability onto the city if the software is sued for discrimination. As a result, municipal taxpayers cover the cost of lawsuits arising from private algorithm errors, creating a significant public accountability gap.

DEVELOPING PROCUREMENT STANDARDS

To protect public interests, university researchers and policy leaders advise cities to adopt standard procurement guidelines. These frameworks require vendors to complete risk assessments, deliver diverse training databases, and accept audit access as a condition of bid submission. By drafting legislative testimony and risk matrices, students learn how to structure contracts to protect public rights.`,
            discussionQuestions: [
              'If a city uses proprietary software to allocate public housing, who is legally accountable if the software discriminates?',
              'How should city contracts balance proprietary intellectual property rights with the public\'s right to audit?'
            ],
            interactiveActivities: [
              {
                title: 'Procurement Negotiation Simulation',
                instructions: 'Students assume roles as city legal counsels, public housing administrators, and private technology sales representatives. They review a software contract bid for an automated housing allocation system. They negotiate clauses regarding source code escrow, audit rights, and legal indemnity, drafting a corrected final contract draft.',
                duration: '50 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The MiDAS Fraud System in Michigan (2015)',
                description: 'The Michigan Unemployment Agency purchased an automated fraud detection system. The software falsely accused over 40,000 claimants of fraud based on algorithmic mismatching, leading to asset seizures and bankruptcies before human reviews were restored.',
                discussionPrompt: 'Why did the procurement process fail to prevent the deployment of unverified fraud algorithms, and what contract terms would have prevented this disaster?'
              }
            ],
            realWorldExamples: [
              'Cities deploying automated transit scheduling algorithms that inadvertently reduce bus frequency in lower-income areas.',
              'Municipal housing agencies using private databases to screen renter eligibility.'
            ],
            debatePrompts: [
              'Should municipal governments be legally prohibited from signing technology contracts containing trade secret clauses that block public code audits?'
            ],
            reflectionQuestions: [
              'How does outsourcing public administrative choices to private vendors impact community faith in local democracy?'
            ],
            assessmentQuestions: [
              {
                question: 'Portfolio Deliverable: Legislative Testimony & Risk Mitigation Matrix',
                rubric: 'Evaluate student portfolios against professional governance standards: (1) Written Legislative Testimony suitable for a 3-minute public city council hearing. (2) Objectivity and command of administrative law. (3) A detailed Risk Mitigation Matrix analyzing algorithmic risks, probability weights, impact ranks, and specific oversight controls.'
              }
            ],
            instructorGuidance: 'Emphasize the mechanics of contract law and public administration. Guide students to design specific, legally-enforceable contract clauses rather than abstract recommendations.',
            commonMisconceptions: [
              'Myth: Municipal IT acquisitions only involve technical parameters. Fact: Software procurement is a civic policymaking choice that defines who has access to public resources.'
            ],
            accessibilityConsiderations: 'Provide standard risk assessment templates. Allow students to present their testimony orally or in structured transcripts.',
            extensionActivities: [
              'Locate and audit the software request-for-proposal guidelines for your local municipal transit or school agency, checking if they contain algorithm reviews.'
            ],
            materialsRequired: [
              'Software vendor contract draft',
              'Risk mitigation matrix sheets'
            ],
            supportingResources: [
              'Michigan MiDAS lawsuit documentation',
              'Municipal technology procurement templates'
            ]
          }
        ]
      }
    ]
  }
];
