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
    id: 'c-3',
    programId: 'p-1',
    name: 'TruthInTech Kids: Exploring Computers and AI',
    description: 'An introductory, play-based curriculum for young learners to discover how computers learn from examples, make choices, and interact with us kindly. Mapped onto foundational digital literacy skills.',
    targetAudience: 'Elementary school',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['AI Basics', 'Digital Citizenship', 'Play-Based', 'Kindness'],
    internalNotes: 'Official curriculum for elementary school chapters (grades 3-5). Emphasizes interactive slideshows and links to safety platforms like Interland.',
    units: [
      {
        id: 'u-e1',
        curriculumId: 'c-3',
        title: 'Unit 1: How Computers Think',
        description: 'Exploring how computers follow rules and how machine learning helps them recognize objects. Culminates in a Friendly Robot Drawing and Action Campaign (Action Plan Steps 1-7) where students identify AI in their lives.',
        order: 1,
        lessons: [
          {
            id: 'l-e1',
            unitId: 'u-e1',
            title: 'What is a Robot?',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Introduces young children to the difference between normal machines and smart machines. Simple, direct language.',
            revisionHistory: [
              {
                id: 'rev-le1-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official elementary curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Computers', 'Robots', 'Smart Tools'],
            competencies: ['Understanding AI systems', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: [
                'Describe what a computer is and identify computers in daily life.',
                'Explain that smart machines perform specific tasks and do not think like humans.'
              ],
              skills: [
                'Sort household appliances into computers vs non-computers.',
                'Recognize voice assistants as narrow software tools.'
              ],
              judgment: [
                'Distinguish between real-world smart tools and magical robots in movies.',
                'Understand that humans design all computer software.'
              ],
              application: [
                'Identify three smart tools in your home and list what jobs they do.'
              ],
              reflection: [
                'Think about how a robot vacuum helper makes a clean room, and who wrote its cleaning guide.'
              ]
            },
            targetAgeGroup: '8-10 years',
            educationalLevel: 'Elementary school',
            difficulty: 'Beginner',
            format: 'Lecture',
            estimatedDuration: '45 minutes',
            requiredPriorKnowledge: 'Basic comfort using a web browser and tablet.',
            keyConcepts: ['Computer', 'Smart Machine', 'Software Instructions'],
            essentialQuestions: [
              'What makes a machine smart?',
              'Who tells a computer what to do?'
            ],
            vocabulary: [
              { word: 'Computer', definition: 'A machine that follows instructions to process information or run applications.' },
              { word: 'Smart Tool', definition: 'A machine built to do a specific job on its own, like cleaning a room or answering a question.' },
              { word: 'Programmer', definition: 'A human who writes the list of instructions for a computer to follow.' }
            ],
            instructionalExplanation: `UNDERSTANDING SMART SYSTEMS

Computers are helpful tools. A standard computer does exactly what a human tells it to do. If you press a key on a keyboard, it shows the letter. It follows rules written by a programmer.

WHAT MAKES A ROBOT SMART?

Some newer systems can learn from examples instead of just following hardcoded instructions. We call these smart tools or narrow artificial intelligence. They are built for one specific job. For example, a smart vacuum maps a living room to clean dirt, but it cannot write stories, play chess, or feel feelings.

HUMANS ARE IN CHARGE

Every computer system is designed and managed by humans. The computer cannot make up its own goals. It only follows the math code we write. We must ensure that we use these tools to help people.`,
            discussionQuestions: [
              'If a smart toy robot can repeat words you say, does it understand the words?',
              'Why is it important to remember that humans write the rules for all smart tools?'
            ],
            interactiveActivities: [
              {
                title: 'The In-Website Slideshow Voting Game',
                instructions: 'Teachers run an interactive slideshow displaying pictures of different items (like a toaster, a puppy, a smartphone, and a smart speaker). Students vote by raising their hands on whether the item is a standard tool, a smart computer, or a living thing. The teacher then links to Google Quick Draw at https://quickdraw.withgoogle.com to demonstrate how a computer tries to recognize drawings based on simple shapes.',
                duration: '15 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Quick Draw Sketching helper',
                description: 'Google developed Quick Draw to show how computers recognize doodles. It is trained on millions of drawings made by people. It guesses what you are drawing by comparing your lines to the shapes it saw before.',
                discussionPrompt: 'Does the guessing game mean the computer is smart, or does it just match your lines to templates?'
              }
            ],
            realWorldExamples: [
              'Voice commands on a tablet playing a cartoon when you ask for it.',
              'A traffic light changing colors based on cameras counting cars.'
            ],
            debatePrompts: [
              'Should school tablets tell you to stop playing games after 30 minutes, or should that be a parent\'s rule?'
            ],
            reflectionQuestions: [
              'What is your favorite toy that uses batteries? Is it a standard machine, or is it a smart tool?'
            ],
            assessmentQuestions: [
              {
                question: 'Who writes the rules that computers follow?',
                answers: [
                  'The computer itself',
                  'A human programmer',
                  'The internet',
                  'A magical robot'
                ],
                correctAnswer: 'A human programmer',
                rubric: 'Checks if students understand human agency in computing.'
              }
            ],
            instructorGuidance: 'Keep language playful. Avoid technical jargon like algorithms or parameters. Focus on the core concept that computers are human-made tools that follow rules.',
            commonMisconceptions: [
              'Myth: Smart robots are alive and have feelings. Fact: Smart tools are machines running mathematical rules; they do not have feelings or thoughts.'
            ],
            accessibilityConsiderations: 'Provide large visual prints of slideshow cards. Allow students to point or use color cards to vote.',
            extensionActivities: [
              'Draw a picture of a robot you would build to help clean your school, and list three rules it must follow.'
            ],
            materialsRequired: [
              'Slideshow slides of appliances',
              'Drawing paper and crayons'
            ],
            supportingResources: [
              'Google Quick Draw online tool link',
              'TruthInTech Kids Slide Deck 1'
            ]
          },
          {
            id: 'l-e2',
            unitId: 'u-e1',
            title: 'How Computers Learn from Examples',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explains the concept of training data using visual classifiers. Tailored for elementary grades.',
            revisionHistory: [
              {
                id: 'rev-le2-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official elementary curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Learning', 'Examples', 'Data Basics'],
            competencies: ['Understanding AI systems', 'Understanding privacy and data'],
            learningObjectives: {
              knowledge: [
                'Explain that machine learning means showing a computer many examples.',
                'Understand that a computer only knows what is in its training examples.'
              ],
              skills: [
                'Create a visual sorting set to train a classmate.',
                'Identify missing examples in a simple sorting system.'
              ],
              judgment: [
                'Understand that a computer will make mistakes if we feed it incomplete examples.',
                'Recognize the importance of using diverse pictures when training.'
              ],
              application: [
                'Demonstrate how a webcam classifier recognizes different shapes based on training groups.'
              ],
              reflection: [
                'Reflect on how you learned to recognize an apple vs an orange, and how computers do the same.'
              ]
            },
            targetAgeGroup: '8-10 years',
            educationalLevel: 'Elementary school',
            difficulty: 'Beginner',
            format: 'Workshop',
            estimatedDuration: '45 minutes',
            requiredPriorKnowledge: 'Lesson 1 (What is a Robot?).',
            keyConcepts: ['Machine Learning', 'Training Examples', 'Data Library'],
            essentialQuestions: [
              'How does a computer learn without code?',
              'What happens if we train a computer with incomplete examples?'
            ],
            vocabulary: [
              { word: 'Machine Learning', definition: 'A way to teach a computer by showing it examples instead of writing code.' },
              { word: 'Training Examples', definition: 'The pictures, sounds, or words we feed to a computer to teach it patterns.' },
              { word: 'Classifier', definition: 'A tool that groups items into categories, like sorting fruits into apples or bananas.' }
            ],
            instructionalExplanation: `TEACHING WITH EXAMPLES

Instead of writing hardcoded rules, we can teach a computer by showing it examples. This is called machine learning. If we want a computer to recognize a cup, we show it thousands of pictures of cups from different angles.

THE Textbook RULE

A computer learns from its examples just like you learn from a school textbook. If your textbook only has pictures of red apples, you might think a green apple is a pear. The same thing happens to a computer. If we only show it red apples, it will not know that green apples are apples too.

DIVERSITY MATTERS

Because computers learn exactly what we show them, we must be very careful to use diverse and balanced examples. We should include all shapes, colors, and sizes so the computer is fair to everyone.`,
            discussionQuestions: [
              'If you train a computer with pictures of cats but only show it black cats, what will it say when it sees a white cat?',
              'How is teaching a computer like training a pet puppy?'
            ],
            interactiveActivities: [
              {
                title: 'Webcam Shape Training Simulation',
                instructions: 'The teacher runs an interactive slideshow and guides students to visit Google Teachable Machine at https://teachablemachine.withgoogle.com. Students use a tablet webcam to capture 20 images of a circle card (labeled Category A) and 20 images of a triangle card (labeled Category B). They click train and run the simulation live to observe the computer classify new cards.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Teachable Machine Shape Recognition',
                description: 'Students use Google Teachable Machine to train a model. They observe that if they rotate a card or change the room lighting, the computer sometimes makes mistakes because those variations were missing from the training sets.',
                discussionPrompt: 'How can we fix the computer\'s mistakes? What new images should we capture?'
              }
            ],
            realWorldExamples: [
              'A photo app recognizing your face because you have many photos saved in your album.',
              'An email system blocking junk mail because it saw thousands of spam messages before.'
            ],
            debatePrompts: [
              'If a computer makes a mistake because its training examples were bad, who is to blame: the computer or the programmer?'
            ],
            reflectionQuestions: [
              'How did you learn to tell the difference between a cat and a dog when you were younger?'
            ],
            assessmentQuestions: [
              {
                question: 'What happens if we train an image AI using only photos of white cars?',
                answers: [
                  'It will automatically know what a red car is.',
                  'It will fail to recognize a red car as a car.',
                  'It will stop working entirely.',
                  'It will transform into a self-driving vehicle.'
                ],
                correctAnswer: 'It will fail to recognize a red car as a car.',
                rubric: 'Verifies understanding of dataset limitations.'
              }
            ],
            instructorGuidance: 'Emphasize that the machine has no brain. It simply matches lines, colors, and pixels to the folders we gave it. Use physical cards for visual aid.',
            commonMisconceptions: [
              'Myth: Computers can guess things they have never seen. Fact: A computer can only match patterns to the training groups it has already processed.'
            ],
            accessibilityConsiderations: 'Provide pre-cut colored cardboard shapes (circles, triangles) for kids who have difficulty drawing.',
            extensionActivities: [
              'Create a physical sorting game using buttons. Sort them by color, size, and number of holes, and explain your sorting rules.'
            ],
            materialsRequired: [
              'Webcam-enabled tablet or laptop',
              'Paper shapes',
              'Instruction cards'
            ],
            supportingResources: [
              'Google Teachable Machine online platform',
              'TruthInTech Kids Worksheet 2'
            ]
          }
        ]
      },
      {
        id: 'u-e2',
        curriculumId: 'c-3',
        title: 'Unit 2: Algorithmic Kindness',
        description: 'Understanding fairness and how we can be kind digital citizens when using technology. Culminates in a School Algorithmic Fairness poster campaign (Action Plan Steps 1-7) where kids identify rules in their school and check if they are fair to everyone.',
        order: 2,
        lessons: [
          {
            id: 'l-e3',
            unitId: 'u-e2',
            title: 'Playing Fair with Rules',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explains fairness, rules, and bias in a way suited for elementary students using playground analogies.',
            revisionHistory: [
              {
                id: 'rev-le3-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official elementary curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Fairness', 'Rules', 'Ethics for Kids'],
            competencies: ['Recognizing bias and limitations', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: [
                'Define what fairness means in simple terms.',
                'Explain that computer rules are written by humans and can sometimes be unfair.'
              ],
              skills: [
                'Audit a playground game rule for fairness.',
                'Propose updates to rules to ensure everyone is included.'
              ],
              judgment: [
                'Evaluate if a rule that helps some kids while leaving others out is fair.',
                'Understand that technology should be designed to help all community members.'
              ],
              application: [
                'Review a simple video game rule and identify who is excluded from participating.'
              ],
              reflection: [
                'Reflect on how it feels when a game rule excludes you from playing with your friends.'
              ]
            },
            targetAgeGroup: '8-10 years',
            educationalLevel: 'Elementary school',
            difficulty: 'Beginner',
            format: 'Discussion',
            estimatedDuration: '45 minutes',
            requiredPriorKnowledge: 'Lesson 2 (How Computers Learn).',
            keyConcepts: ['Fairness', 'Rules', 'Exclusion'],
            essentialQuestions: [
              'What does it mean for a rule to be fair?',
              'How can a computer rule exclude people?'
            ],
            vocabulary: [
              { word: 'Fairness', definition: 'Making sure everyone has an equal opportunity to participate and is treated with respect.' },
              { word: 'Exclusion', definition: 'Leaving someone out of a group, game, or activity.' },
              { word: 'Algorithm Rule', definition: 'A step-by-step instruction a computer follows to make a choice.' }
            ],
            instructionalExplanation: `FAIRNESS IN DAILY LIFE

We use rules every day. In school, rules tell us how to line up or share toys. A fair rule makes sure that everyone gets a turn and no one is left out.

COMPUTER RULES

Computers run on rules called algorithms. If a school uses a computer program to choose who gets to play on the soccer team, the program follows mathematical rules. If the rule says, choose the tallest kids, it excludes shorter kids.

MAKING RULES KIND

Since humans write these computer rules, we can change them! We must double-check our rules to make sure they do not exclude people based on their height, age, or background. A kind rule is an inclusive rule.`,
            discussionQuestions: [
              'If a classroom rules engine only gives gold stars to kids who finish their math fast, is that fair to kids who work slowly but carefully?',
              'How can we make sure our classroom technology rules are fair to everyone?'
            ],
            interactiveActivities: [
              {
                title: 'The Playground Rule Maker',
                instructions: 'Students break into groups. They review a game rule (e.g., only children with blue shoes can play tag). They discuss why this is unfair, rewrite the rule to include everyone, and test their new rule. Teachers link to MIT Scratch editor at https://scratch.mit.edu to show how setting simple block rules changes sprite behaviors.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Blue Shoe Rule',
                description: 'A school playground implemented a digital check-in gate that only opened for kids wearing specific colors. Kids without those colors had to wait in a slow line.',
                discussionPrompt: 'How does this digital rule cause exclusion, and how would you redesign the gate system?'
              }
            ],
            realWorldExamples: [
              'A video game controller that is too large for small hands, excluding younger players.',
              'A school website that only works with fast internet connections, excluding kids without home access.'
            ],
            debatePrompts: [
              'Should a computer program decide who gets the playground swing, or should we take turns on our own?'
            ],
            reflectionQuestions: [
              'Recall a time you were left out of a game. How did it feel, and how can we use technology to prevent that?'
            ],
            assessmentQuestions: [
              {
                question: 'What is it called when a computer rule leaves specific kids out of a game?',
                answers: [
                  'Exclusion',
                  'Inclusion',
                  'Programming',
                  'Formatting'
                ],
                correctAnswer: 'Exclusion',
                rubric: 'Verifies vocabulary retention for fairness.'
              }
            ],
            instructorGuidance: 'Use physical playground examples. Anchor the abstract concept of algorithmic bias in the concrete experience of exclusion on the playground.',
            commonMisconceptions: [
              'Myth: If a computer program selects who wins, it is always fair. Fact: Computer programs follow human rules, which can replicate human bias and exclusion.'
            ],
            accessibilityConsiderations: 'Support visual drawing or oral communication of rules for children with learning variations.',
            extensionActivities: [
              'Create a poster illustrating your updated inclusive playground rule to display in the school hallway.'
            ],
            materialsRequired: [
              'Drawing paper',
              'Crayons',
              'Scratch editor access (optional)'
            ],
            supportingResources: [
              'MIT Scratch editor link',
              'Common Sense Education Digital Citizenship guidelines'
            ]
          },
          {
            id: 'l-e4',
            unitId: 'u-e2',
            title: 'Kindness Online and Safety',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches elementary students the basics of personal data protection and digital respect using Google Interland references.',
            revisionHistory: [
              {
                id: 'rev-le4-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official elementary curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Privacy', 'Safety', 'Digital Respect'],
            competencies: ['Understanding privacy and data', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: [
                'Define private information and list items that must be kept safe.',
                'Explain that computer systems collect data about what we do online.'
              ],
              skills: [
                'Separate safe information to share from private information.',
                'Practice kind communication when typing messages.'
              ],
              judgment: [
                'Recognize that private information should not be shared without a parent\'s permission.',
                'Understand that online words can affect other people\'s feelings.'
              ],
              application: [
                'Complete a privacy audit worksheet identifying safe sharing choices.'
              ],
              reflection: [
                'Reflect on how your digital footprint represents who you are in school and online.'
              ]
            },
            targetAgeGroup: '8-10 years',
            educationalLevel: 'Elementary school',
            difficulty: 'Beginner',
            format: 'Workshop',
            estimatedDuration: '45 minutes',
            requiredPriorKnowledge: 'Lesson 3 (Playing Fair with Rules).',
            keyConcepts: ['Private Information', 'Data Protection', 'Digital Footprint'],
            essentialQuestions: [
              'What information is safe to share online?',
              'How do our online messages affect others?'
            ],
            vocabulary: [
              { word: 'Private Information', definition: 'Sensitive facts like your home address, full name, or passwords that should not be shared online.' },
              { word: 'Data Collection', definition: 'The process of gathering and saving details about what you do on a computer.' },
              { word: 'Digital Footprint', definition: 'The trail of pictures, words, and pages you leave behind when you use the internet.' }
            ],
            instructionalExplanation: `KEEPING INFO SAFE

The internet allows us to learn and play. However, we must protect our private information. Your home address, passwords, school name, and phone number are private. They belong to you and should never be shared without a parent\'s permission.

DATA TRACKING

When you use apps, they save details about what you search for and click. This data collection builds a digital profile. Companies use this profile to show you advertisements. We must lock our settings to keep our profiles private.

KIND WORDS

The internet connects us to real people. Messages we type are read by others. We should always use the same kind words online that we use face-to-face. Our digital footprint should show respect and kindness.`,
            discussionQuestions: [
              'Is it safe to share your favorite color with a game avatar? What about your home address?',
              'How do you feel when someone sends a kind message on your school tablet?'
            ],
            interactiveActivities: [
              {
                title: 'The Safe Sharing Slideshow',
                instructions: 'The teacher runs an interactive slideshow detailing safe vs unsafe scenarios. Students decide whether to share or lock the information. The teacher links to Google Interland at https://beinternetawesome.withgoogle.com/en_us/interland (Mindful Mountain and Tower of Treasure games) to play the data safety simulation.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Interland Treasure Tower',
                description: 'In Google\'s Interland game, players help an Internaut secure their treasures (private data) from hackers and phishers by storing them in a vault.',
                discussionPrompt: 'What treasures did you have to lock in the vault during the game, and why do we keep them secret?'
              }
            ],
            realWorldExamples: [
              'A tablet game asking for your location before letting you play.',
              'An educational website requiring a password that you do not share with friends.'
            ],
            debatePrompts: [
              'Should websites be allowed to ask for your name before you play a free puzzle game?'
            ],
            reflectionQuestions: [
              'What footprint do you want to leave behind on the internet? What words describe your footprint?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is private information that you should keep secret?',
                answers: [
                  'Your favorite flavor of ice cream',
                  'Your home address and password',
                  'Your favorite animal',
                  'The title of a book you read'
                ],
                correctAnswer: 'Your home address and password',
                rubric: 'Verifies recognition of sensitive personal data.'
              }
            ],
            instructorGuidance: 'Do not make children fearful of the internet. Frame the discussion around keeping personal data secure, just like locking a bicycle or keeping a diary private.',
            commonMisconceptions: [
              'Myth: Anything you post online disappears when you delete the app. Fact: Websites and databases save copies of posts, which become part of your permanent digital footprint.'
            ],
            accessibilityConsiderations: 'Provide large visual icons for lock vs share controls.',
            extensionActivities: [
              'Create a paper safe-box. Write down three private items on slips of paper, put them in the safe-box, and explain why they must stay locked.'
            ],
            materialsRequired: [
              'Paper box template',
              'Safety checklists',
              'Internet-enabled tablets'
            ],
            supportingResources: [
              'Google Be Internet Awesome curriculum guide',
              'TruthInTech Kids Privacy Worksheet 4'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'c-2',
    programId: 'p-1',
    name: 'TruthInTech Prep: Algorithms, Data, and Our Communities',
    description: 'An inquiry-based curriculum designed for middle school students to explore how algorithms process databases, identify bias, and shape social media recommendation feeds. Prepares students to be active digital citizens.',
    targetAudience: 'Middle school',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['Algorithms', 'Social Media', 'Data Bias', 'Digital Citizenship'],
    internalNotes: 'Official curriculum for middle school chapters (grades 6-8). Focuses on recommendation loops, data profiles, and community consensus.',
    units: [
      {
        id: 'u-m1',
        curriculumId: 'c-2',
        title: 'Unit 1: Foundations of Algorithms and Feeds',
        description: 'Demystifying recommendation loops and analyzing how digital profiles are built from user data. Culminates in a Media Habits Audit and Presentation (Action Plan Steps 1-7) where students evaluate tracking settings on school devices.',
        order: 1,
        lessons: [
          {
            id: 'l-m1',
            unitId: 'u-m1',
            title: 'How Recommendation Feeds Work',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explains the mechanics of loop filters, prediction variables, and feedback loops in social feeds.',
            revisionHistory: [
              {
                id: 'rev-lm1-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official middle school curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Algorithms', 'Feeds', 'Social Media', 'Feedback Loops'],
            competencies: ['Understanding AI systems', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: [
                'Explain how recommendation algorithms predict user preferences.',
                'Define what a feedback loop is and how it causes filter bubbles.'
              ],
              skills: [
                'Map the input-output sequence of a video recommendation feed.',
                'Identify features in apps designed to capture and hold user attention.'
              ],
              judgment: [
                'Evaluate the impact of constant recommendation updates on personal attention and reading habits.',
                'Critique the use of infinite scroll mechanics in teen applications.'
              ],
              application: [
                'Deconstruct a mock feed recommendation sequence to pinpoint which likes triggered specific ads.'
              ],
              reflection: [
                'Reflect on how much control you have over what you see online compared to what the algorithm suggests.'
              ]
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Beginner',
            format: 'Lecture',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Basic experience using social media or video streaming platforms.',
            keyConcepts: ['Recommendation Algorithm', 'Feedback Loop', 'Filter Bubble', 'Attention Economy'],
            essentialQuestions: [
              'How does an algorithm decide what video to show you next?',
              'Why do streaming platforms want to keep you online as long as possible?'
            ],
            vocabulary: [
              { word: 'Recommendation Algorithm', definition: 'A set of rules used by platforms to predict what content a user will want to see based on past choices.' },
              { word: 'Feedback Loop', definition: 'A process where a system\'s output is recycled as input, reinforcing and exaggerating initial patterns.' },
              { word: 'Filter Bubble', definition: 'A state of intellectual isolation where an algorithm only shows content that aligns with your pre-existing beliefs.' }
            ],
            instructionalExplanation: `MECHANICS OF SOCIAL FEEDS

When you scroll through video apps or music streaming channels, you do not see a random list of files. You see a highly customized feed. This feed is generated by a recommendation algorithm.

THE PREDICTION MODEL

Every search, tap, watch duration, and like is recorded as a data point. The algorithm processes these points to estimate a probability score for other files. If the model estimates a 95 percent probability that you will click a specific video, that video is placed at the top of your feed.

THE FEEDBACK LOOP AND FILTER BUBBLES

When you click the recommended video, that click is fed back into the algorithm as a new data point. The system adjusts its weights, recommending even more similar videos. This is a feedback loop. Over time, this loop constructs a filter bubble, isolating you from alternative perspectives and only showing content that matches your existing interests.`,
            discussionQuestions: [
              'If a streaming platform only shows you videos that make you angry, why is the algorithm doing that? How does it benefit the platform?',
              'How does a filter bubble impact our ability to talk about complex community issues with neighbors who disagree with us?'
            ],
            interactiveActivities: [
              {
                title: 'The Feedback Loop Simulation',
                instructions: 'Students participate in a classroom paper simulation. One student acts as the "User" selecting cards of interest (sports, gaming, news). Another acts as the "Algorithm," analyzing selections and placing matching cards on the user\'s desk. The teacher links to Google Quick Draw at https://quickdraw.withgoogle.com to demonstrate how instant classification rules filter objects.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Infinite Scroll Mechanic',
                description: 'Social platforms replaced page buttons with infinite scroll, meaning new content loads continuously. This design choice leverages human psychological cues to maximize screen time.',
                discussionPrompt: 'How does infinite scroll impact your self-control? What rules could help you set limits?'
              }
            ],
            realWorldExamples: [
              'A video platform autoplaying a new clip immediately after the current one finishes.',
              'Shopping websites suggesting items because customers who bought your item also bought those suggestions.'
            ],
            debatePrompts: [
              'Should social media platforms be legally prohibited from using automated autoplay and infinite scroll mechanics for users under 16?'
            ],
            reflectionQuestions: [
              'Think about the last time you spent more time than intended on a device. What design elements kept you scrolling?'
            ],
            assessmentQuestions: [
              {
                question: 'What is a "filter bubble"?',
                answers: [
                  'A software program that filters out spam emails.',
                  'A state of isolation where an algorithm only shows you content matching your existing views.',
                  'A hardware filter that keeps computer servers cool.',
                  'An application that deletes search history after 24 hours.'
                ],
                correctAnswer: 'A state of isolation where an algorithm only shows you content matching your existing views.',
                rubric: 'Tests comprehension of recommendation feed outcomes.'
              }
            ],
            instructorGuidance: 'Keep discussions interactive. Have students draw diagrams showing how actions feed back into prediction engines.',
            commonMisconceptions: [
              'Myth: Feeds display content in a simple chronological order. Fact: Feeds are ranked dynamically by statistical models designed to optimize engagement and screen time.'
            ],
            accessibilityConsiderations: 'Provide large-print card handouts for the loop simulation.',
            extensionActivities: [
              'Log the next three recommendations you receive on an app, write down what actions triggered them, and present your logs to the class.'
            ],
            materialsRequired: [
              'Topic cards for feed simulation',
              'Whiteboard'
            ],
            supportingResources: [
              'Center for Humane Technology educational guides',
              'TruthInTech Prep Slide Deck 1'
            ]
          },
          {
            id: 'l-m2',
            unitId: 'u-m1',
            title: 'Data Collection and Our Profiles',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explains tracking cookies, personal profiles, and data broker operations to middle school audiences.',
            revisionHistory: [
              {
                id: 'rev-lm2-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official middle school curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Privacy', 'Data Collection', 'Digital Profile'],
            competencies: ['Understanding privacy and data', 'Evaluating evidence'],
            learningObjectives: {
              knowledge: [
                'Explain how companies harvest data from searches, app usage, and location tracking.',
                'Describe how data brokers bundle individual files to build consumer profiles.'
              ],
              skills: [
                'Locate and read app privacy permissions on a mobile device.',
                'Categorize personal data into public records vs private files.'
              ],
              judgment: [
                'Evaluate the safety trade-offs of allowing apps to track location history.',
                'Understand how personalized profiles can be used to serve manipulative advertisements.'
              ],
              application: [
                'Analyze an app\'s privacy disclosures to document what third parties have access to user data.'
              ],
              reflection: [
                'Consider how much personal information is collected by online databases without your active awareness.'
              ]
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 5 (How Recommendation Feeds Work).',
            keyConcepts: ['Data Collection', 'Consumer Profile', 'Tracking Cookie', 'Data Brokers'],
            essentialQuestions: [
              'What data trail do you leave behind when you use a smartphone?',
              'Who buys and sells your digital profile?'
            ],
            vocabulary: [
              { word: 'Data Collection', definition: 'The systemic harvesting of user metrics, logs, and preferences by computer systems.' },
              { word: 'Data Broker', definition: 'A company that collects personal data from public records and app logs to bundle and sell to third parties.' },
              { word: 'Tracking Cookie', definition: 'A small file stored in your browser that tracks your activities across different websites.' }
            ],
            instructionalExplanation: `THE TRACKING NETWORKS

Every action you take on a mobile device leaves a trace. Search keywords, map coordinates, app download logs, and even battery levels are harvested by data collection networks.

BUILDING THE CONSUMER PROFILE

This data is not kept in separate folders. Data brokers aggregate and combine files from multiple apps. They use cross-site trackers to link your tablet activities to your home network. By grouping these files, they create a consumer profile detailing your hobbies, favorite brands, neighborhood, and interests.

THE COMPILED VALUE

These profiles are sold to advertisers who serve highly targeted ads. If your profile shows an interest in soccer and gaming, you will see ads for gaming shoes. We must audit our app settings to block tracking and secure our profiles.`,
            discussionQuestions: [
              'If a fitness app tracks your GPS coordinates, does that fit the app\'s job description? Why does it save that history?',
              'How does data collection affect our personal privacy and freedom of choices?'
            ],
            interactiveActivities: [
              {
                title: 'Target Advertising Simulation',
                instructions: 'Students work in pairs. One student acts as an "Advertiser" and the other as a "Data Broker" holding user profile logs. The advertiser must purchase profiles matching specific criteria to serve targeted ad cards. The teacher links to Google Be Internet Awesome at https://beinternetawesome.withgoogle.com to explore privacy kingdoms.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Data Brokers and Youth Metrics',
                description: 'Investigating how mobile game applications harvest user age indicators, location settings, and contact lists to share with advertising companies.',
                discussionPrompt: 'Why should laws protect children from having their profiles compiled and sold?'
              }
            ],
            realWorldExamples: [
              'A mapping app recommending restaurants because you are walking near them.',
              'Social media channels displaying ads for products you searched for on other browser tabs.'
            ],
            debatePrompts: [
              'Should companies be legally barred from collecting any location logs from users under 18?'
            ],
            reflectionQuestions: [
              'If you could request a copy of your compiled consumer profile today, what things do you think it would say about your habits?'
            ],
            assessmentQuestions: [
              {
                question: 'What is the primary function of a data broker?',
                answers: [
                  'To repair broken computer networks.',
                  'To collect, bundle, and sell personal user data profiles to advertisers.',
                  'To design security programs for bank websites.',
                  'To filter spam calls on mobile phones.'
                ],
                correctAnswer: 'To collect, bundle, and sell personal user data profiles to advertisers.',
                rubric: 'Verifies understanding of data brokers.'
              }
            ],
            instructorGuidance: 'Focus on setting defaults. Explain that the issue is not just individual settings, but the lack of default options that protect user privacy.',
            commonMisconceptions: [
              'Myth: If you clear browser history, companies forget your profile. Fact: Cross-site trackers use device fingerprinting to recognize your device regardless of history cleans.'
            ],
            accessibilityConsiderations: 'Provide digital profile guides in large-print formats.',
            extensionActivities: [
              'Conduct a settings audit of three apps on your phone and list what trackers you successfully disabled.'
            ],
            materialsRequired: [
              'Profile cards',
              'Target ad cards',
              'Audit worksheets'
            ],
            supportingResources: [
              'Consumer Reports Digital Lab privacy tools',
              'TruthInTech Prep Profile Template'
            ]
          }
        ]
      },
      {
        id: 'u-m2',
        curriculumId: 'c-2',
        title: 'Unit 2: Uncovering Bias in Communities',
        description: 'Exploring how proxy variables and automated scoring systems replicate human bias in school and city services. Culminates in a Community Proxy Audit (Action Plan Steps 1-7) where students evaluate public decision rubrics.',
        order: 2,
        lessons: [
          {
            id: 'l-m3',
            unitId: 'u-m2',
            title: 'Proxy Variables and Hidden Bias',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches algorithmic proxies and historical bias using middle-school level analogies.',
            revisionHistory: [
              {
                id: 'rev-lm3-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official middle school curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Ethics', 'Bias', 'Proxies', 'Community'],
            competencies: ['Recognizing bias and limitations', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: [
                'Define what a proxy variable is and identify examples.',
                'Explain how algorithms inherit bias from historical training data.'
              ],
              skills: [
                'Locate proxy indicators in a decision scorecard.',
                'Propose updates to rules to reduce systematic bias.'
              ],
              judgment: [
                'Evaluate if using proxies like zip codes to estimate financial credit is fair to low-income neighborhoods.',
                'Understand the difference between deliberate discrimination and systemic bias.'
              ],
              application: [
                'Examine school scoring sheets and replace proxies with objective, capability-based variables.'
              ],
              reflection: [
                'Consider how historical social inequalities are repeated when computers automate past decisions.'
              ]
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Intermediate',
            format: 'Discussion',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 6 (Data Collection and Our Profiles).',
            keyConcepts: ['Algorithmic Bias', 'Proxy Variable', 'Systemic Fairness'],
            essentialQuestions: [
              'How can an algorithm discriminate even if demographics are hidden?',
              'What are the community impacts of proxy-based scoring?'
            ],
            vocabulary: [
              { word: 'Proxy Variable', definition: 'An indirect measurement used to stand in for a demographic category, such as using zip codes to estimate race or income.' },
              { word: 'Algorithmic Bias', definition: 'Systematic errors in code that create unfair advantages for one group over another.' },
              { word: 'Systemic Inequality', definition: 'Pre-existing structural inequalities in society that are codified into datasets.' }
            ],
            instructionalExplanation: `UNDERSTANDING ALGORITHMIC PROXIES

A common claim is that computers are neutral because they only run mathematical formulas. However, when algorithms process historical data, they learn to repeat human biases.

THE ROLE OF PROXIES

Even if programmers delete explicit variables like race, gender, or age, the computer finds proxy variables. For example, if a model is trained to evaluate candidates for a science camp, and it uses zip codes, vocabulary styles, or high schools as inputs, it will reconstruct demographic groups and repeat past patterns of exclusion.

THE HOUSING ANALOGY

If banks historically denied loans to people in specific neighborhoods, an algorithm trained on those histories will see the zip code as a predictor of default. This replicates systemic housing inequalities without explicitly tracking race.`,
            discussionQuestions: [
              'If an algorithm uses your school name to rate your scholarship application, what biases could slip into the score?',
              'How can we detect and remove proxy variables to make technology fairer?'
            ],
            interactiveActivities: [
              {
                title: 'The Scholarship Proxy Audit',
                instructions: 'Students examine a list of 10 student profiles applying for a camp. They identify proxy variables (e.g., home computer access, after-school sport costs) that favor wealthy students and draft a refined scoring rubric. The teacher links to MIT App Inventor AI tools at https://appinventor.mit.edu to showcase how image classifiers can be trained and audited.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Zip Code Proxy Case',
                description: 'An online delivery system charged higher prices to neighborhoods with specific zip codes, which overlapped with low-income communities.',
                discussionPrompt: 'Is this business decision fair? How does using zip codes as a proxy harm families?'
              }
            ],
            realWorldExamples: [
              'Hiring software downgrading resumes with long travel times, acting as a proxy for socioeconomic class.',
              'Ad platforms serving engineering camp flyers to boys based on past sports clicks.'
            ],
            debatePrompts: [
              'Should public schools be legally barred from using any admissions scoring tools that track parent education levels?'
            ],
            reflectionQuestions: [
              'How do proxies hide bias behind mathematical scores? What indicators represent your capabilities fairly?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is a proxy variable for household wealth?',
                answers: [
                  'A student\'s test score',
                  'The student\'s zip code and school district',
                  'The title of the student\'s favorite book',
                  'The student\'s test duration'
                ],
                correctAnswer: 'The student\'s zip code and school district',
                rubric: 'Tests identification of proxy variables.'
              }
            ],
            instructorGuidance: 'Anchor the lesson in school scenarios. Explain that biases are not typically intentional programming choices, but structural outcomes of training on unequal pasts.',
            commonMisconceptions: [
              'Myth: Deleting demographic columns makes a system completely neutral. Fact: Machine learning engines easily reconstruct missing fields by linking remaining proxy fields.'
            ],
            accessibilityConsiderations: 'Provide screen-reader compatible worksheets with simplified profiles.',
            extensionActivities: [
              'Select a school evaluation rubric and write down two proxy variables that might disadvantage specific students, with suggestions to fix them.'
            ],
            materialsRequired: [
              'Scholarship profile sheets',
              'Proxy worksheets',
              'Markers'
            ],
            supportingResources: [
              'MIT App Inventor AI resources',
              'TruthInTech Prep Bias Guide'
            ]
          },
          {
            id: 'l-m4',
            unitId: 'u-m2',
            title: 'Understanding the Black Box',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explains black-box neural networks, explainability, and the necessity of human-in-the-loop overrides at a middle school level.',
            revisionHistory: [
              {
                id: 'rev-lm4-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official middle school curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['ADM', 'Black Box', 'Transparency', 'Oversight'],
            competencies: ['Understanding governance and accountability', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: [
                'Explain what a black-box system is in AI.',
                'Outline the purpose of human-in-the-loop oversight.'
              ],
              skills: [
                'Map structural points where humans can review automated choices.',
                'Identify automation bias in a role-play scenario.'
              ],
              judgment: [
                'Evaluate whether an unexplained algorithm should decide school grades.',
                'Understand the need for public appeal processes when software makes mistakes.'
              ],
              application: [
                'Audit a mock scoring sheet used to distribute student resources to find errors.'
              ],
              reflection: [
                'Reflect on how it feels to have a computer grade your work without explaining its marks.'
              ]
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 7 (Proxy Variables and Hidden Bias).',
            keyConcepts: ['Black Box', 'Human-in-the-Loop', 'Automation Bias', 'Explainable AI'],
            essentialQuestions: [
              'Why is it hard to explain how neural networks make decisions?',
              'Why do we need humans to audit computer choices?'
            ],
            vocabulary: [
              { word: 'Black Box', definition: 'An AI model whose inner math is too complex for humans to explain or track.' },
              { word: 'Human-in-the-Loop', definition: 'A system where a human reviews, approves, or overrides automated choices.' },
              { word: 'Automation Bias', definition: 'The tendency to trust computer suggestions blindly without checking them.' }
            ],
            instructionalExplanation: `THE BLACK BOX PROBLEM

In rules-based software, we can trace every command line. However, modern machine learning systems adjust millions of weights within networks. Because of this complexity, developers cannot explain the exact path a single recommendation took. This is the black-box problem.

THE NEED FOR EXPLAINABILITY

If a computer system denies you a library card or grades your essay, you have a right to know why. Without explanations, you cannot challenge mistakes. Explainable AI refers to tools designed to show the reasons behind computer scores.

HUMAN OVERLAY

To prevent errors, systems require human-in-the-loop oversight. This means a human has the authority to audit recommendations, review qualitative factors, and correct errors. We must fight automation bias, where humans accept computer outputs without critical reviews.`,
            discussionQuestions: [
              'If a teacher uses an algorithm to grade your essay, should they be able to override the score if you explain your thoughts?',
              'What problems occur when public systems use unexplained automated models?'
            ],
            interactiveActivities: [
              {
                title: 'The Grading Auditing Panel',
                instructions: 'Students act as an Auditing Panel. They review grades assigned by a black-box AI model to essays, locate systemic errors (such as penalizing creative styles), and override the grades. The teacher links to Teachable Machine at https://teachablemachine.withgoogle.com to train a model and view confidence scores.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Automated Essay Grading Dispute',
                description: 'A school board used software to grade essays. The software gave top grades to essays using complicated words even if they were factually incorrect.',
                discussionPrompt: 'Why did the algorithm struggle to evaluate true writing quality? Why do we need human review?'
              }
            ],
            realWorldExamples: [
              'A school district using software to assign bus routes, which stranded students because it did not account for street construction.',
              'Triage software suggesting hospital waiting lists based on average recovery histories.'
            ],
            debatePrompts: [
              'Should schools be legally banned from using automated systems to grade student writing?'
            ],
            reflectionQuestions: [
              'How would you explain the black-box problem to a parent who trusts all computer scores?'
            ],
            assessmentQuestions: [
              {
                question: 'What is automation bias?',
                answers: [
                  'A software bug that slows down computers.',
                  'The human tendency to trust computer suggestions without critical review.',
                  'A program that automatically saves your work.',
                  'The mathematical formula used to train neural networks.'
                ],
                correctAnswer: 'The human tendency to trust computer suggestions without critical review.',
                rubric: 'Tests comprehension of automation bias.'
              }
            ],
            instructorGuidance: 'Emphasize accountability. Explain that human-in-the-loop is only useful if humans are actively trained and authorized to override machine recommendations.',
            commonMisconceptions: [
              'Myth: Having a human in the loop solves all safety concerns. Fact: Without active training, humans suffer from automation bias and accept computer outputs blindly.'
            ],
            accessibilityConsiderations: 'Provide large visual formats of essay profiles.',
            extensionActivities: [
              'Draft a list of three rules for your school to follow before introducing automated grading software.'
            ],
            materialsRequired: [
              'Mock essay sheets',
              'Auditing worksheets'
            ],
            supportingResources: [
              'Teachable Machine online portal',
              'TruthInTech Prep Oversight Guide'
            ]
          }
        ]
      },
      {
        id: 'u-m3',
        curriculumId: 'c-2',
        title: 'Unit 3: Civic Engagement and Consensus',
        description: 'Learning stakeholder mapping and collaborative deliberation to address technology issues in communities. Culminates in a School Tech Consensus Town Hall (Action Plan Steps 1-7) where students draft a community consensus statement.',
        order: 3,
        lessons: [
          {
            id: 'l-m5',
            unitId: 'u-m3',
            title: 'Mapping Community Stakeholders',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches stakeholder analysis and power-interest matrices at a middle school level.',
            revisionHistory: [
              {
                id: 'rev-lm5-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official middle school curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Networks', 'Stakeholders', 'Advocacy', 'Community'],
            competencies: ['Participating in informed public discussion', 'Understanding governance and accountability'],
            learningObjectives: {
              knowledge: [
                'Identify key stakeholders in community technology decisions.',
                'Describe how to place stakeholders on a power-interest grid.'
              ],
              skills: [
                'Build a stakeholder map for a school technology issue.',
                'Locate leverage points to advocate for policy updates.'
              ],
              judgment: [
                'Evaluate power differences between student groups and school administrators.',
                'Understand how coalitions increase community influence.'
              ],
              application: [
                'Construct a stakeholder map for a school surveillance camera proposal.'
              ],
              reflection: [
                'Reflect on which groups are usually left out of school technology choices, and how to include them.'
              ]
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Unit 2 (Uncovering Bias) foundations.',
            keyConcepts: ['Stakeholder', 'Power-Interest Grid', 'Advocacy Networks'],
            essentialQuestions: [
              'Who is affected when a school purchases new software?',
              'How can we map power in technology decisions?'
            ],
            vocabulary: [
              { word: 'Stakeholder', definition: 'Any person, group, or organization affected by a policy choice or technology project.' },
              { word: 'Power-Interest Grid', definition: 'A matrix tool categorizing actors based on their influence and concern.' },
              { word: 'Leverage Point', definition: 'A specific point in an organization where a small action can produce a big policy change.' }
            ],
            instructionalExplanation: `MAPPING THE ACTORS

Technology policy affects many people. To change rules, advocates must map the network of stakeholders. In schools, these include students, teachers, parents, principals, board members, and software companies.

THE POWER-INTEREST GRID

We map stakeholders on a grid with two axes: power (influence) and interest (concern):

1. High Power, High Interest: These are key players like the principal or school board members who make final choices.
2. Low Power, High Interest: These are students and parents who are directly affected but lack formal votes.

THE GOAL OF ADVOCACY

Advocacy groups organize the low-power, high-interest groups to build coalitions, increasing their collective voice to pressure the decision-makers.`,
            discussionQuestions: [
              'Why is it a mistake to only lobby the software developer when trying to change school rules?',
              'How can student coalitions influence school board decisions?'
            ],
            interactiveActivities: [
              {
                title: 'School Tech Mapping Workshop',
                instructions: 'Students review a scenario: a school plans to use facial scanning at the cafeteria. Assign role cards (e.g., student, cook, principal, security officer, software developer). Students map them on a giant whiteboard grid. The teacher links to Scratch editor at https://scratch.mit.edu to design a simple dialog showing stakeholder perspectives.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Cafeteria Scan Protest',
                description: 'A school tried to implement face scans for lunch payments. Students mapped stakeholders, organized parent support, and presented their concerns to the school board, leading to an opt-in policy.',
                discussionPrompt: 'How did mapping stakeholders help students target their advocacy?'
              }
            ],
            realWorldExamples: [
              'Parents collaborating with digital privacy groups to audit classroom tracking apps.',
              'Student representatives presenting technology privacy guidelines to school boards.'
            ],
            debatePrompts: [
              'Should students have a mandatory vote on all school technology purchases?'
            ],
            reflectionQuestions: [
              'Who holds power over the technology guidelines in your school? How could you share your thoughts with them?'
            ],
            assessmentQuestions: [
              {
                question: 'On a Power-Interest Grid, where do students usually sit regarding school technology purchases?',
                answers: [
                  'High Power, Low Interest',
                  'Low Power, High Interest',
                  'High Power, High Interest',
                  'Low Power, Low Interest'
                ],
                correctAnswer: 'Low Power, High Interest',
                rubric: 'Checks understanding of stakeholder placements.'
              }
            ],
            instructorGuidance: 'Emphasize that administrative staff often make key technology choices through contracts without public votes.',
            commonMisconceptions: [
              'Myth: Only the principal has power in school decisions. Fact: Parents, teachers, and student coalitions can influence purchasing contracts by organizing.'
            ],
            accessibilityConsiderations: 'Provide large visual formats of grid templates.',
            extensionActivities: [
              'Select a school rule and write down a stakeholder map with three key leverage points.'
            ],
            materialsRequired: [
              'Whiteboard',
              'Post-it notes',
              'Role cards'
            ],
            supportingResources: [
              'Scratch editor portal link',
              'TruthInTech Prep Mapping Guide'
            ]
          },
          {
            id: 'l-m6',
            unitId: 'u-m3',
            title: 'Drafting Action Proposals',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches collaborative consensus building and drafting action letters for middle school students.',
            revisionHistory: [
              {
                id: 'rev-lm6-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official middle school curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Consensus', 'Proposal', 'Advocacy', 'Civics'],
            competencies: ['Communicating about technology responsibly', 'Participating in informed public discussion'],
            learningObjectives: {
              knowledge: [
                'Contrast collaborative consensus building with competitive debate.',
                'List components of a persuasive technology policy letter.'
              ],
              skills: [
                'Draft a clear, evidence-based policy request addressing a school software rule.',
                'Collaborate to find consensus conditions for using educational apps.'
              ],
              judgment: [
                'Evaluate the safety trade-offs of using digital software in classrooms.',
                'Understand how public consensus builds community trust in technology.'
              ],
              application: [
                'Write an action letter containing problem details, suggestions, and feasibility.'
              ],
              reflection: [
                'Reflect on how your confidence in participating in school decisions has grown.'
              ]
            },
            targetAgeGroup: '11-13 years',
            educationalLevel: 'Middle school',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 9 (Mapping Community Stakeholders).',
            keyConcepts: ['Consensus Building', 'Action Proposal', 'Digital Respect'],
            essentialQuestions: [
              'How can we reach agreement on classroom technology guidelines?',
              'What makes a policy proposal persuasive to school administrators?'
            ],
            vocabulary: [
              { word: 'Consensus', definition: 'A collaborative agreement that addresses the core concerns of all group members.' },
              { word: 'Action Proposal', definition: 'A professional request document outlining a problem, a solution, and feasibility details.' },
              { word: 'Feasibility', definition: 'The measure of how easily a proposed change can be implemented, considering cost and time.' }
            ],
            instructionalExplanation: `BUILDING CONSENSUS

When school groups debate new technology, views can polarize. Some focus on classroom speed; others focus on personal privacy. To move forward, we must practice consensus building.

THE PERSUASIVE STRUCTURE

When writing a proposal for school leaders, we use a three-step structure:

1. Problem: Define the issue with evidence. Avoid emotional warnings.
2. Solution: Outline a precise, feasible rule.
3. Action: Detail the immediate next step.

FEASIBILITY CHECKS

Your proposal must be realistic. Check if the school board has the budget and staff time to monitor the new guidelines before you submit your request.`,
            discussionQuestions: [
              'What is the difference between winning a competitive debate and building a collaborative consensus?',
              'How can we structure our technology requests so school leaders can easily implement them?'
            ],
            interactiveActivities: [
              {
                title: 'The Consensus Pitch Challenge',
                instructions: 'Students write a draft letter to the principal requesting changes to school data guidelines. They collaborate in groups, pitch their conditions to peers, and refine their proposals. The teacher links to Common Sense Education portal at https://www.commonsense.org/education/digital-citizenship for digital templates.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Student Device Consent Campaign',
                description: 'Middle school students successfully petitioned their district to allow options for physical notebooks during exams, accommodating students who experience screen fatigue.',
                discussionPrompt: 'How did students demonstrate feasibility to the school board during their campaign?'
              }
            ],
            realWorldExamples: [
              'School councils drafting guidelines for AI writing tools in middle school english classes.',
              'Students submitting feedback letters about tablet screen time policies.'
            ],
            debatePrompts: [
              'Should students write and manage the rules for school tablet apps, or should that be restricted to teachers?'
            ],
            reflectionQuestions: [
              'What was the most important thing you learned about technology policy during this curriculum?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is the best way to start an action proposal?',
                answers: [
                  'With a long story about how computers are bad.',
                  'With a clear, evidence-based statement of a localized problem.',
                  'With a list of all tech companies in the country.',
                  'With a request for more computer game time.'
                ],
                correctAnswer: 'With a clear, evidence-based statement of a localized problem.',
                rubric: 'Checks comprehension of proposal structures.'
              }
            ],
            instructorGuidance: 'Encourage a professional, respect-focused tone. Help students focus on actionable local changes.',
            commonMisconceptions: [
              'Myth: Young people cannot influence policy. Fact: School boards frequently adopt student-faculty proposals that are precise and budget-conscious.'
            ],
            accessibilityConsiderations: 'Allow students to dictate their proposals or submit visual poster outlines.',
            extensionActivities: [
              'Submit your finalized consensus proposal to the school principal for review.'
            ],
            materialsRequired: [
              'Proposal worksheets',
              'Drafting paper',
              'Pens'
            ],
            supportingResources: [
              'Common Sense Education digital citizenship guides',
              'TruthInTech Prep Proposal Template'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'c-1',
    programId: 'p-1',
    name: 'TruthInTech: Artificial Intelligence, Society, and Democratic Governance',
    description: 'A comprehensive curriculum preparing students to understand the underlying mechanics of artificial intelligence, evaluate algorithmic systems, analyze societal impacts, and participate actively in democratic technology governance.',
    targetAudience: 'High school',
    version: '1.0.0-official',
    status: 'approved',
    tags: ['AI Literacy', 'AI Governance', 'Ethics', 'Civic Action', 'TRANSPARENT Framework'],
    internalNotes: 'Official flagship curriculum for TruthInTech international chapters. Built for global adaptability with local policy alignment. Quietly structured on the TRANSPARENT Framework and TruthInTech AI Action Plan.',
    units: [
      {
        id: 'u-1',
        curriculumId: 'c-1',
        title: 'Unit 1: Foundational AI Literacy',
        description: 'Demystifying artificial intelligence, tracing the historical transition from rule-based symbolic logic to modern statistical machine learning, and understanding the core mechanics of data-driven systems. Culminates in a Fact-Check Investigation & Technical Briefing (Action Plan Steps 1-7) where students research, verify, and write a technical report debunking commercial AI claims.',
        order: 1,
        lessons: [
          {
            id: 'l-1',
            unitId: 'u-1',
            title: 'Demystifying Artificial Intelligence',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Introduces the core distinction between Narrow AI and General AI, and rules-based vs statistical AI. Crucial for establishing a vocabulary of realism.',
            revisionHistory: [
              {
                id: 'rev-l1-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Foundations', 'History', 'Narrow vs AGI', 'Turing Test'],
            competencies: ['Understanding AI systems', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: [
                'Understand the difference between Artificial Narrow Intelligence (ANI) and Artificial General Intelligence (AGI).',
                'Explain the historical shift from rule-based symbolic AI (GOFAI) to modern statistical machine learning.'
              ],
              skills: [
                'Deconstruct marketing claims about sentient AI by identifying underlying technical components.',
                'Categorize active technologies as rules-based, narrow machine learning, or fiction.'
              ],
              judgment: [
                'Evaluate whether passing the Turing Test represents true semantic comprehension or syntactic pattern matching.',
                'Assess how naming statistical engines intelligence impacts human agency and public perception.'
              ],
              application: [
                'Examine a standard smartphone autocomplete interface and write a short explanation of how narrow statistical correlations predict the next word.'
              ],
              reflection: [
                'Reflect on how your own interactions with algorithms change when you view them as mathematical engines rather than conscious entities.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Beginner',
            format: 'Lecture',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Basic digital literacy. No computer science or programming background required.',
            keyConcepts: ['Artificial Narrow Intelligence', 'Artificial General Intelligence', 'Symbolic AI vs. Machine Learning', 'The Turing Test'],
            essentialQuestions: [
              'What does it mean for a machine to be intelligent?',
              'Why is it critical to distinguish between marketing claims and actual technical capabilities in artificial intelligence?'
            ],
            vocabulary: [
              { word: 'Artificial Intelligence', definition: 'The simulation of human intelligence processes by computer systems.' },
              { word: 'Narrow AI', definition: 'AI systems built and trained to perform a single, specific task (e.g., language translation, playing chess).' },
              { word: 'AGI', definition: 'A hypothetical AI system capable of performing any intellectual task a human can, possessing self-awareness and general adaptability (does not exist today).' },
              { word: 'Symbolic AI', definition: 'An early rules-based approach to AI using logical statements and human-defined IF-THEN instructions.' }
            ],
            instructionalExplanation: `INTRODUCTION TO AI CORE CONCEPTS

Artificial Intelligence (AI) is often spoken of as a single, uniform technology, but it is actually a diverse suite of computational methods. To evaluate AI's impact on society, we must understand how it actually works, stripping away marketing hype and media dramatization.

THE TWO CORE CATEGORIES OF AI

1. Artificial Narrow Intelligence (ANI): Every AI system in operation today is Narrow. These are mathematical models trained to do one specific task. A facial recognition system cannot write a recipe; a chess computer cannot drive a vehicle.
2. Artificial General Intelligence (AGI): This refers to a theoretical machine with human-like general intelligence, self-awareness, and the capacity to adapt across fields. AGI does not exist today, despite tech industry marketing.

SYMBOLIC AI VS MACHINE LEARNING

In the early decades of AI (the 20th century), the dominant model was Symbolic AI (or Good Old-Fashioned AI). Human engineers wrote explicit IF-THEN rules for the machine. In contrast, modern AI relies on Machine Learning, where we feed a mathematical algorithm huge volumes of data, and the machine identifies statistical correlations on its own to predict outputs.`,
            discussionQuestions: [
              'If a chatbot convinces you that it is human during a conversation, does that mean it has feelings or understands what it is saying?',
              'Why do tech firms and news outlets frequently describe Narrow AI using words associated with human consciousness (e.g., thinking, deciding, feeling)?'
            ],
            interactiveActivities: [
              {
                title: 'The AI Myth-Busters Sorting Game',
                instructions: 'Divide students into small groups. Distribute technology cards representing different tools (e.g., self-driving lane assistance, Siri, sentient robots from sci-fi, email spam filters, deep blue). Students must classify each card as Narrow AI, Symbolic AI, or AGI/Sci-Fi Fiction and present their reasoning to the class. The teacher runs an in-website slideshow detailing card categories. Link: https://quickdraw.withgoogle.com to demonstrate computer sketch recognition.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Deep Blue vs. Garry Kasparov (1997)',
                description: 'In 1997, IBM\'s supercomputer Deep Blue defeated world chess champion Garry Kasparov. Deep Blue did not think or understand chess. It was a symbolic and brute-force computational machine running human-written evaluation heuristics, processing up to 200 million chess board states per second.',
                discussionPrompt: 'Does Deep Blue\'s victory demonstrate machine intelligence, or is it a triumph of human engineering and brute-force computation?'
              }
            ],
            realWorldExamples: [
              'Smartphone keyboard predictive text calculating the mathematical probability of your next word based on previous letters.',
              'Streaming services recommending videos based on the statistical overlap between your history and other users\' logs.'
            ],
            debatePrompts: [
              'Should technology companies be legally restricted from advertising statistical machine learning products as intelligent or conscious?'
            ],
            reflectionQuestions: [
              'Identify the AI system you interact with most frequently in your daily life. How would your day-to-day routine change if that algorithm suddenly stopped working?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is the best definition of Artificial Narrow Intelligence (ANI)?',
                answers: [
                  'An AI system built and trained to perform a single, specific task.',
                  'A machine that possesses self-awareness, emotions, and general common sense.',
                  'A computer program that runs strictly on hardcoded IF-THEN instructions.',
                  'A robotic device designed to physically interact with human environments.'
                ],
                correctAnswer: 'An AI system built and trained to perform a single, specific task.',
                rubric: 'Multiple choice question verifying target understanding of Narrow AI vs AGI.'
              }
            ],
            instructorGuidance: 'Emphasize that contemporary AI systems have zero semantic understanding. They are probability engines that process syntactic structures. Use terms like statistical pattern matching instead of thinking to anchor student understanding in concrete reality.',
            commonMisconceptions: [
              'Myth: AI systems understand the meanings of the words they write. Fact: AI matches statistical correlations between word vectors; it has no concept of semantic meaning.'
            ],
            accessibilityConsiderations: 'Provide alt-text descriptions for technology cards. Allow oral representation for students with physical writing challenges during the sorting activity.',
            extensionActivities: [
              'Research the history of the "AI Winter"—periods when funding collapsed due to overhyped claims—and write a paragraph comparing past hype cycles to today\'s market.'
            ],
            materialsRequired: [
              'Technology cards for sorting game',
              'Whiteboard markers',
              'Projector (optional)'
            ],
            supportingResources: [
              'TruthInTech Foundations Slide Deck (Deck-1)',
              'Alan Turing\'s 1950 paper "Computing Machinery and Intelligence"'
            ]
          },
          {
            id: 'l-2',
            unitId: 'u-1',
            title: 'How Algorithmic Systems Learn',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explains machine learning paradigms: supervised, unsupervised, and reinforcement learning, and neural network node logic. High substance, no math prereqs.',
            revisionHistory: [
              {
                id: 'rev-l2-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Machine Learning', 'Data', 'Supervised Learning', 'Neural Networks'],
            competencies: ['Understanding AI systems', 'Understanding privacy and data'],
            learningObjectives: {
              knowledge: [
                'Explain the role of training data in machine learning systems.',
                'Distinguish between supervised, unsupervised, and reinforcement learning paradigms.',
                'Understand the conceptual structure of artificial neural networks (inputs, weights, thresholds, outputs).'
              ],
              skills: [
                'Map a conceptual layout of an artificial neural network and label its layers.',
                'Identify where poor dataset representation leads to systematic model errors.'
              ],
              judgment: [
                'Evaluate the ethics of harvesting public internet content without consent to train commercial models.',
                'Assess whether the quality of training data is more critical than the mathematical structure of the algorithm.'
              ],
              application: [
                'Analyze a simple training set for a classification algorithm and identify missing categories that could cause bias.'
              ],
              reflection: [
                'Consider how your personal online contributions (photos, posts, searches) serve as the underlying materials that train commercial AI models.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 1 (Demystifying AI) or equivalent foundation.',
            keyConcepts: ['Training Data', 'Supervised Learning', 'Unsupervised Learning', 'Neural Networks', 'Backpropagation'],
            essentialQuestions: [
              'How does an algorithm learn from examples rather than human instructions?',
              'What happens to a machine learning model when the data it is trained on is biased, incomplete, or inaccurate?'
            ],
            vocabulary: [
              { word: 'Training Data', definition: 'The dataset used to train a machine learning model, helping it identify patterns and formulate rules.' },
              { word: 'Supervised Learning', definition: 'A machine learning paradigm where the algorithm is trained on labeled input-output pairs.' },
              { word: 'Unsupervised Learning', definition: 'A paradigm where the algorithm finds patterns and groupings in unlabeled data on its own.' },
              { word: 'Neural Network', definition: 'A mathematical model inspired by the brain\'s network of neurons, using interconnected nodes to process information.' }
            ],
            instructionalExplanation: `THE MECHANICS OF DATA-DRIVEN LEARNING

In traditional programming, humans provide inputs and rules, and the computer computes the output. In Machine Learning (ML), we feed the computer input data and desired outputs (labels). The computer identifies statistical patterns and outputs the rules (a mathematical model) that map inputs to outputs.

THE THREE CORE ML PARADIGMS

1. Supervised Learning: The algorithm learns from labeled examples. If training a model to detect spam, we feed it 10,000 emails labeled spam and 10,000 labeled not spam. The model adjusts weights based on word correlations to predict label probabilities.
2. Unsupervised Learning: The algorithm processes unlabeled data to discover hidden clusters or patterns. For example, grouping retail shoppers by purchasing history without predefined demographic categories.
3. Reinforcement Learning: An agent interacts with an environment, learning to make decisions through a system of mathematical rewards for success and penalties for failures (e.g., self-correcting chess bots).

NEURAL NETWORKS AND OPTIMIZATION

Deep learning utilizes layered artificial neural networks. When an input (like an image) is fed in, it is converted into numerical values. These values pass through interconnected nodes (neurons) in layers. Each connection has a mathematical weight. The final layer outputs a prediction (e.g., Cat: 92%). If the prediction is wrong, the algorithm adjusts the weights backward through the network—a process called backpropagation—until accuracy improves.`,
            discussionQuestions: [
              'If a medical diagnostic AI is trained only on clinical data from hospital patients in wealthy cities, how might it perform when used in rural clinics?',
              'Do machine learning systems create new knowledge, or are they mathematically bounded by the parameters of their training sets?'
            ],
            interactiveActivities: [
              {
                title: 'The Paper Neuron Simulation',
                instructions: 'Assign students to act as nodes in a 3-layer neural network. Hand input numbers (slips of paper) to the input layer. Students perform basic arithmetic (e.g., multiplying input by their node\'s weight card) and pass the result. Compare the final output to a target number and have the class backpropagate by adjusting their weight cards up or down to correct the network\'s error. Link: https://teachablemachine.withgoogle.com to demonstrate neural network camera categorization.',
                duration: '30 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Google Quick, Draw!',
                description: 'Google developed an online game where players draw an object and an AI attempts to recognize it in under 20 seconds. The model is trained on over 50 million drawings contributed by global users, learning the common shapes that correlate with concepts like bicycle or cloud.',
                discussionPrompt: 'How might cultural differences in how people draw objects affect what shapes the AI learns to recognize?'
              }
            ],
            realWorldExamples: [
              'An agricultural AI model trained on thousands of crop images to recognize leaf blight vs healthy leaves.',
              'Credit card fraud engines analyzing transaction history to flag purchases that deviate from a user\'s normal pattern.'
            ],
            debatePrompts: [
              'Should AI developers be legally required to compensate creators when they scrape public art or writings to train commercial models?'
            ],
            reflectionQuestions: [
              'Think about a physical skill you learned recently. Did you learn it through supervised guidance, unsupervised trial and error, or reinforcement feedback? How does that compare to machine learning?'
            ],
            assessmentQuestions: [
              {
                question: 'What is the primary difference between Supervised and Unsupervised learning?',
                answers: [
                  'Supervised learning uses labeled training datasets; unsupervised learning finds patterns in unlabeled data.',
                  'Supervised learning requires constant human intervention during execution; unsupervised does not.',
                  'Supervised learning is rule-based symbolic AI; unsupervised is statistical machine learning.',
                  'Supervised learning is only used for images; unsupervised is only used for text.'
                ],
                correctAnswer: 'Supervised learning uses labeled training datasets; unsupervised learning finds patterns in unlabeled data.',
                rubric: 'Multiple choice testing comprehension of ML paradigms.'
              }
            ],
            instructorGuidance: 'Keep mathematics conceptual. Focus on the core concept: data acts as the textbook for the machine, and a model is fundamentally restricted by what is present in its data source.',
            commonMisconceptions: [
              'Myth: Artificial neural networks work exactly like the biological human brain. Fact: Neural networks are simplified mathematical approximations; they lack organic feedback loops, biological complexity, and actual conscious comprehension.'
            ],
            accessibilityConsiderations: 'Keep node calculations to single-digit additions for the Paper Neuron simulation. Provide printed worksheets in large font.',
            extensionActivities: [
              'Students use Google\'s Teachable Machine (a free browser utility) to train a custom image classifier using their webcam, observing how changing data examples alters classification results.'
            ],
            materialsRequired: [
              'Laminated weight and math cards for Paper Neuron activity',
              'Webcam-enabled device (optional, for Teachable Machine demonstration)'
            ],
            supportingResources: [
              'Paper Neuron Instruction Sheet (PDF)',
              'Google Teachable Machine online portal link'
            ]
          }
        ]
      },
      {
        id: 'u-2',
        curriculumId: 'c-1',
        title: 'Unit 2: Understanding Algorithmic Systems',
        description: 'Examining how human values and historical inequalities are codified into algorithms, and understanding the structural challenges of transparency and accountability in automated decision systems. Culminates in a School AI Audit & Algorithmic Impact Assessment (Action Plan Steps 1-7) where students evaluate local software systems for proxy indicators and bias risks.',
        order: 2,
        lessons: [
          {
            id: 'l-3',
            unitId: 'u-2',
            title: 'Algorithmic Bias, Harms, and Fairness',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Addresses historical, representation, and measurement biases. Distinguishes allocative and representational harms.',
            revisionHistory: [
              {
                id: 'rev-l3-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Ethics', 'Algorithmic Bias', 'Social Justice', 'Fairness'],
            competencies: ['Recognizing bias and limitations', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: [
                'Define algorithmic bias and outline its three primary sources: historical, representation, and measurement bias.',
                'Distinguish between allocative harms (unequal resource distribution) and representational harms (stereotypes and erasure).'
              ],
              skills: [
                'Audit a decision-making rubric to locate hidden proxies (e.g., zip codes, vocabulary styles) that replicate demographic bias.',
                'Compare different mathematical and societal definitions of fairness.'
              ],
              judgment: [
                'Critique the argument that mathematical algorithms are objective or value-neutral.',
                'Evaluate the trade-offs of deploying a statistically accurate model that disproportionately harms a marginalized community.'
              ],
              application: [
                'Examine resume screening criteria, locate biased proxy elements, and rewrite them to focus on objective capabilities.'
              ],
              reflection: [
                'Reflect on how systemic historical inequalities are scaled and reinforced when algorithms automate historical datasets.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Discussion',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Lesson 2 (How Algorithmic Systems Learn) is recommended to understand training data.',
            keyConcepts: ['Algorithmic Bias', 'Historical Bias', 'Representation Bias', 'Measurement Bias', 'Allocative vs. Representational Harm', 'Proxy Variables'],
            essentialQuestions: [
              'Can an algorithm ever be completely objective and value-free?',
              'Who should be held accountable when an automated system makes a discriminatory decision?'
            ],
            vocabulary: [
              { word: 'Algorithmic Bias', definition: 'Systematic and repeatable errors in a computer system that create unfair outcomes, privileging one group over another.' },
              { word: 'Allocative Harm', definition: 'Harm that occurs when an AI system distributes opportunities, resources, or benefits unequally (e.g., financial loans, employment, housing).' },
              { word: 'Representational Harm', definition: 'Harm that occurs when an AI system reinforces cultural stereotypes, demeans, or diminishes specific groups (e.g., biased image searches).' },
              { word: 'Proxy Variable', definition: 'An indirect measurement used to represent a hidden variable (e.g., using zip codes as a proxy for race or income).' }
            ],
            instructionalExplanation: `CODE AS CULTURE: UNDERSTANDING ALGORITHMIC BIAS

A common myth is that computers are objective because they operate on mathematical formulas. However, because machine learning models are trained on historical data created by humans, they inevitably inherit, encode, and scale human prejudices and structural inequalities.

THE THREE CORE SOURCES OF BIAS

1. Historical Bias: The training data reflects pre-existing systemic inequalities in society. If a bank trains a credit scoring engine on past loans, and banks historically denied loans to women, the AI will learn to view gender as an indicator of financial risk.
2. Representation Bias: The dataset lacks sufficient examples of specific subgroups. Facial analysis models trained on 80 percent light-skinned male faces exhibit massive error rates when encountering dark-skinned female faces.
3. Measurement Bias: When the features selected for measurement do not accurately represent the target concept. For example, using arrest rates as a proxy for crime rates in predictive policing models; arrest rates reflect policing patterns rather than actual criminal activity.

ALLOCATIVE VS REPRESENTATIONAL HARMS

- Allocative Harms affect material resources. If an AI denies you a mortgage, a job interview, or medical triage, it is an allocative harm.
- Representational Harms affect social standing and dignity. If an image generator defaults to only white males when prompted for CEO, or mislabels images of Black people as animals, it is a representational harm.`,
            discussionQuestions: [
              'If removing explicit demographic identifiers (like race or gender) from a dataset does not stop an AI from making biased choices, how is it finding that information?',
              'How can a product development team prevent algorithmic bias during the design phase?'
            ],
            interactiveActivities: [
              {
                title: 'The Resume Filter Challenge',
                instructions: 'Provide students with 10 mock resumes for a technology role. Instruct them to apply scoring guidelines (e.g., penalizing career gaps, rewarding specific elite universities, penalizing words like women\'s athletics). Students filter the candidates, analyze the demographic outcome, and identify how hidden proxies successfully replicated systemic bias. The teacher runs a slideshow guide. Link: https://scratch.mit.edu to design sorting code structures.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'Amazon\'s Automated Recruitment Tool (2018)',
                description: 'Amazon engineers built an experimental AI hiring tool that rated job candidates. Because the model was trained on resumes submitted to the company over a 10-year period (mostly from male candidates), the AI taught itself to penalize resumes containing the word "women\'s" (e.g., "women\'s chess club president") and downgraded graduates of two all-women\'s colleges. Amazon eventually disbanded the project.',
                discussionPrompt: 'Why was the algorithm unable to remain neutral even after engineers removed explicit gender labels from the training data?'
              }
            ],
            realWorldExamples: [
              'A medical algorithm in the US designed to identify high-risk patients assigned lower risk scores to Black patients because it used healthcare spending history as a proxy for health needs, ignoring the systemic economic barriers that reduce Black patients\' healthcare spending.',
              'Commercial facial recognition algorithms exhibiting up to 34% error rates for darker-skinned women compared to less than 1% for lighter-skinned men.'
            ],
            debatePrompts: [
              'Should public agencies (e.g., police, courts, housing authorities) be legally prohibited from using automated decision systems in high-stakes environments?'
            ],
            reflectionQuestions: [
              'Have you ever felt categorized or misjudged by an online recommendation algorithm? How does that experience scale when algorithms control access to housing or jobs?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is an example of an allocative harm?',
                answers: [
                  'A search engine showing only male faces when searching "surgeon".',
                  'An automated loan approval tool denying credit to applicants from specific zip codes.',
                  'A photo app tagging a person of color as an object.',
                  'A social media translation tool translating a greeting incorrectly.'
                ],
                correctAnswer: 'An automated loan approval tool denying credit to applicants from specific zip codes.',
                rubric: 'Checks understanding of material allocation vs cultural representation harms.'
              }
            ],
            instructorGuidance: 'Ensure discussions remain structural. Emphasize that bias is not typically an act of conscious malice by programmers, but a structural feature of training statistical engines on historical datasets.',
            commonMisconceptions: [
              'Myth: Removing demographics (like race or gender) makes a model unbiased. Fact: Algorithms easily reconstruct protected categories using proxy fields like zip codes, high schools, vocabulary, or interest groups.'
            ],
            accessibilityConsiderations: 'Ensure mock resume sheets have high-contrast text and are available in digital screen-reader formats.',
            extensionActivities: [
              'Research the "Gender Shades" research project by Joy Buolamwini and Timnit Gebru, and write a summary of how they audited commercial facial analysis software.'
            ],
            materialsRequired: [
              'Print-outs of 10 mock resumes',
              'Resume screening scoring sheets',
              'Whiteboard markers'
            ],
            supportingResources: [
              'Joy Buolamwini\'s "Gender Shades" project documentation',
              'TruthInTech Algorithmic Bias Audit Guidelines'
            ]
          },
          {
            id: 'l-4',
            unitId: 'u-2',
            title: 'Automated Decision-Making and the Black-Box',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explains Automated Decision-Making (ADM), the black-box problem, and the limits of human-in-the-loop oversight.',
            revisionHistory: [
              {
                id: 'rev-l4-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['ADM', 'Black-Box Systems', 'Transparency', 'Human-in-the-loop'],
            competencies: ['Understanding governance and accountability', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: [
                'Explain how Automated Decision-Making (ADM) systems are deployed in municipal and public services.',
                'Describe the black-box problem—why deep neural networks make it difficult or impossible to explain specific decisions.'
              ],
              skills: [
                'Analyze risk-scoring rubrics to map how qualitative human traits are converted into quantitative scores.',
                'Identify structural points of intervention for human-in-the-loop oversight.'
              ],
              judgment: [
                'Formulate criteria to decide when automated decisions are ethical and when decisions must remain human.',
                'Evaluate the democratic impact of public agencies delegating administrative decisions to proprietary, secret software.'
              ],
              application: [
                'Audit a simulated risk-assessment scorecard used in pre-trial bail decisions to identify features that double-count socioeconomic disadvantage.'
              ],
              reflection: [
                'Consider how your right to appeal a decision is impacted when the decision-maker is a mathematical formula that no human can explain.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 3 (Bias and Fairness).',
            keyConcepts: ['Automated Decision-Making', 'Black-Box Systems', 'Algorithmic Transparency', 'Human-in-the-Loop', 'Automation Bias'],
            essentialQuestions: [
              'When is it appropriate to delegate human decisions to an automated system?',
              'If we cannot explain how a machine arrived at a decision, should we trust its outcome?'
            ],
            vocabulary: [
              { word: 'Automated Decision-Making', definition: 'Systems where algorithms process data to make a decision or assist humans in making a decision with minimal human intervention.' },
              { word: 'Black-Box System', definition: 'An AI model whose internal workings are invisible or too complex for humans to understand how inputs are translated into outputs.' },
              { word: 'Human-in-the-Loop', definition: 'A model of interaction where a human reviews, approves, or overrides recommendations made by an automated system.' },
              { word: 'Automation Bias', definition: 'The human tendency to trust machine suggestions blindly without critical evaluation.' }
            ],
            instructionalExplanation: `THE LIMITS OF EXPLAINABILITY: BLACK-BOX SYSTEMS

Public and private institutions increasingly rely on Automated Decision-Making (ADM) systems. These systems decide who is audited for taxes, who receives public housing, who gets bail, and who receives medical care.

THE BLACK-BOX PROBLEM

In symbolic AI, programmers write clear lines of code. We can audit the exact path a decision took. However, modern machine learning systems adjust millions of weights within deep neural networks. Because of this complexity, developers cannot explain the precise reasoning behind a single recommendation. This is the black-box problem.

WHY TRANSPARENCY MATTERS

1. The Right to an Explanation: If you are denied a service, you have a democratic right to know why so you can appeal.
2. Auditing for Errors: Without transparency, systematic errors remain hidden.
3. Preventing Regulatory Capture: Proprietary black-box algorithms prevent public oversight, shifting power from democratic institutions to private software vendors.

HUMAN-IN-THE-LOOP VS AUTOMATION BIAS

To mitigate risk, policies often mandate a Human-in-the-Loop. However, studies show that humans suffer from automation bias, treating the machine\'s output as an objective truth and rarely overriding its suggestions.`,
            discussionQuestions: [
              'Would you rather have a grading AI assess your final exam with 95% accuracy but no written comments, or a human teacher with 85% accuracy who can explain their feedback?',
              'If a government agency uses an algorithm to distribute welfare benefits, should they be legally required to make the algorithm\'s source code public?'
            ],
            interactiveActivities: [
              {
                title: 'The Pre-Trial Risk Calculator',
                instructions: 'Provide students with scoring cards used by real-world pre-trial risk algorithms (e.g., COMPAS). Students calculate risk scores for hypothetical defendants. They compare outcomes, identifying how indicators like family history of arrest penalize individuals for systemic neighborhood issues, and debate if this represents true risk. Link to Teachable Machine: https://teachablemachine.withgoogle.com to demonstrate score logic.',
                duration: '25 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Dutch Childcare Benefits Scandal (Toeslagenaffaire)',
                description: 'The Dutch tax authority used a self-learning algorithm to detect childcare benefit fraud. The model targeted families based on indicators like foreign citizenship or low income, leading to false accusations of fraud for over 26,000 parents. Families were forced into financial ruin. The cabinet resigned in 2021 following a parliamentary investigation.',
                discussionPrompt: 'How did a lack of algorithmic transparency and human-in-the-loop override contribute to the scale of this tragedy?'
              }
            ],
            realWorldExamples: [
              'Proprietary algorithms scoring teacher performance based on students\' standardized test improvements, which fired teachers without revealing how the scores were calculated.',
              'Insurance companies using automated systems to deny coverage to elderly patients based on predictive algorithms that estimate recovery times.'
            ],
            debatePrompts: [
              'Should the use of proprietary (secret) algorithms by police departments and court systems be declared unconstitutional?'
            ],
            reflectionQuestions: [
              'If a computer program falsely accused you of fraud, what steps would you take to prove your innocence, and what barriers would you face?'
            ],
            assessmentQuestions: [
              {
                question: 'What is a "black-box" system in AI governance?',
                answers: [
                  'A secure hardware device used to record flight data.',
                  'An AI system whose internal calculations are too complex or proprietary for humans to interpret or explain.',
                  'An algorithm designed to harvest unauthorized network data.',
                  'A framework that limits the carbon footprint of data centers.'
                ],
                correctAnswer: 'An AI system whose internal calculations are too complex or proprietary for humans to interpret or explain.',
                rubric: 'Verifies comprehension of the black-box concept.'
              }
            ],
            instructorGuidance: 'Connect the lesson to democratic principles. In a democracy, state decisions require justification. Show how black-box automation conflicts with the democratic norm of accountability.',
            commonMisconceptions: [
              'Myth: Having a human in the loop solves the safety issue. Fact: Due to automation bias, humans rarely override algorithmic decisions unless legally protected and actively trained to do so.'
            ],
            accessibilityConsiderations: 'Provide large-print and braille-compatible risk scorecards for the Pre-Trial activity.',
            extensionActivities: [
              'Students write a draft "Bill of Rights for Algorithmic Decisions" outlining what protections citizens deserve when interacting with ADM systems.'
            ],
            materialsRequired: [
              'COMPAS-style scoring sheets',
              'Scenario cards for hypothetical defendants',
              'Pens'
            ],
            supportingResources: [
              'ProPublica investigative report "Machine Bias" (2016)',
              'Dutch Childcare Scandal official report summaries'
            ]
          }
        ]
      },
      {
        id: 'u-3',
        curriculumId: 'c-1',
        title: 'Unit 3: Truth, Trust, and Privacy in the Digital Age',
        description: 'Investigating the influence of generative artificial intelligence on the public information ecosystem and examining the digital tracking networks that fuel predictive surveillance. Culminates in a Media Literacy Workshop & Public Campaign (Action Plan Steps 1-7) where students create public education resources to help community members secure their digital footprints and verify online media.',
        order: 3,
        lessons: [
          {
            id: 'l-5',
            unitId: 'u-3',
            title: 'Generative Media and the Information Ecosystem',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Covers generative models, LLM probabilistic next-word prediction, hallucinations, deepfakes, cheapfakes, and the liar\'s dividend.',
            revisionHistory: [
              {
                id: 'rev-l5-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Generative AI', 'Misinformation', 'Deepfakes', 'Media Literacy'],
            competencies: ['Evaluating evidence', 'Communicating about technology responsibly', 'Participating in informed public discussion'],
            learningObjectives: {
              knowledge: [
                'Explain how generative AI tools (LLMs, GANs) produce text, images, and audio by calculating next-step probabilities.',
                'Define "hallucination" and explain why statistical probability models generate factual errors.',
                'Describe the "liar\'s dividend" and its impact on public trust.'
              ],
              skills: [
                'Analyze media to spot common visual and audio artifacts left by generative tools.',
                'Apply lateral reading techniques to verify claims across independent sources.'
              ],
              judgment: [
                'Evaluate the division of responsibility between platform hosts, developers, and users for the spread of synthetic misinformation.',
                'Assess how infinite, automated text generation impacts the shared information ecosystem required for democratic elections.'
              ],
              application: [
                'Audit an AI-generated summary of a news event by cross-referencing it with primary source documents to locate errors.'
              ],
              reflection: [
                'Reflect on how your personal trust in audio-visual evidence (recordings, photographs) has changed since the rise of generative media.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Beginner',
            format: 'Lecture',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 2 (How Algorithmic Systems Learn).',
            keyConcepts: ['Generative AI', 'Large Language Models', 'Hallucination', 'Deepfakes', 'Liar\'s Dividend', 'Lateral Reading'],
            essentialQuestions: [
              'If we can no longer trust our eyes and ears to verify audio and video, how do we establish democratic truth?',
              'What responsibility do AI platforms have in preventing the spread of synthetic misinformation?'
            ],
            vocabulary: [
              { word: 'Generative AI', definition: 'Algorithms that generate new content (text, images, audio, video) based on statistical patterns learned from training libraries.' },
              { word: 'Hallucination', definition: 'A phenomenon where an LLM confidently outputs factually incorrect or fabricated claims due to statistical probabilities.' },
              { word: 'Deepfake', definition: 'Synthetic media in which a person\'s face or voice is digitally replaced with another using deep neural networks.' },
              { word: 'Liar\'s Dividend', definition: 'The political advantage gained when bad actors can dismiss genuine evidence as being a deepfake.' }
            ],
            instructionalExplanation: `PROBABILITY VS TRUTH: GENERATIVE AI

Generative AI represents a shift in technology. Instead of classifying existing data, these systems synthesize new content. They do not operate on databases of verified facts; they operate on statistical probabilities.

HOW LLMS WORK: AUTO-COMPLETE AT SCALE

A Large Language Model (LLM) is trained on billions of sentences from the internet. It learns the mathematical relationships between words. When prompted, the model does not understand your question; it calculates the statistical probability of the words that should follow. Because it predicts sequences based on pattern matching rather than checking facts, it frequently hallucinates—generating false information with absolute confidence.

DEEPFAKES AND THE LIAR'S DIVIDEND

Using GANs (Generative Adversarial Networks), systems pit two models against each other: one generates fake images, while the other audits them for authenticity. This loop continues until hyper-realistic synthetic media is produced. This has introduced the liar\'s dividend: as the public becomes aware of deepfakes, political figures can dismiss real, incriminating video or audio recordings by claiming they are AI-generated.`,
            discussionQuestions: [
              'If a classmate uses an AI tool to summarize a history chapter and the summary omits key historical events, who is responsible for the error: the student, the school, or the tech developer?',
              'How does the ability to generate infinite, automated text change the nature of public debates, online campaigns, and consumer reviews?'
            ],
            interactiveActivities: [
              {
                title: 'The Deepfake Detection Lab',
                instructions: 'Show students a series of real photos/audio and AI-generated ones. Guide them to inspect visual anomalies (e.g., asymmetrical earrings, distorted background elements, blurred ears, inconsistent lighting) and audio anomalies. Emphasize that because software is improving, we must rely on lateral verification rather than visual inspection alone. The teacher runs an interactive slideshow highlighting detection rules. Link: https://quickdraw.withgoogle.com to show pattern limits.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The New Hampshire Robocall Incident (2024)',
                description: 'During the 2024 New Hampshire presidential primary, thousands of voters received an automated call using a cloned AI voice of President Joe Biden telling them not to participate in the primary election. The call was traced to a political consultant, resulting in a Federal Communications Commission (FCC) ruling banning AI-generated voices in robocalls.',
                discussionPrompt: 'How did this robocall impact voter participation, and what rules are needed to protect elections from cloned media?'
              }
            ],
            realWorldExamples: [
              'Lawyers presenting AI-generated legal briefs containing completely invented court cases, leading to official court sanctions.',
              'An AI-generated image of an explosion at the US Pentagon spreading on social media, causing a brief drop in the stock market.'
            ],
            debatePrompts: [
              'Should all generative AI content be legally required to embed invisible, unalterable digital watermarks identifying it as synthetic?'
            ],
            reflectionQuestions: [
              'When you see a sensational video or image on social media, what is your immediate reaction? How does this lesson alter your checklist for verifying its truth?'
            ],
            assessmentQuestions: [
              {
                question: 'Why do Large Language Models (LLMs) hallucinate?',
                answers: [
                  'They are programmed to lie by developers to encourage creativity.',
                  'They calculate the statistical probability of word sequences rather than retrieving verified facts from a database.',
                  'They are vulnerable to network viruses that corrupt their storage libraries.',
                  'They experience processing overloads due to server temperature fluctuations.'
                ],
                correctAnswer: 'They calculate the statistical probability of word sequences rather than retrieving verified facts from a database.',
                rubric: 'Verifies understanding of generative text mechanics.'
              }
            ],
            instructorGuidance: 'Frame the lesson around critical media literacy. Teach students not just to scan for visual artifacts (which are disappearing), but to practice lateral reading—verifying claims across multiple independent, trusted journalistic outlets.',
            commonMisconceptions: [
              'Myth: AI text detectors are highly accurate tools that schools can use to prove plagiarism. Fact: AI detectors have high false-positive rates and disproportionately flag writings by non-native English speakers due to structured sentence patterns.'
            ],
            accessibilityConsiderations: 'For the Deepfake Detection Lab, provide detailed audio descriptions of the visual slides highlighting the artifacts for visually impaired students.',
            extensionActivities: [
              'Write a brief analysis explaining how the liar\'s dividend undermines the accountability of public officials.'
            ],
            materialsRequired: [
              'Projector',
              'Slide deck containing real vs AI comparisons',
              'Speakers for audio playback'
            ],
            supportingResources: [
              'Stanford History Education Group Guide on Lateral Reading',
              'FCC Declaratory Ruling on AI-generated voices'
            ]
          },
          {
            id: 'l-6',
            unitId: 'u-3',
            title: 'Privacy, Personal Data, and Behavioral Tracking',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explores the data tracking ecosystem, Shoshana Zuboff\'s Surveillance Capitalism, profiling, and consumer rights under CCPA/GDPR.',
            revisionHistory: [
              {
                id: 'rev-l6-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Privacy', 'Surveillance Capitalism', 'Data Brokers', 'CCPA/GDPR'],
            competencies: ['Understanding privacy and data', 'Evaluating evidence'],
            learningObjectives: {
              knowledge: [
                'Describe the digital tracking ecosystem, including data brokers, tracking cookies, and software SDKs.',
                'Explain Surveillance Capitalism and how behavioral data is commodified into prediction products.',
                'Outline key rights provided under GDPR (Europe) and CCPA (California).'
              ],
              skills: [
                'Conduct an audit of personal device location settings, ad tracking identifiers, and app permissions.',
                'Interpret app privacy labels to map data extraction and sharing flows.'
              ],
              judgment: [
                'Evaluate how psychographic profiling impacts personal autonomy, political elections, and democratic consensus.',
                'Critique the effectiveness of opt-out consent models compared to mandatory opt-in defaults.'
              ],
              application: [
                'Examine the terms of service of a popular social platform to map which entities have access to user metadata.'
              ],
              reflection: [
                'Consider how your personal choices, political views, and habits might be subtly manipulated if predictive models can forecast your behavior.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Lab',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 2 (How Algorithmic Systems Learn).',
            keyConcepts: ['Surveillance Capitalism', 'Psychographic Profiling', 'Data Brokers', 'GDPR', 'CCPA', 'Digital Footprint'],
            essentialQuestions: [
              'If an online service is free, what are you actually paying with?',
              'How does mass data profiling affect our individual freedom of thought and expression?'
            ],
            vocabulary: [
              { word: 'Surveillance Capitalism', definition: 'An economic system built on the extraction, commodification, and sale of human behavioral data.' },
              { word: 'Psychographic Profiling', definition: 'The grouping of consumers based on psychological traits, values, beliefs, and behaviors to predict future actions.' },
              { word: 'Data Broker', definition: 'A company that aggregates personal information from public and private sources to sell to advertisers and third parties.' },
              { word: 'GDPR', definition: 'General Data Protection Regulation; a comprehensive European Union privacy law that gives citizens control over their data.' }
            ],
            instructionalExplanation: `THE INFRASTRUCTURE OF TRACKING: SURVEILLANCE CAPITALISM

Machine learning models require huge volumes of data. To build predictive algorithms, technology companies track our online behaviors, transforming our digital experiences into raw material.

THE MECHANICS OF SURVEILLANCE CAPITALISM

Coined by scholar Shoshana Zuboff, this model operates by harvesting human behavior (every search, click, GPS coordinate, scroll speed, and emoji). This raw material is processed by machine learning models into behavioral prediction products that forecast what you will buy, what link you will click, or how you will vote. These predictions are sold to advertisers and political groups in behavioral futures markets.

PSYCHOGRAPHIC PROFILING

Algorithms do not just track what you click; they infer your personality traits. By analyzing behavioral metadata, algorithms can predict traits like emotional stability, political orientation, sexual identity, and susceptibility to addiction. During elections, data firms purchase access to these profiles to serve emotionally manipulative advertisements designed to influence voting decisions.

LEGAL DEFENSES: CCPA AND GDPR

- GDPR (EU): Mandates strict opt-in consent, gives users the Right to be Forgotten (requesting deletion), and restricts the processing of sensitive personal traits.
- CCPA (California): Provides citizens the right to know what personal data is collected and opt out of its sale.`,
            discussionQuestions: [
              'If an algorithm can predict your choices before you make them, to what extent do you still possess free will?',
              'Should tech companies be legally allowed to scrape public Instagram profiles or public student forums to train corporate AI models?'
            ],
            interactiveActivities: [
              {
                title: 'Data Footprint Audit',
                instructions: 'Students log into their smartphone settings to inspect app permissions, location history, and ad personalization identifiers. They review the privacy labels of a common application, list 5 points of extracted personal data, and map where that data is shared with data brokers. Teachers run a slideshow guide detailing safety checklists. Link: https://beinternetawesome.withgoogle.com to explore data safety.',
                duration: '20 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Cambridge Analytica Scandal (2018)',
                description: 'In 2018, it was revealed that political consulting firm Cambridge Analytica harvested personal data from 87 million Facebook users through a personality quiz app. They used this data to build psychographic profiles, targeting voters in the 2016 US presidential election and the UK Brexit referendum with highly personalized, emotionally manipulative advertisements.',
                discussionPrompt: 'How does personal data harvesting and psychographic profiling threaten democratic election integrity?'
              }
            ],
            realWorldExamples: [
              'A major US retailer predicting a teenager was pregnant before her family knew, based on changes in her purchases of unscented lotion and vitamins, and mailing baby vouchers to her home.',
              'Data brokers gathering cell tower location data to compile and sell lists of individuals visiting reproductive healthcare clinics.'
            ],
            debatePrompts: [
              'Should the United States pass a federal law banning all targeted advertising based on psychographic profiling, allowing only contextual advertising?'
            ],
            reflectionQuestions: [
              'Would you agree to install a tracking application that monitors all phone activities in exchange for $50 a month? Why or why not?'
            ],
            assessmentQuestions: [
              {
                question: 'What does the "Right to be Forgotten" mean under modern data regulations like GDPR?',
                answers: [
                  'The right of users to turn off their computer screens during software updates.',
                  'The legal right of individuals to request that a company delete their personal data from its database.',
                  'A rule that prevents algorithms from learning new vocabulary words.',
                  'The right to browse the internet without seeing any advertisements.'
                ],
                correctAnswer: 'The legal right of individuals to request that a company delete their personal data from its database.',
                rubric: 'Tests comprehension of GDPR core rights.'
              }
            ],
            instructorGuidance: 'Ensure students do not feel powerless. Shift the focus from individual responsibility (e.g., you should adjust your settings) to systemic policy issues (e.g., why is the default setting invasive, and what laws should govern defaults?).',
            commonMisconceptions: [
              'Myth: Private or incognito browsing modes prevent companies and ISPs from tracking your movements. Fact: Incognito mode only prevents your local browser from saving history on your machine; external sites, routers, and ISPs still log your activity.'
            ],
            accessibilityConsiderations: 'Provide printed screenshots of smartphone settings layouts for students who do not own smartphones so they can complete the Data Footprint Audit.',
            extensionActivities: [
              'Download your personal data archive from a major service (e.g., Google Takeout) and write a reflection mapping the volume of your logged behavior.'
            ],
            materialsRequired: [
              'Smartphone (student-provided) or sample settings handouts',
              'Footprint audit sheets',
              'Whiteboard'
            ],
            supportingResources: [
              'Surveillance Capitalism overview article summary',
              'Cambridge Analytica timeline chart'
            ]
          }
        ]
      },
      {
        id: 'u-4',
        curriculumId: 'c-1',
        title: 'Unit 4: AI Governance and Public Policy',
        description: 'Analyzing current local, national, and international frameworks for AI governance, and evaluating how policies balance innovation and public safeguards. Culminates in a Mock Legislative Hearing & Policy Brief (Action Plan Steps 1-7) where students research municipal tech issues, draft a policy brief, and simulate a legislative session to vote on the rules.',
        order: 4,
        lessons: [
          {
            id: 'l-7',
            unitId: 'u-4',
            title: 'AI in Public Systems and Education',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Explores AI in public services and educational institutions. Focuses on proctoring equity, automated essay grading, and academic integrity.',
            revisionHistory: [
              {
                id: 'rev-l7-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Education', 'Equity', 'Pedagogy', 'Academic Integrity'],
            competencies: ['Reasoning about ethical tradeoffs', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: [
                'Analyze the equity risks of remote proctoring algorithms and automated grading systems in schools.',
                'Explain how adaptive learning technologies collect data and affect educational equity.'
              ],
              skills: [
                'Draft balanced classroom guidelines for AI use that ensure access and preserve academic integrity.',
                'Redesign a rote recall assignment into a critique-driven task evaluating analysis over retrieval.'
              ],
              judgment: [
                'Evaluate the fairness of using AI plagiarism detectors that exhibit high false-positive rates for non-native English speakers.',
                'Critique the role of automated grading systems in reducing qualitative feedback between teachers and students.'
              ],
              application: [
                'Examine a school AI policy template and modify it to protect student privacy and ensure access for underresourced students.'
              ],
              reflection: [
                'Reflect on what forms of learning and assessment are uniquely human, and how education must adapt when fact-retrieval is automated.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 5 (Generative AI and Misinformation).',
            keyConcepts: ['Adaptive Learning', 'Academic Integrity', 'Remote Proctoring', 'Automated Grading', 'Educational Equity'],
            essentialQuestions: [
              'How does the role of a teacher change when students have instant access to generative writing engines?',
              'How do we ensure educational AI tools do not widen the gap between wealthy and underfunded schools?'
            ],
            vocabulary: [
              { word: 'Adaptive Learning', definition: 'Educational technology that uses algorithms to analyze a student\'s performance in real-time and customize learning tasks.' },
              { word: 'Algorithmic Proctoring', definition: 'Automated software that uses webcams, eye-tracking, and keyboard monitoring to monitor students and flag cheating during remote exams.' },
              { word: 'AI Writing Detection', definition: 'Software designed to analyze text structures and calculate the probability that the text was written by a generative model.' }
            ],
            instructionalExplanation: `AI IN THE CLASSROOM: EQUITY AND PEDAGOGY

Artificial intelligence is transforming education, offering tools for personal tutoring while challenging traditional teaching and testing models.

THE GENERATIVE PEDAGOGY SHIFT

When tools like ChatGPT can generate well-structured essays in seconds, traditional homework assignments must change. Rather than banning these systems (which is difficult to enforce and disadvantages students without alternative internet access), first-rate educators are exploring critique-driven writing, where students co-write, fact-check, and expand on machine-generated drafts.

GRADING AND PROCTORING EQUITY

- Algorithmic Proctoring: Remote proctoring software frequently triggers false cheating alerts for students with low-bandwidth connections, noisy home environments, or physical ticks. Facial analysis tools also struggle to recognize darker-skinned students in dim lighting, forcing them to shine bright lights on their faces.
- Automated Grading: Automated essay grading tools score based on grammatical complexity and vocabulary count rather than depth of reasoning. These systems can be gamed by inserting paragraphs of buzzwords that satisfy the model\'s statistical parameters but make no actual sense.`,
            discussionQuestions: [
              'Should schools use automated proctoring software if it causes high anxiety and disproportionately flags minority students?',
              'If a student uses an LLM to explain a math concept they did not understand in class, is that cheating or tutoring?'
            ],
            interactiveActivities: [
              {
                title: 'Policy Design Studio',
                instructions: 'Divide students into groups representing different school stakeholders (students, teachers, parents, administrators). Have them write a draft Academic Integrity Policy for AI Use that balances student accessibility with academic integrity. The teacher hosts an in-website slideshow comparing guidelines. Link to Scratch block editor at https://scratch.mit.edu to design sprite logic.',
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
                rubric: 'Tests comprehension of proctoring equity.'
              }
            ],
            instructorGuidance: 'Ensure discussions remain analytical. Use historical examples to show that bias is not necessarily a deliberate act of malice by developers, but rather a structural feature of feeding historical data to statistical engines.',
            commonMisconceptions: [
              'Myth: AI systems can grade essays as fairly as humans. Fact: Algorithms cannot understand meaning or context; they score purely based on statistical structures, word counts, and structural complexity.'
            ],
            accessibilityConsiderations: 'Provide digital templates for the Policy Design Studio for participants who prefer assistive typing devices.',
            extensionActivities: [
              'Create an assignment rubric that explicitly grades a student\'s ability to fact-check an AI-generated response on a historical topic.'
            ],
            materialsRequired: [
              'Policy Design sheets',
              'UK A-Levels case study sheets'
            ],
            supportingResources: [
              'UK A-Levels grading scandal case notes (Edu-Case-2020)',
              'Classroom AI guidelines draft templates (Doc-AI-Class)'
            ]
          },
          {
            id: 'l-8',
            unitId: 'u-4',
            title: 'Global Frameworks for AI Accountability',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Covers EU AI Act risk levels, independent auditing, algorithmic disgorgement (FTC Everalbum), and regulatory capture.',
            revisionHistory: [
              {
                id: 'rev-l8-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Governance', 'EU AI Act', 'Algorithmic Audit', 'FTC'],
            competencies: ['Understanding governance and accountability', 'Reasoning about ethical tradeoffs', 'Participating in informed public discussion'],
            learningObjectives: {
              knowledge: [
                'Explain the risk-based classification system of the European Union AI Act.',
                'Define algorithmic disgorgement and outline how it enforces data compliance.',
                'Identify the challenges of independent algorithmic auditing.'
              ],
              skills: [
                'Classify software applications into appropriate EU AI Act risk tiers (Unacceptable, High, Limited, Minimal).',
                'Analyze the regulatory limitations of voluntary corporate safety pledges compared to statutory laws.'
              ],
              judgment: [
                'Evaluate the concept of regulatory capture and how tech lobbying influences policy draft options.',
                'Debate whether open-source AI developers should carry liability for downstream applications of their models.'
              ],
              application: [
                'Compare the FTC vs Everalbum ruling on algorithmic disgorgement with standard financial penalties to estimate regulatory efficacy.'
              ],
              reflection: [
                'Consider how citizens and civil society can participate in technology governance, rather than leaving choices to software developers.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Advanced',
            format: 'Discussion',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Unit 2 and Unit 3 foundations.',
            keyConcepts: ['Risk-Based Regulation', 'EU AI Act', 'Algorithmic Disgorgement', 'Algorithmic Auditing', 'Regulatory Capture'],
            essentialQuestions: [
              'How do you regulate a technology that updates and changes every week?',
              'Who should decide what AI systems are too dangerous to build: corporate CEOs, government regulators, or citizens?'
            ],
            vocabulary: [
              { word: 'EU AI Act', definition: 'The European Union\'s risk-based regulatory framework for AI, imposing restrictions based on potential harm.' },
              { word: 'Algorithmic Disgorgement', definition: 'A regulatory penalty requiring a company to delete algorithms trained on illegally obtained data.' },
              { word: 'Algorithmic Audit', definition: 'An independent evaluation of an AI system\'s code, data, and decisions to check for safety, bias, and compliance.' },
              { word: 'Regulatory Capture', definition: 'A failure where a regulatory agency is dominated or guided by the industries it is charged with regulating.' }
            ],
            instructionalExplanation: `STATUTORY SAFEGUARDS: GLOBAL AI GOVERNANCE

As AI systems deploy in high-stakes sectors, voluntary ethical codes are being replaced by binding legal frameworks. The challenge for policymakers is creating regulations that protect rights without stifling research.

THE EUROPEAN UNION AI ACT: RISK-BASED GOVERNANCE

The EU AI Act is the global benchmark. It categorizes AI systems into four risk levels:

1. Unacceptable Risk: Systems that violate fundamental rights (e.g., social scoring, subliminal manipulation, real-time public biometric surveillance). Banned entirely.
2. High Risk: Systems deployed in critical sectors like health, education, employment, and law enforcement. Subject to strict compliance testing, data logs, and human oversight before release.
3. Limited Risk: Systems like chatbots. Subject to basic transparency rules (users must know they are interacting with AI).
4. Minimal Risk: Video games or spam filters. No regulatory restrictions.

THE ENFORCEMENT CHALLENGE: ALGORITHMIC AUDITING

Regulators rely on independent audits to verify systems. However, audits face massive hurdles:

- Proprietary Trade Secrets: Tech corporations refuse to share source code or training data, claiming intellectual property rights.
- Dynamic Optimization: Models change dynamically after release, meaning an audit is only a static snapshot.`,
            discussionQuestions: [
              'Does the EU AI Act\'s risk-based model successfully balance innovation and public safety, or does it leave too many loopholes?',
              'How can civil society organizations hold multi-billion-dollar tech giants accountable for algorithm harms?'
            ],
            interactiveActivities: [
              {
                title: 'EU Risk Classifier Panel',
                instructions: 'Assign students to represent corporate compliance officers or civil liberties advocates. Present descriptions of new AI products (e.g., border control scanner, mental health chatbot, predictive credit scoring). Students debate which risk category the product falls under and what testing is required. The teacher runs an interactive slideshow outlining safety checkpoints. Link: https://quickdraw.withgoogle.com to demonstrate neural limitations.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The FTC vs. Everalbum (2021)',
                description: 'The US Federal Trade Commission (FTC) ruled against photo-storage app Everalbum. The company used users\' photos to train its facial recognition algorithms without consent. The FTC ordered Everalbum to delete the data AND destroy all facial recognition models trained on that data (algorithmic disgorgement).',
                discussionPrompt: 'Why is ordering the destruction of the algorithm (disgorgement) a more effective regulatory tool than a simple monetary fine?'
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
              'What does accountability mean to you when there is no single human programmer who wrote the specific lines of code that caused a machine error?'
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
            instructorGuidance: 'Focus on enforcement mechanics—how trade secrets, lack of technical knowledge in agencies, and global jurisdictions make regulation difficult. Discuss the concept of regulatory capture.',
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
            ]
          }
        ]
      },
      {
        id: 'u-5',
        curriculumId: 'c-1',
        title: 'Unit 5: Community Engagement',
        description: 'Learning how to map the network of actors involved in technology policy, analyze competing interests, and facilitate community deliberations. Culminates in a Community Deliberation & Town Hall Simulation (Action Plan Steps 1-7) where students coordinate a public meeting where diverse local actors debate the deployment of municipal algorithmic systems.',
        order: 5,
        lessons: [
          {
            id: 'l-9',
            unitId: 'u-5',
            title: 'Mapping Stakeholder Networks',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Introduces stakeholder mapping techniques, power/interest matrices, and network coordination in public-interest tech governance.',
            revisionHistory: [
              {
                id: 'rev-l9-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Networks', 'Stakeholders', 'Power Matrix', 'Advocacy'],
            competencies: ['Participating in informed public discussion', 'Understanding governance and accountability'],
            learningObjectives: {
              knowledge: [
                'Understand the roles of different actors in AI governance: developers, regulators, advocacy groups, journalists, and citizens.',
                'Explain how to evaluate stakeholder interest and influence using a power-interest grid.'
              ],
              skills: [
                'Create a stakeholder map for a local technology policy issue.',
                'Identify communication channels and leverage points to reach specific target audiences.'
              ],
              judgment: [
                'Evaluate the power imbalances between tech corporations and local communities, and propose ways to elevate citizen voices.',
                'Assess how coalition-building across sectors (e.g., combining academic research and student advocacy) increases policy impact.'
              ],
              application: [
                'Map the stakeholders involved in a proposed municipal surveillance expansion and identify who has decision-making power.'
              ],
              reflection: [
                'Reflect on which stakeholders are typically left out of conversations about technology deployment, and the consequences of their exclusion.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Workshop',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Unit 4 (Governance) foundations.',
            keyConcepts: ['Stakeholder Mapping', 'Power-Interest Grid', 'Leverage Points', 'Public-Interest Technology', 'Citizen Oversight'],
            essentialQuestions: [
              'How do we identify the network of actors who shape technological decisions in our communities?',
              'Where can citizens intervene to influence technology policies when they lack corporate or legislative power?'
            ],
            vocabulary: [
              { word: 'Stakeholder', definition: 'Any individual, group, or institution affected by or holding an interest in a policy decision or technology deployment.' },
              { word: 'Stakeholder Mapping', definition: 'The visual exercise of identifying, analyzing, and prioritizing the key actors involved in a policy ecosystem.' },
              { word: 'Power-Interest Grid', definition: 'A matrix tool that categorizes stakeholders based on their level of influence and their level of concern regarding an issue.' },
              { word: 'Leverage Point', definition: 'A place in a complex system where a small shift or action can produce significant improvements or changes.' }
            ],
            instructionalExplanation: `ORGANIZING THE GRID: MAPPING STAKEHOLDER NETWORKS

Technology policy does not occur in a vacuum. To affect governance, citizens must understand the Networks of power, interest, and influence. Decisions are shaped by developers, corporate executives, federal agencies, municipal councils, libraries, advocacy groups, journalists, and citizens.

THE POWER-INTEREST GRID

To create realistic advocacy, we use a Power-Interest Grid, categorizing stakeholders into four quadrants:

1. High Power, High Interest (Key Players): These are primary targets, like school boards or city council members deciding on a software contract.
2. High Power, Low Interest (Keep Satisfied): Actors like state funding agencies who can influence resources but are not focused on day-to-day operations.
3. Low Power, High Interest (Keep Informed / Empower): Community groups or students who are directly impacted but lack formal voting power. A key goal of advocacy is mobilizing this quadrant to pressure decision-makers.
4. Low Power, Low Interest (Monitor): General public audiences who are not engaged.

FINDING LEVERAGE POINTS

Advocacy groups use mapping to locate leverage points—such as municipal procurement rules, public comment periods, or university research boards—where citizen input can legally alter technology choices.`,
            discussionQuestions: [
              'Why is it a mistake to only target the developers of an AI system when trying to change how that system impacts a community?',
              'How can a coalition of high-school students, local business owners, and university researchers work together to influence city hall technology decisions?'
            ],
            interactiveActivities: [
              {
                title: 'Surveillance Hub Stakeholder Mapping',
                instructions: 'Present a scenario: a city is proposing to deploy automated license plate readers. Distribute role cards (e.g., police chief, local store owner, privacy activist, high school student, software salesperson, mayor). Students place each actor on a giant whiteboard Power-Interest Grid and draw lines showing influence and conflict. The teacher reviews grid coordinates in a slideshow. Link: https://scratch.mit.edu to design sprite role dynamics.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Oakland Smart City Surveillance Debate (2014)',
                description: 'In 2013, Oakland, California proposed building the Domain Awareness Center, a municipal surveillance hub aggregating city feeds. A coalition of privacy organizations, student activists, and local journalists mapped municipal stakeholders, organized public campaigns, and attended city council meetings. Their coordinated networks forced Oakland to limit the center\'s scope and establish the city\'s first citizen Privacy Advisory Commission.',
                discussionPrompt: 'How did civil society networks overcome the initial power imbalance to change Oakland\'s municipal surveillance policy?'
              }
            ],
            realWorldExamples: [
              'Local parent-teacher associations partnering with digital rights groups to audit and oppose classroom surveillance software.',
              'Independent journalists utilizing public records requests to map the relationship between municipal police departments and private facial recognition vendors.'
            ],
            debatePrompts: [
              'Should public universities be prohibited from accepting funding for AI research from technology companies that actively lobby against federal regulations?'
            ],
            reflectionQuestions: [
              'Think of a technology issue in your school or neighborhood. Who has the power to change this policy, and how could you capture their attention?'
            ],
            assessmentQuestions: [
              {
                question: 'In a Power-Interest Grid, how should advocates approach a stakeholder classified as Low Power, High Interest?',
                answers: [
                  'Ignore them entirely because they lack formal power.',
                  'Inform and mobilize them to build a coalition that increases collective influence.',
                  'Treat them as the primary decision-maker.',
                  'Provide them with corporate compliance audits.'
                ],
                correctAnswer: 'Inform and mobilize them to build a coalition that increases collective influence.',
                rubric: 'Tests comprehension of stakeholder grid strategies.'
              }
            ],
            instructorGuidance: 'Emphasize systems thinking. Explain that technology governance is not just about the technical code, but about the social networks, budgets, contracts, and political pressures surrounding the code.',
            commonMisconceptions: [
              'Myth: Only elected politicians hold power in technology decisions. Fact: Municipal administrative staff, procurement officers, and public school principals often make high-impact technology choices through purchasing contracts without political votes.'
            ],
            accessibilityConsiderations: 'Provide large visual icons for the whiteboard grid, and read card descriptions aloud during the stakeholder mapping exercise.',
            extensionActivities: [
              'Students write a stakeholder map for a tech issue of their choice, identifying three distinct leverage points for community intervention.'
            ],
            materialsRequired: [
              'Large paper or whiteboard space for grid',
              'Post-it notes',
              'Marker pens'
            ],
            supportingResources: [
              'Oakland Domain Awareness Center research archives',
              'TruthInTech Stakeholder Mapping Template'
            ]
          },
          {
            id: 'l-10',
            unitId: 'u-5',
            title: 'Building Community Consensus on Tech',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches techniques of deliberative dialogue, trade-off evaluation, public comment writing, and community technology consensus.',
            revisionHistory: [
              {
                id: 'rev-l10-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Consensus', 'Deliberation', 'Trade-offs', 'Public Comments'],
            competencies: ['Participating in informed public discussion', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: [
                'Define deliberative dialogue and contrast it with competitive debate.',
                'Identify common trade-offs in technology deployment (e.g., safety vs privacy, efficiency vs equity).'
              ],
              skills: [
                'Facilitate a structured deliberation session with stakeholders holding conflicting viewpoints.',
                'Draft a clear, evidence-based public comment letter addressing a municipal technology policy.'
              ],
              judgment: [
                'Evaluate trade-offs and build consensus statements that address competing community priorities.',
                'Assess the role of public participation in establishing public trust in technological institutions.'
              ],
              application: [
                'Analyze public comments submitted to a regulatory body to identify core community arguments and concerns.'
              ],
              reflection: [
                'Reflect on how your personal views on technology safety change when you actively listen to community members with different life experiences.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Intermediate',
            format: 'Discussion',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 9 (Mapping Stakeholders).',
            keyConcepts: ['Deliberative Dialogue', 'Ethical Trade-offs', 'Public Consensus', 'Public Commenting', 'Democratic Participation'],
            essentialQuestions: [
              'How can a community reach consensus when stakeholders have conflicting views on technology?',
              'Why is public participation essential for building trust in technology deployments?'
            ],
            vocabulary: [
              { word: 'Deliberative Dialogue', definition: 'A collaborative discussion format aimed at understanding diverse perspectives and finding common ground rather than winning an argument.' },
              { word: 'Ethical Trade-off', definition: 'A decision-making situation where choosing one positive value (e.g., safety) requires reducing another value (e.g., privacy).' },
              { word: 'Public Comment', definition: 'A formal submission made by citizens to government bodies regarding proposed rules, contracts, or policies.' },
              { word: 'Trust', definition: 'The public confidence in the integrity, fairness, and accountability of an institution or technology system.' }
            ],
            instructionalExplanation: `FACILITATING DIALOGUE: BUILDING TECH CONSENSUS

When a school or city proposes deploying an AI system, discussions often polarize. Some advocate for safety; others defend privacy. To lead communities, advocates must facilitate Deliberative Dialogue to evaluate Ethical Trade-offs and build consensus.

DELIBERATION VS DEBATE

- Debate is competitive. The goal is to win by pointing out flaws in the opponent's argument. It often solidifies polarization.
- Deliberation is collaborative. The goal is to understand multiple viewpoints, examine the values behind them, and find common ground to move forward.

EVALUATING TRADE-OFFS

Technology deployments involve competing goods. For example, automated face-scanning cameras in a school might increase physical safety (one positive value) but decrease student privacy and cause anxiety (competing values). Deliberation helps stakeholders identify these trade-offs, evaluate potential harms, and design policy safeguards (such as deleting data after 24 hours) to address concerns.`,
            discussionQuestions: [
              'If a city council debates automated cameras to catch speeding cars, what are the competing community values at stake?',
              'How does a lack of transparent public consultation before deploying new software affect community trust in public agencies?'
            ],
            interactiveActivities: [
              {
                title: 'Consensus Circle Role-Play',
                instructions: 'Simulate a school board meeting deciding on automated grading software. Assign students roles with conflicting priorities (e.g., overworked teacher, student concerned about bias, parent concerned about data privacy, principal focused on costs). Students must deliberate to draft a Consensus Resolution listing three conditions under which they all agree to use the software. The teacher guides the resolution drafting using a slideshow. Link: https://scratch.mit.edu/ to design simple rule simulations.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Portland Facial Recognition Bans (2020)',
                description: 'In 2020, Portland, Oregon passed the toughest bans in the US on facial recognition, prohibiting government agencies and private businesses in public spaces from using the technology. The policy was developed through extensive deliberations between civil rights groups, local business coalitions concerned about implementation costs, and city regulators, resulting in a balanced compromise that protected civil liberties while clarifying business guidelines.',
                discussionPrompt: 'How did deliberate stakeholder discussions help shape a policy that addressed both civil liberties and local business concerns?'
              }
            ],
            realWorldExamples: [
              'The FTC establishing public comment periods regarding rules for commercial surveillance and data security, allowing citizens to write in.',
              'Municipalities organizing community workshops to discuss the integration of AI tools in public libraries.'
            ],
            debatePrompts: [
              'Should city councils be legally prohibited from purchasing any technology contract unless they hold a public town hall session first?'
            ],
            reflectionQuestions: [
              'When you have participated in a group decision, what actions helped you feel heard, and how can you apply those methods when facilitating discussions?'
            ],
            assessmentQuestions: [
              {
                question: 'What is the primary objective of a deliberative dialogue?',
                answers: [
                  'To prove the other side wrong using superior arguments.',
                  'To understand different viewpoints and locate areas of shared consensus.',
                  'To vote on a policy as quickly as possible without debate.',
                  'To allow tech companies to advertise their compliance programs.'
                ],
                correctAnswer: 'To understand different viewpoints and locate areas of shared consensus.',
                rubric: 'Verifies understanding of deliberative formats.'
              }
            ],
            instructorGuidance: 'Coach students on active listening. Emphasize that finding consensus does not mean everyone agrees on everything, but that all stakeholders agree that the final proposal is fair and addresses their core concerns.',
            commonMisconceptions: [
              'Myth: Consensus means finding a middle ground where everyone gets half of what they want. Fact: Consensus often involves reframing the problem to design creative, new solutions that satisfy the underlying values of all parties.'
            ],
            accessibilityConsiderations: 'Allow students to submit consensus points in writing or via structured templates if they experience anxiety in group speaking.',
            extensionActivities: [
              'Students draft a formal 250-word public comment letter to a local city council addressing a hypothetical municipal technology proposal.'
            ],
            materialsRequired: [
              'Role cards for Consensus Circle',
              'Consensus resolution templates',
              'Timer'
            ],
            supportingResources: [
              'National Issues Forums Institute guide on deliberation',
              'City of Portland Facial Recognition ordinances'
            ]
          }
        ]
      },
      {
        id: 'u-6',
        curriculumId: 'c-1',
        title: 'Unit 6: Student Leadership and Civic Action',
        description: 'Translating classroom knowledge into concrete civic impact, developing professional advocacy skills, and implementing independent leadership projects. Culminates in a Civic Campaign & Implementation Proposal (Action Plan Steps 1-7) where students create, package, and pitch a technology policy change to real-world institutional decision-makers.',
        order: 6,
        lessons: [
          {
            id: 'l-11',
            unitId: 'u-6',
            title: 'Designing Feasible Tech Interventions',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches project feasibility analysis, identifying institutional adoption barriers, and applying Precision from the TRANSPARENT standard.',
            revisionHistory: [
              {
                id: 'rev-l11-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Precision', 'Feasibility', 'Implementation', 'Design Thinking'],
            competencies: ['Reasoning about ethical tradeoffs', 'Understanding governance and accountability'],
            learningObjectives: {
              knowledge: [
                'Define the concept of precision in policy design: establishing clear scope, specific rules, and targeted actions.',
                'Outline key elements of feasibility: legal authority, budget constraints, technical capacity, and social support.'
              ],
              skills: [
                'Conduct a feasibility and impact audit on a proposed technology policy.',
                'Identify structural barriers that might block a policy\'s implementation.'
              ],
              judgment: [
                'Evaluate the effectiveness of a policy proposal by analyzing its potential unintended consequences.',
                'Determine when a policy should be voluntary and when it must be mandatory.'
              ],
              application: [
                'Examine a draft school board AI policy and locate three vague terms that could cause implementation confusion.'
              ],
              reflection: [
                'Reflect on how your approach to problem-solving shifts when you must account for budgets, laws, and organizational friction.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Advanced',
            format: 'Workshop',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Unit 5 (Community Engagement) foundations.',
            keyConcepts: ['Policy Precision', 'Feasibility Analysis', 'Adoption Barriers', 'Impact Estimation', 'Unintended Consequences'],
            essentialQuestions: [
              'How do we translate general concerns about AI into specific, actionable policy proposals?',
              'Why is checking feasibility critical when designing solutions for technology challenges?'
            ],
            vocabulary: [
              { word: 'Precision', definition: 'The practice of defining problems and drafting solutions with clear scope, avoiding vague or overbroad language.' },
              { word: 'Feasibility', definition: 'The measure of how easily a proposed solution can be implemented, taking into account laws, budgets, technology, and politics.' },
              { word: 'Adoption Barrier', definition: 'Any obstacle (such as lack of staff training, costs, or political opposition) that prevents an organization from implementing a new policy.' },
              { word: 'Unintended Consequence', definition: 'An outcome of a purposeful action or policy that was not intended or anticipated.' }
            ],
            instructionalExplanation: `PRECISION IN ACTION: DESIGNING FEASIBLE POLICIES

Many advocacy campaigns fail because their demands are too vague (e.g., Ban all bad AI). To build lasting solutions, student leaders must practice Precision—defining problems carefully and designing Feasible interventions that respect local constraints.

THE FOUR SPHERES OF FEASIBILITY

When presenting a technology policy proposal, you must audit it across four spheres:

1. Legal Feasibility: Does the target institution (like a school board or library) have the legal authority to enact this rule, or is it pre-empted by state or federal law?
2. Economic Feasibility: What will the policy cost to implement, monitor, and enforce? Is there a budget allocated?
3. Technical Feasibility: Does the organization possess the software, hardware, and staff training to execute the policy (e.g., auditing an algorithm)?
4. Political Feasibility: Do key stakeholders support the change, or is there major institutional resistance?

AVOIDING VAGUE DIRECTIVES

Vague policies create loopholes or unintended harms. A precise proposal defines:
- Who is regulated (e.g., specific vendors, municipal departments).
- What technologies are included (e.g., biometrics vs general analytics).
- How compliance is monitored (e.g., annual reports, independent audits).
- What penalties apply for non-compliance.`,
            discussionQuestions: [
              'If a school board bans all generative AI use, what are the unintended consequences for students who lack computer access at home or use assistive writing tools?',
              'How does carrying out a feasibility analysis help prevent advocates from making empty demands?'
            ],
            interactiveActivities: [
              {
                title: 'The Feasibility Matrix Workshop',
                instructions: 'Students evaluate three candidate proposal concepts (e.g., requiring algorithmic audits for all school software, creating a student privacy board, banning facial recognition in parks). Students map each concept onto a 2x2 Feasibility vs Impact matrix, identify barriers, and refine the highest-scoring proposal to increase its feasibility. The teacher runs an interactive slideshow detailing evaluation steps. Link: https://scratch.mit.edu/ to compile simple mock evaluations.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'San Francisco\'s Ban on Secret Surveillance (2019)',
                description: 'In 2019, San Francisco became the first major US city to ban municipal facial recognition. Critically, the law did not just announce a ban; it precisely established a detailed governance process. It required city departments to submit a "Surveillance Technology Policy" and receive explicit approval from the Board of Supervisors before purchasing any tracking equipment, ensuring municipal feasibility and public audit trails.',
                discussionPrompt: 'Why was creating a structured approval process for all technology purchases more effective than simply declaring a ban on facial recognition?'
              }
            ],
            realWorldExamples: [
              'School districts implementing clear, specific exceptions in their AI policies to allow the use of automated text-to-speech tools for students with learning differences.',
              'Municipalities creating phased implementation timelines for new data privacy rules to allow local businesses time to train staff and update software databases.'
            ],
            debatePrompts: [
              'Should student designers prioritize the economic cost of a technology safeguard, or should civil liberties protection be guaranteed regardless of cost?'
            ],
            reflectionQuestions: [
              'How has your understanding of technology policy evolved? Do you think change is primarily driven by technical code or by administrative guidelines?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is an example of an economic feasibility barrier?',
                answers: [
                  'A city council lacking the legal authority to pass a data privacy law.',
                  'A school board lacking the funds to purchase algorithm auditing software and train staff.',
                  'A police department refusing to share surveillance logs due to public opposition.',
                  'A software program failing to run on older operating systems.'
                ],
                correctAnswer: 'A school board lacking the funds to purchase algorithm auditing software and train staff.',
                rubric: 'Verifies understanding of economic feasibility barriers.'
              }
            ],
            instructorGuidance: 'Guide students to avoid the perfect solution fallacy. Teach them that a localized, compromise policy that is 100% feasible and enforceable is superior to an ambitious policy that cannot be implemented.',
            commonMisconceptions: [
              'Myth: If a technology policy is passed, it automatically changes behavior. Fact: Without clear funding, designated staff, and compliance monitoring, policies frequently remain unenforced.'
            ],
            accessibilityConsiderations: 'Provide digital matrix templates with screen-magnification options for the Feasibility Matrix workshop.',
            extensionActivities: [
              'Select a policy proposal and write down three potential barriers to its adoption, along with mitigation strategies.'
            ],
            materialsRequired: [
              'Feasibility Matrix sheets',
              'Post-it notes',
              'Pens'
            ],
            supportingResources: [
              'City of San Francisco Ordinance No. 190111 text',
              'TruthInTech Feasibility Checklist Guide'
            ]
          },
          {
            id: 'l-12',
            unitId: 'u-6',
            title: 'Professional Communication and Advocacy',
            order: 2,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Prepares students for capstone delivery. Focuses on pitching, drafting op-eds, writing formal comments, and professional presentation.',
            revisionHistory: [
              {
                id: 'rev-l12-1',
                timestamp: '2026-07-20T10:00:00Z',
                author: 'TruthInTech Curriculum Committee',
                changeDescription: 'Initial release of official curriculum.',
                version: '1.0.0'
              }
            ],
            tags: ['Advocacy', 'Public Speaking', 'Policy Pitch', 'Civic Action'],
            competencies: ['Communicating about technology responsibly', 'Participating in informed public discussion'],
            learningObjectives: {
              knowledge: [
                'Explain how to structure a compelling, evidence-based policy argument using the problem-solution-action framework.',
                'Identify key differences in tone and style between an academic report, a policy brief, and a public op-ed.'
              ],
              skills: [
                'Deliver a professional 3-minute pitch presenting a technology policy recommendation.',
                'Draft a persuasive op-ed or public letter addressing a localized technology issue.'
              ],
              judgment: [
                'Assess the effectiveness of a policy pitch based on its clarity, evidence, and suitability for the target audience.',
                'Evaluate the role of civic advocacy in shaping technology standards at the local level.'
              ],
              application: [
                'Write and present a formal proposal containing problem identification, evidence, feasibility, and stakeholder maps.'
              ],
              reflection: [
                'Reflect on how your confidence in participating in democratic technology governance has changed throughout this curriculum.'
              ]
            },
            targetAgeGroup: '14-18 years',
            educationalLevel: 'High school',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Lesson 11 (Designing Tech Interventions).',
            keyConcepts: ['Professional Communication', 'Policy Pitching', 'Problem-Solution-Action Framework', 'Civic Leadership', 'Op-Ed Writing'],
            essentialQuestions: [
              'How do citizen advocates communicate complex technology policy recommendations to inspire decision-makers to act?',
              'What steps can young people take to become recognized leaders in technology governance within their schools and cities?'
            ],
            vocabulary: [
              { word: 'Advocacy', definition: 'The public support for or recommendation of a particular cause, policy, or course of action.' },
              { word: 'Policy Brief', definition: 'A concise, professional document that summarizes an issue, evaluates policy options, and recommends a specific path.' },
              { word: 'Op-Ed', definition: 'A short opinion piece published in a newspaper or media outlet, typically representing the writer\'s personal perspective.' },
              { word: 'Pitch', definition: 'A brief, structured presentation designed to persuade an audience to adopt a recommended action or idea.' }
            ],
            instructionalExplanation: `CIVIC ACTION: PROFESSIONAL ADVOCACY

The final step in technology governance is communicating recommendations. An excellent technical audit or policy design is only effective if it can be presented to decision-makers in a clear, persuasive, and professional format.

THE PROBLEM-SOLUTION-ACTION FRAMEWORK

When presenting recommendations to school boards, city councils, or organizations, advocates use a three-step persuasive structure:

1. Problem (The Challenge): Establish the issue with evidence. Avoid emotional generalizations. (e.g., "Our school district uses an automated plagiarism detector with a 4% false-positive rate, disproportionately flagging ESL students.")
2. Solution (The Recommendation): Detail a precise, feasible intervention. (e.g., "We recommend amending the district grading policy to prohibit teachers from using automated AI scores as the sole basis for academic sanctions.")
3. Action (The Next Step): Provide a clear call to action. (e.g., "We ask the school board to approve the formation of a student-faculty technology review committee to evaluate software vendors.")

MEDIUMS OF COMMUNICATION

Advocates tailor their arguments to different channels:
- Policy Briefs: Structured documents for administrators containing stakeholder maps and feasibility studies.
- Op-Eds: 600-word articles for local newspapers translating technical details into public narratives.
- Civic Pitches: 3-minute oral presentations focusing on evidence, impact, and action.`,
            discussionQuestions: [
              'Why is it important to present local data and community testimonies when pitching a technology policy to a school board or city council, rather than relying on global studies?',
              'How can young people utilize their unique perspectives as students to establish authority when discussing technology use in classrooms?'
            ],
            interactiveActivities: [
              {
                title: 'The 3-Minute Civic Pitch',
                instructions: 'Students work in pairs to deliver a professional 3-minute pitch for their culminating unit proposal to a panel of peers acting as school board members or city councilors. Peers evaluate the pitch based on clarity of problem, precision of solution, feasibility details, and professional delivery, providing constructive feedback. The teacher displays pitch slide metrics via a slideshow. Link: https://scratch.mit.edu to design sprite interaction presentations.',
                duration: '45 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Algorithmic Justice League\'s Congressional Briefings',
                description: 'Dr. Joy Buolamwini founded the Algorithmic Justice League (AJL) to address bias in facial analysis. To affect governance, the AJL did not just publish academic papers. They conducted briefings for congressional committees, testified before federal panels, and created short videos explaining facial recognition inaccuracies to the public, eventually leading to federal bans on the technology in public housing.',
                discussionPrompt: 'How did the AJL\'s combination of research, visual media, and direct legislative testimony help translate technology audits into public policy?'
              }
            ],
            realWorldExamples: [
              'High school students in Chicago writing op-eds in local newspapers advocating for public data privacy rules in municipal parks, leading to council hearings.',
              'Student representatives presenting a formal policy proposal to a university board regarding privacy protections for remote exams.'
            ],
            debatePrompts: [
              'Should students have a mandatory voting seat on school board committees that decide on the purchase of educational software products?'
            ],
            reflectionQuestions: [
              'Looking back at the beginning of this curriculum, how has your confidence in analyzing and discussing technology policies grown? What leadership role do you hope to play next?'
            ],
            assessmentQuestions: [
              {
                question: 'Which of the following is the most effective way to structure the beginning of a civic pitch?',
                answers: [
                  'Start with a broad warning about the dangers of machines ruling the world.',
                  'State a clear, localized problem backed by verified evidence.',
                  'Describe the history of computer programming languages.',
                  'Present a list of all tech companies currently operating in the state.'
                ],
                correctAnswer: 'State a clear, localized problem backed by verified evidence.',
                rubric: 'Tests comprehension of effective advocacy presentation structures.'
              }
            ],
            instructorGuidance: 'Encourage a professional, respectful, and authoritative tone. Help students focus on actionable recommendations. Remind them that decision-makers respond best to clear evidence, localized impact, and feasible, budget-conscious solutions.',
            commonMisconceptions: [
              'Myth: Young people cannot influence policy because they cannot vote. Fact: Many municipal and school policies are shaped directly by public comment periods and direct pitches where student testimonies hold significant weight.'
            ],
            accessibilityConsiderations: 'Provide alternative presentation options (e.g., recorded video pitches, written briefs, or visual poster boards) for students with public speaking differences.',
            extensionActivities: [
              'Submit a finalized policy proposal to your school principal or local library administrator, requesting a short follow-up meeting.'
            ],
            materialsRequired: [
              'Evaluation sheets for pitches',
              'Timer',
              'Presentation projector (optional)'
            ],
            supportingResources: [
              'Algorithmic Justice League congressional testimony transcript',
              'TruthInTech 3-Minute Pitch Evaluation Rubric'
            ]
          }
        ]
      }
    ]
  }
];
