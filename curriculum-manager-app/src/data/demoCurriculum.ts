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
                title: 'Smart Helper Scavenger Hunt',
                instructions: 'Explore the school in pairs. Find motion lights, thermostats, and speakers. Draw where inputs go and outputs come out.',
                duration: '30 minutes'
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
      },
      {
        id: 'u-e2',
        curriculumId: 'c-4',
        title: 'Unit 2: The Data Collections That Teach Machines',
        description: 'How machine classifiers sort things based on training examples.',
        order: 2,
        lessons: [
          {
            id: 'l-e2',
            unitId: 'u-e2',
            title: 'Training a Friendly Classifier',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches dataset representation. Format: Design Thinking Workshop.',
            revisionHistory: [],
            tags: ['Machine Learning', 'Training Data', 'Inquiry'],
            competencies: ['Understanding AI systems', 'Understanding privacy and data'],
            learningObjectives: {
              knowledge: ['Explain that machine learning means training a computer with examples.', 'Explain that classifiers can make mistakes if data is incomplete.'],
              skills: ['Identify when a database lacks diverse training examples.'],
              judgment: ['Understand that a computer only knows what is in its training library.'],
              application: ['Create a set of training examples to fix a sorting error.'],
              reflection: ['Reflect on why computers need diverse examples to make fair choices.']
            },
            targetAgeGroup: '8-10 years',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 1',
            keyConcepts: ['Machine Learning', 'Training Examples', 'Classifier', 'Incomplete Data'],
            essentialQuestions: ['How do computers learn to recognize objects?', 'Why does the variety of examples matter?'],
            vocabulary: [
              { word: 'Machine Learning', definition: 'A method where computers learn to find patterns by looking at examples instead of just following fixed rules.' },
              { word: 'Training Examples', definition: 'The images, sounds, or texts fed into a computer system to help it learn.' }
            ],
            instructionalExplanation: 'Instead of typing thousands of specific rules, programmers train computers using examples. If a computer only sees pictures of apples, it won\'t recognize a banana.',
            discussionQuestions: ['What happens if we only teach a computer about cats?'],
            interactiveActivities: [
              {
                title: 'Physical Card Sorting Game',
                instructions: 'Students sort cards of apples, tomatoes, and red balls. Identify which features confusingly map to the wrong category.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Apple vs Tomato Classifier',
                description: 'A sorting machine sorted a red tomato into the apple bin because it had only learned to sort by color and roundness.',
                discussionPrompt: 'Why did the machine get confused, and how would you expand the training library to fix this error?'
              }
            ],
            realWorldExamples: ['An email app learning to mark messages as spam because you deleted similar emails.'],
            debatePrompts: ['Is it the computer\'s fault or the programmer\'s fault when a classifier makes a mistake?'],
            reflectionQuestions: ['How do you learn a new game? By reading rules or practicing with examples?'],
            assessmentQuestions: [
              {
                question: 'Draft a card showing missing training data examples.',
                rubric: 'Assess student audit cards for: (1) Clear identification of missing examples. (2) Corrective action plan.'
              }
            ],
            instructorGuidance: 'Use high-contrast colored cards to model database classification.',
            commonMisconceptions: ['Myth: Computers learn on their own from the air. Fact: Computers only learn from the data humans gather.'],
            accessibilityConsiderations: 'Use physical textured blocks for students who prefer tactile learning.',
            extensionActivities: ['Train a friend to recognize a fictional creature based on 5 positive card examples.'],
            materialsRequired: ['Drawing cards', 'Sorting trays'],
            supportingResources: ['Teachable Machine platform link'],
            instructionalFormat: 'design thinking workshops',
            portfolioArtifactName: 'Training Dataset Audit Card',
            portfolioArtifactDescription: 'A dataset audit card showing what images were fed into a model, which ones were missing, and a list of new examples needed to fix sorting bias.',
            instructorScript: 'Welcome back! Today we teach a computer how to see. But remember, a computer is like a baby - it only knows what we show it. If we only show it red apples, will it know what a green apple is?',
            facilitationGuidance: '0-15m: Core explanation of training data. 15-45m: Card sorting workshop. 45-60m: Auditing dataset cards.',
            classroomManagement: 'Use structured grouping to distribute roles: sorting leader, data tracker, and error auditor.',
            studentWorksheet: 'Model Goal (What are we sorting?):\nExamples shown (Inputs):\nExamples missing:\nHow to fix the error (Action plan):',
            expectedStudentResponses: 'Goal: Sort fruits. Shown: Red round apples. Missing: Green apples, yellow bananas. Fix: Add 10 pictures of yellow bananas and green apples to the dataset.',
            interdisciplinaryConnections: ['Mathematics: Categorization and sets', 'Art: Visual representation'],
            localAdaptation: 'Use actual leaves, stones, and twigs from the schoolyard as sorting objects.'
          }
        ]
      },
      {
        id: 'u-e3',
        curriculumId: 'c-4',
        title: 'Unit 3: Hidden Rules & Sorting Engines',
        description: 'How recommendation algorithms use rules to choose what we see next.',
        order: 3,
        lessons: [
          {
            id: 'l-e3',
            unitId: 'u-e3',
            title: 'Who Chooses Next? Recommendation Rules',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches rules of recommendation engines. Format: Ethics Deliberation.',
            revisionHistory: [],
            tags: ['Recommendation', 'Sorting', 'Ethics'],
            competencies: ['Understanding AI systems', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: ['Explain how sorting engines use scores to recommend items.'],
              skills: ['Identify rules and weights in a mock scoring grid.'],
              judgment: ['Evaluate whether recommendations are balanced or extreme.'],
              application: ['Design a set of play rules that prioritize healthy variety over clicking frequency.'],
              reflection: ['Reflect on how suggestion feeds alter your daily habits.']
            },
            targetAgeGroup: '8-10 years',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 2',
            keyConcepts: ['Sorting Engine', 'Recommendation Rules', 'Engagement', 'Healthy Diet'],
            essentialQuestions: ['Who decides what we watch or read next?', 'How do recommendation rules change our actions?'],
            vocabulary: [
              { word: 'Sorting Engine', definition: 'A program that scores and orders items based on specific rules to decide what is shown first.' }
            ],
            instructionalExplanation: 'Recommendation systems use scores. If you click on a game, the engine adds points to similar games and shows them first. This can create bubbles.',
            discussionQuestions: ['Why does a website want you to click more?', 'What happens if you only eat chocolate?'],
            interactiveActivities: [
              {
                title: 'Recommendation Board Game',
                instructions: 'Play a board game where sorting cards dictate movement. Alter card weights to change game winners.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Candy Bar recommendation',
                description: 'A school store app always suggested chocolate bars at checkout because they were popular, causing healthy fruits to be ignored.',
                discussionPrompt: 'How would you change the rules of the school store app to encourage healthier purchases?'
              }
            ],
            realWorldExamples: ['A video platform suggesting a cartoon with a similar thumbnail to one you just watched.'],
            debatePrompts: ['Should sorting engines suggest only what we like, or also things we have never seen?'],
            reflectionQuestions: ['Does your tablet ever show you videos that make you feel angry or anxious?'],
            assessmentQuestions: [
              {
                question: 'Draw a recommendation rule sheet for a healthy school feed.',
                rubric: 'Assess student rule sheets for: (1) Inclusion of balanced weights. (2) Focus on diverse items.'
              }
            ],
            instructorGuidance: 'Use food analogies to explain content consumption habits.',
            commonMisconceptions: ['Myth: Suggestion engines choose what is best for you. Fact: They choose what is most likely to keep you on the app.'],
            accessibilityConsiderations: 'Provide pre-scored grids for students with math processing accommodations.',
            extensionActivities: ['Design a feed interface showing a balanced mix of news, play, and learning.'],
            materialsRequired: ['Game board sheets', 'Rule cards'],
            supportingResources: ['Healthy Tech for Kids guides'],
            instructionalFormat: 'ethics deliberations',
            portfolioArtifactName: 'Balanced Play Rules Map',
            portfolioArtifactDescription: 'A blueprint of scoring rules for a children video platform, illustrating points awarded for educational value, local community news, and active play recommendations.',
            instructorScript: 'Today we look at suggestion engines. Think of a feed like a buffet. If the chef only places cookies in front of you, you will eat cookies. Let\'s write rules to ensure the chef also shows us veggies!',
            facilitationGuidance: '0-15m: Explain suggestion engines and weights. 15-45m: Play rules board game. 45-60m: Deliberate on ethical rules.',
            classroomManagement: 'Monitor deliberations to ensure all students take turns sharing recommendations.',
            studentWorksheet: 'Website Topic:\nOld rule (Max Clicks):\nNew rule (Healthy Variety):\nWhy is the new rule better?:',
            expectedStudentResponses: 'Topic: Video games. Old: Suggest similar games. New: Suggest one game, then one reading activity. Better: Keeps kids active and learning instead of just staring at screens.',
            interdisciplinaryConnections: ['Ethics: Fairness and variety', 'Civic Education: Public health'],
            localAdaptation: 'Use examples of local school lunch choices or library book suggestions.'
          }
        ]
      },
      {
        id: 'u-e4',
        curriculumId: 'c-4',
        title: 'Unit 4: Screen Time & Attention Traps',
        description: 'Analyzing how digital designs capture and retain attention. Format: Media Investigation.',
        order: 4,
        lessons: [
          {
            id: 'l-e4',
            unitId: 'u-e4',
            title: 'Decoding the Infinite Scroll',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches design triggers. Format: Media Investigation.',
            revisionHistory: [],
            tags: ['Attention', 'Design Triggers', 'Media Literacy'],
            competencies: ['Understanding AI systems', 'Recognizing bias and limitations'],
            learningObjectives: {
              knowledge: ['Describe how infinite scroll remove natural stopping cues.'],
              skills: ['Track and document personal attention triggers on devices.'],
              judgment: ['Evaluate the intention behind notification alerts.'],
              application: ['Create an attention-tracking journal entry mapping design traps.'],
              reflection: ['Reflect on how screen designs impact face-to-face family time.']
            },
            targetAgeGroup: '8-10 years',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 3',
            keyConcepts: ['Infinite Scroll', 'Attention Trap', 'Stopping Cue', 'Notification'],
            essentialQuestions: ['Why is it hard to turn off the tablet?', 'What is a stopping cue, and why do apps hide them?'],
            vocabulary: [
              { word: 'Stopping Cue', definition: 'A natural indicator that tells a user they have reached the end, like the last page of a book or the bottom of a bowl.' }
            ],
            instructionalExplanation: 'App developers design systems to keep you looking. By removing stopping cues, they create an infinite feed that automatically loads more content, trapping your attention.',
            discussionQuestions: ['How do you feel when your tablet screen time limit goes off?'],
            interactiveActivities: [
              {
                title: 'Stopping Cue Experiment',
                instructions: 'Compare reading a physical book (with pages) to scrolling an infinite text page. Note how your mind recognizes when to take a break.',
                duration: '35 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Bottomless Soup Bowl Experiment',
                description: 'Researchers used a soup bowl that refilled automatically from below. People ate 73% more soup without realizing it because they lacked a visual stopping cue.',
                discussionPrompt: 'How is scrolling a social media feed like eating from a bottomless soup bowl?'
              }
            ],
            realWorldExamples: ['Autoplay videos starting immediately after the current one finishes.'],
            debatePrompts: ['Should apps be required to ask "Do you want to continue?" every 15 minutes?'],
            reflectionQuestions: ['What is your favorite activity to do when you are NOT using a screen?'],
            assessmentQuestions: [
              {
                question: 'Submit an Attention-Tracking Journal with identified stopping cues.',
                rubric: 'Assess journals for: (1) Logging of device scroll behaviors. (2) Strategy proposed to create a stopping cue.'
              }
            ],
            instructorGuidance: 'Maintain a supportive environment without shaming screen habits.',
            commonMisconceptions: ['Myth: Staying on screens for hours is just lack of willpower. Fact: Apps are engineered with behavioral science specifically to hook your attention.'],
            accessibilityConsiderations: 'Provide auditory timers for screen activities.',
            extensionActivities: ['Create physical "stopping cue cards" to stick on home devices.'],
            materialsRequired: ['Journal booklets', 'Timers'],
            supportingResources: ['Center for Humane Technology youth kits'],
            instructionalFormat: 'media investigations',
            portfolioArtifactName: 'Attention-Tracking Journal',
            portfolioArtifactDescription: 'A structured journal cataloging attention traps (infinite scroll, notifications, autoplay) identified in favorite apps, along with student-designed physical stopping cues.',
            instructorScript: 'Ever wonder why you tell yourself "just five more minutes" and then an hour goes by? It is not your fault! Apps are designed to be bottomless bowls of soup. Today, we learn how to see these traps.',
            facilitationGuidance: '0-10m: Soup bowl analogy explanation. 10-35m: Stopping cue comparison activity. 35-50m: Journal drafting. 50-60m: Group synthesis.',
            classroomManagement: 'Encourage reflective dialogue, ensuring students understand that tech hooks affect adults too.',
            studentWorksheet: 'App Name:\nAttention Trap Found (Autoplay/Scroll/Alert):\nHow does it make you feel?:\nMy custom stopping cue design:',
            expectedStudentResponses: 'App: Roblox. Trap: Autoplay recommendations. Feel: Impatient and tired. Custom Cue: Set a physical sand timer on my desk and close the app when it runs out.',
            interdisciplinaryConnections: ['Health Education: Healthy habits', 'Psychology: Triggers and cues'],
            localAdaptation: 'Use school-approved educational apps to trace interface elements.'
          }
        ]
      },
      {
        id: 'u-e5',
        curriculumId: 'c-4',
        title: 'Unit 5: Privacy Patrol: What Smart Devices Hear',
        description: 'Understanding microphone sensors, voice command inputs, and personal data boundaries. Format: Service-Learning Project.',
        order: 5,
        lessons: [
          {
            id: 'l-e5',
            unitId: 'u-e5',
            title: 'Mapping Smart Microphone Feeds',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches smart speaker privacy. Format: Service-Learning Project.',
            revisionHistory: [],
            tags: ['Privacy', 'Sensors', 'Voice AI'],
            competencies: ['Understanding privacy and data', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: ['Explain how smart speakers listen for wake words and record voice files.', 'Map microphone locations and voice data boundaries.'],
              skills: ['Identify when it is appropriate to turn microphones off to protect family privacy.'],
              judgment: ['Evaluate personal privacy bounds.'],
              application: ['Draft privacy shield guidelines for home smart speakers.'],
              reflection: ['Reflect on how you behave when you know a microphone is recording you.']
            },
            targetAgeGroup: '8-10 years',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'None',
            keyConcepts: ['Microphone Sensor', 'Wake Word', 'Voice Recording', 'Data Boundary'],
            essentialQuestions: ['Is your smart speaker always listening?', 'Where does your voice recording go after you say a command?'],
            vocabulary: [
              { word: 'Wake Word', definition: 'A specific phrase like "Hey Siri" or "Alexa" that triggers a smart speaker to start recording and processing voice data.' }
            ],
            instructionalExplanation: 'Smart speakers listen for a wake word. When they hear it, they record your voice and send the audio file to a company database to understand your command. This means recordings are stored online.',
            discussionQuestions: ['Would you want a robot listening to your bedtime stories?', 'How do smart devices know your voice?'],
            interactiveActivities: [
              {
                title: 'Smart Speaker Roleplay & Mapping',
                instructions: 'Act as microphone sensors. Map where devices are in a dollhouse diagram and draw "red zones" where private talk happens.',
                duration: '30 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Accidental Toy Purchase',
                description: 'A smart speaker ordered a $170 dollhouse because it heard a child talking about playing with dollhouses in the living room.',
                discussionPrompt: 'Who should pay for the dollhouse, and how could the parents prevent accidental voice commands?'
              }
            ],
            realWorldExamples: ['Smart speaker records your music request and saves it in a user history tab.'],
            debatePrompts: ['Should voice recording devices be prohibited in children\'s bedrooms?'],
            reflectionQuestions: ['If you could tell a device company one thing about your privacy, what would it be?'],
            assessmentQuestions: [
              {
                question: 'Submit home smart speaker privacy guidelines.',
                rubric: 'Verify that guidelines outline: (1) Device settings adjustments. (2) Household privacy agreement terms.'
              }
            ],
            instructorGuidance: 'Focus on empowerment and proactive boundary setting rather than generating fear.',
            commonMisconceptions: ['Myth: Smart speakers record everything you say all day long. Fact: They listen locally for the wake word, but errors can trigger accidental recordings.'],
            accessibilityConsiderations: 'Allow verbal recording of privacy guidelines.',
            extensionActivities: ['Build a cardboard "Privacy Shield box" to cover smart speakers when not in use.'],
            materialsRequired: ['Dollhouse maps', 'Red markers'],
            supportingResources: ['TruthInTech Child Privacy Toolkit'],
            instructionalFormat: 'service-learning projects',
            portfolioArtifactName: 'Everyday Privacy Shield Guidelines',
            portfolioArtifactDescription: 'A set of student-led household rules for smart speaker placements, microphone mute button usage, and guidelines for protecting visitors privacy.',
            instructorScript: 'Welcome, Privacy Patrol! Today we look at microphones. Devices helper voice tools look like magic, but they are just audio collectors. Let\'s draw boundaries to protect our private conversations.',
            facilitationGuidance: '0-10m: Voice recording pipeline explanation. 10-35m: Mapping Red Zones in dollhouse diagrams. 35-50m: Guidelines writing. 50-60m: Sharing.',
            classroomManagement: 'Organize children into groups to draft shared rules, modeling civic collaboration.',
            studentWorksheet: 'Where is the smart device?:\nWhat is the wake word?:\nWhen should the mute button be clicked?:\nRule for friends who visit our house:',
            expectedStudentResponses: 'Device: Living room counter. Wake Word: Alexa. Mute: During dinner and when doing homework. Rule: Tell friends we have a speaker and mute it if they feel uncomfortable.',
            interdisciplinaryConnections: ['Civic Education: Rights to privacy', 'Design Technology: Hardware interfaces'],
            localAdaptation: 'Use school-wide microphone rules for computer labs as the base model.'
          }
        ]
      },
      {
        id: 'u-e6',
        curriculumId: 'c-4',
        title: 'Unit 6: Sharing Smart Discoveries',
        description: 'Presenting research, observations, and policy posters to school community. Format: Portfolio Conference.',
        order: 6,
        lessons: [
          {
            id: 'l-e6',
            unitId: 'u-e6',
            title: 'Hosting the School Algorithmic Fair',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Culminates school observation guild track. Format: Portfolio Conference.',
            revisionHistory: [],
            tags: ['Sharing', 'Civic Action', 'Literacy Fair'],
            competencies: ['Communicating about technology responsibly', 'Participating in informed public discussion'],
            learningObjectives: {
              knowledge: ['Summarize core algorithm literacy concepts for peers.'],
              skills: ['Present a visual portfolio artifact clearly to an audience.'],
              judgment: ['Respond thoughtfully to questions regarding technology rules.'],
              application: ['Co-design a Public Literacy Poster for school halls.'],
              reflection: ['Reflect on your growth as a Technology Citizens Observer.']
            },
            targetAgeGroup: '8-10 years',
            estimatedDuration: '60 minutes',
            requiredPriorKnowledge: 'Lesson 5',
            keyConcepts: ['Public Communication', 'Observation Guild', 'Civic Dialogue', 'Fair Presentation'],
            essentialQuestions: ['How can we help our school community use technology responsibly?', 'What have we learned about our role as technology observers?'],
            vocabulary: [
              { word: 'Technology Citizen', definition: 'A person who uses digital tools safely, speaks up against errors, and helps others understand how software works.' }
            ],
            instructionalExplanation: 'In a democracy, citizens share knowledge to help each other make choices. Sharing what we know about automated helpers protects public trust and builds tech literacy.',
            discussionQuestions: ['How will you explain an algorithm to your younger sibling?', 'Why is it important to talk about tech rules?'],
            interactiveActivities: [
              {
                title: 'School Hall Poster Prep & Presentation',
                instructions: 'Lay out folders of past works. Practice 1-minute presentations. Pin public posters in school hallways.',
                duration: '40 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Peer-to-Peer Tech Fair',
                description: 'Fifth graders in Ohio organized a tech audit fair, teaching third graders how to check video game recommendations.',
                discussionPrompt: 'Why did the younger students learn better from peers than from reading app instruction manuals?'
              }
            ],
            realWorldExamples: ['School library hosting a tech literacy day run by student guides.'],
            debatePrompts: ['Should schools have a student board that reviews new software tools used in classes?'],
            reflectionQuestions: ['What was the most surprising thing you learned about automated systems this term?'],
            assessmentQuestions: [
              {
                question: 'Present your poster and answer one listener question.',
                rubric: 'Check for: (1) Professional delivery. (2) Accurate definition of algorithms, training data, and privacy boundaries.'
              }
            ],
            instructorGuidance: 'Facilitate a celebration environment. Focus on building confidence.',
            commonMisconceptions: ['Myth: Kids can\'t influence how schools or families use technology. Fact: Student researchers hold power to teach adults and shape school guidelines.'],
            accessibilityConsiderations: 'Provide poster board guides and pre-printed graphics for presentations.',
            extensionActivities: ['Record a 2-minute class video sharing your tech observations for the school website.'],
            materialsRequired: ['Poster boards', 'Markers', 'Glue'],
            supportingResources: ['TruthInTech Civic Fair Guidelines'],
            instructionalFormat: 'portfolio conferences',
            portfolioArtifactName: 'Public Literacy Poster',
            portfolioArtifactDescription: 'A poster displaying three simple steps parents and peers can take to manage recommendation feeds, spot database bias, and safeguard home privacy.',
            instructorScript: 'Welcome to our graduation event, Tech Observers! Today you share your findings. You are not just students anymore - you are TruthInTech educators. Let\'s light up the halls with what we have learned!',
            facilitationGuidance: '0-10m: Showcase set up. 10-40m: Presentation rounds. 40-50m: Portfolio compilation. 50-60m: Closing ceremony.',
            classroomManagement: 'Coordinate timed rotations of peer groups viewing the posters to ensure all presenters have audiences.',
            studentWorksheet: 'My Presentation Topic:\nOne key sentence I will say:\nQuestion asked by a peer:\nHow I answered it:',
            expectedStudentResponses: 'Topic: Feed Bubbles. Sentence: Recommendations are set by points, not magic. Question: How do you reset points? Answer: Clear search history and turn off autoplay.',
            interdisciplinaryConnections: ['Communication: Public Speaking', 'Art: Poster design'],
            localAdaptation: 'Host the fair in the school library or community room during parent-teacher conference nights.'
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
        title: 'Unit 1: Social Feeds & Algorithmic Feedback Loops',
        description: 'Analyzing how engagement optimization affects representation, bias, and daily information diets. Culminates in a feed playbook.',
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
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'None',
            keyConcepts: ['Recommendation Feed', 'Engagement Metric', 'Feedback Loop', 'Filter Bubble'],
            essentialQuestions: ['How do recommendation engines decide what we see next?', 'What can we realistically do to break out of algorithmic bubbles?'],
            vocabulary: [
              { word: 'Recommendation Feed', definition: 'An algorithm that curates and displays posts or videos based on predictions of what a user will click.' },
              { word: 'Feedback Loop', definition: 'A system design where outputs (e.g. clicks) are fed back into the algorithm as inputs, reinforcing a pattern.' }
            ],
            instructionalExplanation: 'Recommendation algorithms track every interaction to maximize screen time. This can filter out alternative viewpoints, wrapping you in a filter bubble.',
            discussionQuestions: ['How do feeds change what music is popular in your school?', 'Why prioritize engagement over accuracy?'],
            interactiveActivities: [
              {
                title: 'Feed Disruption Flowcharting',
                instructions: 'Draw a flowchart mapping inputs (clicks, search time) to outputs (curated recommendations) on social video platforms. Identify points of disruption.',
                duration: '40 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Infinite Scroll Loop',
                description: 'A study analyzed how infinite scroll designs and automated recommendations increased teenager screen time by 50 percent.',
                discussionPrompt: 'Is infinite scrolling a user helper tool or an engagement trap, and how should platforms be redesigned?'
              }
            ],
            realWorldExamples: ['Social media app recommending gaming accounts because you liked a single esports video.'],
            debatePrompts: ['Should schools block recommendation-driven apps on their local Wi-Fi?'],
            reflectionQuestions: ['How does your feed make you feel after 30 minutes? Calm or anxious?'],
            assessmentQuestions: [
              {
                question: 'Draft a playbook explaining how feed algorithms operate and how to disrupt them.',
                rubric: 'Assess student playbooks for: (1) Technical explanation. (2) Actionable disruption strategies.'
              }
            ],
            instructorGuidance: 'Help students see that algorithms are business tools designed to monetize attention.',
            commonMisconceptions: ['Myth: The feed displays the best information. Fact: The feed displays whatever keeps you browsing the longest.'],
            accessibilityConsiderations: 'Provide visual layout organizers for flowcharting.',
            extensionActivities: ['Conduct a home media diary tracking screen time and recommendations followed.'],
            materialsRequired: ['Flowchart templates', 'Writing booklets'],
            supportingResources: ['Center for Humane Technology resources'],
            instructionalFormat: 'collaborative mapping',
            portfolioArtifactName: 'Feed Disruption Playbook',
            portfolioArtifactDescription: 'A guide outlining the algorithms used by recommendation platforms, detailing student experiments in feed disruption, and offering 5 key protocols for preserving an objective info diet.',
            instructorScript: 'Welcome back, researchers! Today we map the hidden currents of our daily media. When you open your phone, the feed looks random. But it is actually a mirror built by math to reflect your clicks. Let\'s see how the loop works.',
            facilitationGuidance: '0-15m: Core explanation of engagement scoring. 15-55m: Flowcharting disruption paths in groups. 55-75m: Action plan presentations.',
            classroomManagement: 'Keep groups focused on system inputs and outputs rather than evaluating specific creators or videos.',
            studentWorksheet: 'App Analyzed:\nData Input Collected:\nRule used to weight this input:\nOur disruption action (e.g. searching opposite topics):',
            expectedStudentResponses: 'App: TikTok. Input: Watch time of soccer videos. Rule: High weight on soccer-related content. Disruption: Search and click on baking videos for 5 minutes to force reset.',
            interdisciplinaryConnections: ['Media Literacy: Spotting sensationalism', 'Information Systems: Database logs'],
            localAdaptation: 'Analyze local news media outlets compared to national social media sorting rules.'
          }
        ]
      },
      {
        id: 'u-m2',
        curriculumId: 'c-3',
        title: 'Unit 2: Algorithmic Auditing for Visual Bias',
        description: 'Analyzing database representation and auditing computer vision engines. Format: Research Studio.',
        order: 2,
        lessons: [
          {
            id: 'l-m2',
            unitId: 'u-m2',
            title: 'Auditing Representation in Search Engines',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches data audits. Format: Research Studio.',
            revisionHistory: [],
            tags: ['Database Bias', 'Auditing', 'Representation'],
            competencies: ['Understanding AI systems', 'Recognizing bias and limitations', 'Understanding governance and accountability'],
            learningObjectives: {
              knowledge: ['Explain how database representation affects image classifier accuracy.', 'Discuss the Gender Shades study.'],
              skills: ['Conduct a quantitative audit of search engine image results.'],
              judgment: ['Evaluate the social impact of using biased computer vision in public spaces.'],
              application: ['Design a search engine auditing matrix summarizing gender/ethnic representations.'],
              reflection: ['Consider how it feels to be misclassified by a sensor.']
            },
            targetAgeGroup: '11-13 years',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 1',
            keyConcepts: ['Facial Mapping', 'Database Representation', 'Algorithmic Bias', 'Gender Shades Study'],
            essentialQuestions: ['How do vision systems categorize human faces?', 'Why does database representation matter for community equity?'],
            vocabulary: [
              { word: 'Algorithmic Bias', definition: 'Systematic errors in computer systems that produce unfair decisions, often stemming from unrepresentative databases.' }
            ],
            instructionalExplanation: 'If a training database is unrepresentative, the model will fail for minority groups. Joy Buolamwini documented error rates up to 34% for darker women while maintaining 99% accuracy for lighter men.',
            discussionQuestions: ['What if security cameras are inaccurate for certain communities?', 'How do we check if an image search tool is biased?'],
            interactiveActivities: [
              {
                title: 'Search Engine Representation Audit',
                instructions: 'Search keywords like "engineer" or "scientist". Count demographics of the top 30 images, calculate percentages, and compare to actual workforce statistics.',
                duration: '45 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Gender Shades Audit (2018)',
                description: 'Researchers audited commercial face classifiers, revealing high error rates for darker female subjects and sparking global conversations on AI accountability.',
                discussionPrompt: 'Why did software developers fail to catch these errors before launch, and how does public auditing protect rights?'
              }
            ],
            realWorldExamples: ['Photo tagging app failing to recognize faces because of database skin-tone gaps.'],
            debatePrompts: ['Should facial recognition tools be banned in retail stores until error rates are equal across demographics?'],
            reflectionQuestions: ['How would you feel if a scanner failed to recognize you at the school gates?'],
            assessmentQuestions: [
              {
                question: 'Produce a representation matrix audit report.',
                rubric: 'Check for: (1) Quantitative data collection. (2) Analytical comparison to real-world workforce numbers.'
              }
            ],
            instructorGuidance: 'Ensure audit conversations remain professional and focus on systems engineering.',
            commonMisconceptions: ['Myth: Cameras see the world objectively. Fact: Vision software runs on human-chosen databases, inheriting human biases.'],
            accessibilityConsiderations: 'Provide pre-printed image datasets for students without web access.',
            extensionActivities: ['Draft a professional query letter to a search engine developer sharing your audit data.'],
            materialsRequired: ['Internet access', 'Matrix templates', 'Workforce statistics data cards'],
            supportingResources: ['Algorithmic Justice League resources'],
            instructionalFormat: 'research studios',
            portfolioArtifactName: 'Search Representation Matrix',
            portfolioArtifactDescription: 'A statistical audit sheet comparing the demographic representation of professional careers in search engine results with real-world Department of Labor statistics, highlighting system gaps.',
            instructorScript: 'Today we open our research lab. We are going to audit search engines. If a computer thinks only certain types of people can be engineers because of its training database, how does that shape what job path you think is open to you?',
            facilitationGuidance: '0-15m: Core instruction on Gender Shades. 15-60m: Auditing search engines and calculating percentages. 60-75m: Group data synthesis.',
            classroomManagement: 'Coordinate screen sharing rules and assign specific career keywords to different tables to avoid duplication.',
            studentWorksheet: 'Search Term:\nTotal Images Counted:\nMale-presenting %:\nFemale-presenting %:\nReal-World Workforce %:\nDifference %:',
            expectedStudentResponses: 'Search Term: Nurse. Total Images: 30. Male: 10%. Female: 90%. Real-World: 12% Male, 88% Female. Difference: Low discrepancy, but check other terms like CEO which show higher disparities.',
            interdisciplinaryConnections: ['Mathematics: Percentage calculations', 'Social Studies: Labor history'],
            localAdaptation: 'Use regional employment trends as local comparison figures.'
          }
        ]
      },
      {
        id: 'u-m3',
        curriculumId: 'c-3',
        title: 'Unit 3: Automated Systems in Schools',
        description: 'Analyzing school software decisions and community governance. Format: Community Interview.',
        order: 3,
        lessons: [
          {
            id: 'l-m3',
            unitId: 'u-m3',
            title: 'Interviewing School Stakeholders on Software Decisions',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches interview and mapping skills. Format: Community Interview.',
            revisionHistory: [],
            tags: ['School Software', 'Stakeholders', 'Governance'],
            competencies: ['Understanding governance and accountability', 'Evaluating evidence'],
            learningObjectives: {
              knowledge: ['Identify decision points in school software acquisitions.'],
              skills: ['Conduct structured stakeholder interviews with educators.'],
              judgment: ['Synthesize multiple perspectives on software benefits and privacy risks.'],
              application: ['Compile a stakeholder interest map for educational software.'],
              reflection: ['Reflect on your rights as a student user of required tools.']
            },
            targetAgeGroup: '11-13 years',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 2',
            keyConcepts: ['School Procurement', 'Stakeholder Analysis', 'Educational Software', 'Student Rights'],
            essentialQuestions: ['Who decides what software is used in our classrooms?', 'How do teachers, students, and admins weigh the value of classroom tools?'],
            vocabulary: [
              { word: 'Stakeholder', definition: 'Any individual or group affected by a system choice, including students, teachers, parents, and administrative staff.' }
            ],
            instructionalExplanation: 'Schools buy software to track grades, homework, and attendance. Each tool has stakeholders with different priorities: admins want efficiency, teachers want usability, and students want privacy.',
            discussionQuestions: ['Do you have a choice in what educational apps you use?', 'What happens if a school app leaks student details?'],
            interactiveActivities: [
              {
                title: 'School IT Stakeholder Interviewing',
                instructions: 'Invite a school teacher, librarian, or IT technician. Interview them using a structured protocol about how class tools are selected.',
                duration: '45 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Required Homework App Privacy Issue',
                description: 'A school required a homework app that tracked user locations. Parents objected, forcing the school board to change guidelines.',
                discussionPrompt: 'How could a procurement policy help the school catch this location-tracking issue before buying the app?'
              }
            ],
            realWorldExamples: ['A school board holding an open hearing to discuss student portal upgrades.'],
            debatePrompts: ['Should students have a vote on software tools required for schoolwork?'],
            reflectionQuestions: ['How does using a tracker app change the way you feel about completing homework assignments?'],
            assessmentQuestions: [
              {
                question: 'Complete a school stakeholder map based on your interview data.',
                rubric: 'Check for: (1) Accurate tracking of stakeholder interests. (2) Practical governance suggestions.'
              }
            ],
            instructorGuidance: 'Brief interviewees in advance. Keep student questions professional.',
            commonMisconceptions: ['Myth: Schools buy software solely to monitor students. Fact: Schools often buy tools to streamline records, but privacy rules can be overlooked.'],
            accessibilityConsiderations: 'Provide voice recorders or note-taking templates for interviews.',
            extensionActivities: ['Draft a model student privacy feedback checklist for school software buyers.'],
            materialsRequired: ['Interview sheets', 'Stakeholder map grids'],
            supportingResources: ['TruthInTech School Software Inquiry guidelines'],
            instructionalFormat: 'community interviews',
            portfolioArtifactName: 'School AI Stakeholder Map',
            portfolioArtifactDescription: 'A graphic stakeholder interest map detailing school administration priorities, teacher concerns, student privacy needs, and parent expectations regarding grading apps.',
            instructorScript: 'Hello, investigators! Today we go behind the scenes of school governance. We are interviewing educators. Every time you submit an assignment online, you enter a database system. Let\'s find out how that system was chosen.',
            facilitationGuidance: '0-15m: Interview preparation and roles assignment. 15-60m: Stakeholder interview and note taking. 60-75m: Stakeholder map compilation.',
            classroomManagement: 'Establish clear group roles: lead interviewer, timekeeper, scribe, and synthesis compiler.',
            studentWorksheet: 'Interviewee Name & Role:\nSoftware Discussed:\nPrimary benefit to them:\nPrimary privacy concern:\nWho holds final decision power?:',
            expectedStudentResponses: 'Interviewee: Librarian. Software: E-book database. Benefit: Millions of books accessible. Concern: Publisher tracking search history. Decision: School district purchasing board.',
            interdisciplinaryConnections: ['Civic Education: Local school board power', 'Sociology: Stakeholder interests'],
            localAdaptation: 'If staff cannot visit the classroom, conduct mock interviews based on provided educator profile cards.'
          }
        ]
      },
      {
        id: 'u-m4',
        curriculumId: 'c-3',
        title: 'Unit 4: Public Data & Neighborhood Maps',
        description: 'Auditing smart city sensors and mapping local sensor locations. Format: Policy Laboratory.',
        order: 4,
        lessons: [
          {
            id: 'l-m4',
            unitId: 'u-m4',
            title: 'Auditing Automated Smart-City Sensors',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches smart city sensor inventory. Format: Policy Laboratory.',
            revisionHistory: [],
            tags: ['Smart City', 'Sensors', 'Public Space'],
            competencies: ['Understanding privacy and data', 'Understanding governance and accountability'],
            learningObjectives: {
              knowledge: ['Identify smart city sensor technologies used in public spaces.'],
              skills: ['Map physical location coordinates of public camera/microphone systems.'],
              judgment: ['Assess the balance between public safety monitoring and neighborhood surveillance risks.'],
              application: ['Construct a city sensor inventory list with public agency owners.'],
              reflection: ['Reflect on how public cameras change your sense of neighborhood space.']
            },
            targetAgeGroup: '11-13 years',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 3',
            keyConcepts: ['Smart City', 'Surveillance Sensor', 'Public Space Privacy', 'Agency Owner'],
            essentialQuestions: ['Who owns the data gathered in our public parks and streets?', 'How do smart city sensors impact community trust?'],
            vocabulary: [
              { word: 'Smart City', definition: 'An urban area that uses automated sensors to gather data to manage public services, assets, and traffic flow.' }
            ],
            instructionalExplanation: 'Cities install traffic counters, automated cameras, and acoustic sensors. While they optimize bus schedules and monitor safety, they also record resident movements without explicit consent.',
            discussionQuestions: ['Should city departments publish a public map of all street cameras?', 'Who gets to see the records collected by traffic sensors?'],
            interactiveActivities: [
              {
                title: 'Sensor Hunt and Mapping',
                instructions: 'Examine street images or walk the school block. Log cameras, license plate scanners, and smart utility meters. Map findings.',
                duration: '45 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Streetlight Camera Debate',
                description: 'A city upgraded streetlights with smart cameras to optimize energy use, but police later requested access to the feeds to search databases.',
                discussionPrompt: 'What guidelines should be passed to control which city departments get access to energy streetlight feeds?'
              }
            ],
            realWorldExamples: ['A city transit authority using automated passenger counters to alter bus schedules.'],
            debatePrompts: ['Should city councils require independent audits before purchasing smart grid tracking systems?'],
            reflectionQuestions: ['Where do you feel most private in your town, and why are there no sensors there?'],
            assessmentQuestions: [
              {
                question: 'Compile a local city sensor inventory list.',
                rubric: 'Check for: (1) Clear logging of sensor types. (2) Identification of public agency responsible for oversight.'
              }
            ],
            instructorGuidance: 'Ensure outdoor walks are supervised and follow school safety guidelines.',
            commonMisconceptions: ['Myth: All cameras are owned by the government. Fact: Many cameras in public spaces are private business security monitors or home doorbell cameras.'],
            accessibilityConsiderations: 'Provide digital mapping tools with keyboard shortcuts.',
            extensionActivities: ['Draft a sample city council resolution requiring public signage for all smart sensors.'],
            materialsRequired: ['Street maps', 'Red dot stickers', 'Log booklets'],
            supportingResources: ['ACLU community surveillance guides'],
            instructionalFormat: 'policy laboratories',
            portfolioArtifactName: 'City Sensor Inventory Report',
            portfolioArtifactDescription: 'A report detailing the locations, tech specifications, data collection parameters, and managing agencies of smart sensors identified near the school building.',
            instructorScript: 'Welcome back! Today we are urban planners. We are mapping the invisible sensors in our streets. When you walk to school, you pass devices that count, capture, and record. Let\'s map them to make sure our community stays informed.',
            facilitationGuidance: '0-15m: Explain smart city sensor types. 15-55m: Classroom/schoolblock sensor search and log. 55-75m: Compilation of the inventory report.',
            classroomManagement: 'Coordinate groups to cover specific quadrants of the map to prevent overlapping datasets.',
            studentWorksheet: 'Sensor Location (Intersection):\nSensor Type (Camera/Microphone/Meter):\nData Gathered:\nGoverning Agency (Police/Transit/Energy):\nPublic Signage Present? (Y/N):',
            expectedStudentResponses: 'Location: 5th & Main. Type: License plate reader camera. Data: Car plates and timestamps. Agency: Police Department. Signage: No.',
            interdisciplinaryConnections: ['Geography: Map reading and coordinates', 'Government: City department functions'],
            localAdaptation: 'If walking is not possible, use online street views of local intersections.'
          }
        ]
      },
      {
        id: 'u-m5',
        curriculumId: 'c-3',
        title: 'Unit 5: Algorithmic Trust & Local Businesses',
        description: 'Evaluating customer review feedback loops and local algorithm management. Format: Consultation Exercise.',
        order: 5,
        lessons: [
          {
            id: 'l-m5',
            unitId: 'u-m5',
            title: 'Evaluating Customer Feedback AI',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches business rating algorithms. Format: Consultation Exercise.',
            revisionHistory: [],
            tags: ['Local Business', 'Rating Algorithms', 'Feedback Loops'],
            competencies: ['Understanding AI systems', 'Communicating about technology responsibly'],
            learningObjectives: {
              knowledge: ['Explain how online business rating filters prioritize customer reviews.'],
              skills: ['Audit reviews to identify automated filtering patterns.'],
              judgment: ['Assess the impact of review filters on family-owned small businesses.'],
              application: ['Draft a Small Business Governance Card for customer review handling.'],
              reflection: ['Reflect on how your purchasing choices are guided by online star ratings.']
            },
            targetAgeGroup: '11-13 years',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 4',
            keyConcepts: ['Review Filter', 'Star Rating Loop', 'Small Business Impact', 'Consumer Trust'],
            essentialQuestions: ['How do review filters decide which customer reviews to display first?', 'What happens to a local bakery when rating algorithms filter positive feedback?'],
            vocabulary: [
              { word: 'Review Filter', definition: 'An algorithm used by platforms like Yelp or Google Maps to hide reviews flagged as spam or untrustworthy.' }
            ],
            instructionalExplanation: 'Local businesses depend on star ratings. Platforms use automated spam filters to hide fake reviews, but these filters can block real reviews, impacting small business revenues.',
            discussionQuestions: ['How do you choose which restaurant to visit online?', 'Why might a review filter block a real review?'],
            interactiveActivities: [
              {
                title: 'Review Audit Simulation',
                instructions: 'Read 15 mock customer reviews for a local bakery. Identify patterns and apply review filtering criteria. Compare outputs.',
                duration: '45 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Bakery Rating Crisis',
                description: 'A local bakery had 15 positive customer reviews hidden by a platform filter because they were written by new users, lowering its star average.',
                discussionPrompt: 'How can small business owners advocate for audit access to see why reviews are filtered?'
              }
            ],
            realWorldExamples: ['A mapping app highlighting a pizza restaurant because of a high review count.'],
            debatePrompts: ['Should rating platforms reveal the exact rules of their spam filters?'],
            reflectionQuestions: ['How often do you write reviews, and how do you make sure your feedback is helpful?'],
            assessmentQuestions: [
              {
                question: 'Submit a Governance Card for small business review management.',
                rubric: 'Check for: (1) Clear strategies for review verification. (2) Policy standards for platform communications.'
              }
            ],
            instructorGuidance: 'Focus the exercise on economic impacts and customer community dynamics.',
            commonMisconceptions: ['Myth: All online reviews are displayed chronologically. Fact: Platforms prioritize reviews based on user account histories and filter parameters.'],
            accessibilityConsiderations: 'Provide text-to-speech support for reviewing mock posts.',
            extensionActivities: ['Interview a local business owner about how online reviews impact their daily sales.'],
            materialsRequired: ['Mock review logs', 'Governance card templates'],
            supportingResources: ['Small business technology guides'],
            instructionalFormat: 'consultation exercises',
            portfolioArtifactName: 'Small Business Governance Card',
            portfolioArtifactDescription: 'A governance card designed for a local business outlining guidelines for review verification, responding to negative comments, and requesting algorithmic review updates.',
            instructorScript: 'Welcome back! Today we are business consultants. We are helping local shops manage the algorithms that decide their survival. A change in a star rating can double or halve customer visits. Let\'s learn how to guide them.',
            facilitationGuidance: '0-15m: Core instruction on review algorithm loops. 15-60m: Review auditing workshop. 60-75m: Governance card development.',
            classroomManagement: 'Encourage team collaboration, ensuring roles are balanced between analysts and communicators.',
            studentWorksheet: 'Bakery Name:\nReviews Analyzed:\nReal Reviews Filtered:\nReasons for Filtering:\nOur Recommendation to Owner:',
            expectedStudentResponses: 'Bakery: Main Street Muffins. Reviews: 15. Filtered: 5. Reasons: Users had new profiles with no photo. Recommendation: Encourage regular local guides to review.',
            interdisciplinaryConnections: ['Economics: Local market dynamics', 'English: Analyzing persuasive reviews'],
            localAdaptation: 'Audit actual local businesses in your town (using public pages).'
          }
        ]
      },
      {
        id: 'u-m6',
        curriculumId: 'c-3',
        title: 'Unit 6: Presenting Findings to Local Leaders',
        description: 'Presenting local audits, sensor maps, and small business recommendations to city councils. Format: Public Presentation.',
        order: 6,
        lessons: [
          {
            id: 'l-m6',
            unitId: 'u-m6',
            title: 'Drafting the Student AI Audit Report',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Culminates middle school community lab track. Format: Public Presentation.',
            revisionHistory: [],
            tags: ['Presentation', 'Civic Action', 'Local Leaders'],
            competencies: ['Communicating about technology responsibly', 'Participating in informed public discussion', 'Understanding governance and accountability'],
            learningObjectives: {
              knowledge: ['Explain community AI auditing concepts to public officials.'],
              skills: ['Present key findings from sensor maps and business feedback audits.'],
              judgment: ['Weigh community concerns against city department resource limits.'],
              application: ['Compile local audit data into a presentation deck.'],
              reflection: ['Reflect on how presenting data builds civic power.']
            },
            targetAgeGroup: '11-13 years',
            estimatedDuration: '75 minutes',
            requiredPriorKnowledge: 'Lesson 5',
            keyConcepts: ['Civic Presentation', 'Auditing Report', 'Public Agency Consultation', 'Student Leadership'],
            essentialQuestions: ['How can students present data to influence local public decisions?', 'What has our lab discovered about local AI governance needs?'],
            vocabulary: [
              { word: 'Civic Presentation', definition: 'The act of presenting community research findings and recommendations to public officials or local boards.' }
            ],
            instructionalExplanation: 'Democratic governance relies on public participation. Presenting research reports to school boards or city councils ensures public systems remain transparent and accountable.',
            discussionQuestions: ['How would you prepare to present to your city council?', 'What makes a presentation slide persuasive?'],
            interactiveActivities: [
              {
                title: 'Mock City Council Presentation Prep',
                instructions: 'Prepare slides in groups. Deliver a 3-minute presentation to classmates acting as city council members. Answer audit questions.',
                duration: '45 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Student Surveillance Audit in Boston',
                description: 'Middle school students audited surveillance cameras in Boston parks, presenting their map to city councilors and securing camera notifications.',
                discussionPrompt: 'Why did the student map persuade city leaders to change public streetlight signage policies?'
              }
            ],
            realWorldExamples: ['A local environment group presenting noise sensor mappings to city planning departments.'],
            debatePrompts: ['Should schools have a standing student advisory seat on technology procurement boards?'],
            reflectionQuestions: ['How has your view of community technology changed since starting this audit lab?'],
            assessmentQuestions: [
              {
                question: 'Present your group audit slide deck.',
                rubric: 'Check for: (1) Technical clarity of recommendation. (2) Evidence from local sensor and business audits.'
              }
            ],
            instructorGuidance: 'Guide students to keep presentations concise, objective, and solution-focused.',
            commonMisconceptions: ['Myth: Local governments only listen to adults. Fact: Local city councils frequently invite student researchers to share data on community issues.'],
            accessibilityConsiderations: 'Allow slide presentation slides to have text transcripts or video recordings.',
            extensionActivities: ['Submit your final audit report copy to the local community board or library archive.'],
            materialsRequired: ['Presentation cards', 'Mock micro-phones', 'Evaluation rubrics'],
            supportingResources: ['TruthInTech Civic Presentation Guide'],
            instructionalFormat: 'public presentations',
            portfolioArtifactName: 'Local Agency Presentation Deck',
            portfolioArtifactDescription: 'A presentation deck detailing findings from school app, smart sensor, and small business reviews, accompanied by student recommendations for local transparency policies.',
            instructorScript: 'Welcome, civic analysts! Today we present our findings. You have gathered evidence, mapped local systems, and consulted small businesses. Now, we present this data. Let\'s step up to the podium!',
            facilitationGuidance: '0-15m: Presentation rules and order. 15-60m: Group presentation simulation. 60-75m: Closing certification ceremony.',
            classroomManagement: 'Coordinate presentation timing, ensuring all groups have equal slide presentation duration.',
            studentWorksheet: 'Presentation Title:\nTarget Audience (City Councilor/School Board):\nPrimary evidence shared:\nPrimary recommendation proposed:',
            expectedStudentResponses: 'Title: Audit of Main Street Cameras. Audience: City Councilor. Evidence: 12 street cameras mapped with no signage. Recommendation: Pass streetlight camera notice laws.',
            interdisciplinaryConnections: ['Civic Leadership: Local administration', 'Language Arts: Public speaking skills'],
            localAdaptation: 'Invite local community representatives or school board members to view the mock presentation.'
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
        title: 'Unit 1: Automated Governance in Schools',
        description: 'Analyzing Automated Decision Systems in education. Culminates in an executive summary and policy proposal.',
        order: 1,
        lessons: [
          {
            id: 'l-h1',
            unitId: 'u-h1',
            title: 'School Board Policy Simulation: Essay-Grading AI',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on educational software. Format: Stakeholder Simulation.',
            revisionHistory: [],
            tags: ['School Policy', 'Automated Decision Systems', 'Accountability'],
            competencies: ['Understanding governance and accountability', 'Reasoning about ethical tradeoffs', 'Understanding privacy and data'],
            learningObjectives: {
              knowledge: ['Define Automated Decision Systems (ADS) and their application in education.', 'Analyze the legal obligations of public schools.'],
              skills: ['Draft a formal executive summary evaluating grading policy.', 'Conduct a stakeholder interest analysis.'],
              judgment: ['Evaluate the tradeoffs between administrative speed and individual human appeal rights.'],
              application: ['Design a school board policy brief incorporating data safeguards.'],
              reflection: ['Reflect on the value of human teacher feedback compared to automated scores.']
            },
            targetAgeGroup: '14-18 years',
            difficulty: 'Advanced',
            format: 'Seminar',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Basic school board operations.',
            keyConcepts: ['Automated Decision System', 'Algorithmic Transparency', 'Stakeholder Analysis', 'Appeal Right'],
            essentialQuestions: ['What happens when algorithms evaluate student academic performance?', 'What safeguards ensure school software remains accountable?'],
            vocabulary: [
              { word: 'Automated Decision System', definition: 'A system that uses data and algorithms to make or assist in decisions affecting individuals.' },
              { word: 'Algorithmic Transparency', definition: 'The principle that the rules and training data of an automated system must be open to inspection.' }
            ],
            instructionalExplanation: 'School boards increasingly adopt Automated Decision Systems to grade student essays and schedule classes. Opaqueness in these tools can deny students their right to appeal.',
            discussionQuestions: ['How would you balance speed with student rights to detailed feedback?', 'Should school districts purchase proprietary grading tools?'],
            interactiveActivities: [
              {
                title: 'School Board Simulation Lab',
                instructions: 'Assume roles as school board members, parents, and student advocates. Debate a proposal to purchase an automated grading platform.',
                duration: '40 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The UK A-Level Grading Controversy (2020)',
                description: 'During the pandemic, the UK government used an algorithm to estimate grades, disproportionately downgrading students from lower-income schools.',
                discussionPrompt: 'How did the algorithm create systemic inequity, and what does this teach us about historical data prediction?'
              }
            ],
            realWorldExamples: ['State standardized exams utilizing AI software to screen and grade written responses.'],
            debatePrompts: ['Should school districts be barred from purchasing grading tools that do not permit code inspection?'],
            reflectionQuestions: ['How does knowing your work is graded by a computer change your writing style?'],
            bottomlessSoupBowl: 'A bottomless soup bowl experiment showed that people ate 73% more soup without realizing it because they lacked a stopping cue.',
            assessmentQuestions: [
              {
                question: 'Submit a policy brief for the school board regarding grading algorithms.',
                rubric: 'Check for: (1) Professional executive summary. (2) Core policy recommendations.'
              }
            ],
            instructorGuidance: 'Encourage students to frame arguments using policy terminology rather than emotional language.',
            commonMisconceptions: ['Myth: Computer grading is always more objective. Fact: Grading software learns and repeats human training biases.'],
            accessibilityConsiderations: 'Provide structured templates for the policy brief.',
            extensionActivities: ['Obtain and review your school district\'s current software procurement guidelines.'],
            materialsRequired: ['Simulation scenario briefs', 'Executive summary writing guides'],
            supportingResources: ['Reports on the 2020 UK A-Level algorithm controversy'],
            instructionalFormat: 'stakeholder simulations',
            portfolioArtifactName: 'School Board Executive Summary',
            portfolioArtifactDescription: 'A professional executive summary and policy proposal evaluating the implementation of AI grading tools, proposing human-in-the-loop review and appeal guidelines.',
            instructorScript: 'Welcome, advocates! Today we step into the school board chamber. Educational publishers are selling software that promises to grade essays in seconds. But what happens to the nuance of your writing? Let\'s debate.',
            facilitationGuidance: '0-20m: Lecture on grading algorithms. 20-60m: School board simulation. 60-90m: Policy brief drafting.',
            classroomManagement: 'Assign clear roles (board member, parent, teacher) and enforce formal debate protocols.',
            studentWorksheet: 'Role Assigned:\nPrimary concern with AI grading:\nProposed policy amendment:\nOutcome of board vote:',
            expectedStudentResponses: 'Role: Parent representative. Concern: System cannot explain why a student received a lower grade. Amendment: Mandate teacher review of all scores below B.',
            interdisciplinaryConnections: ['Language Arts: Persuasive writing', 'Government: Board dynamics'],
            localAdaptation: 'Adapt the simulation scenario to match the local school district\'s grading policies.'
          }
        ]
      },
      {
        id: 'u-h2',
        curriculumId: 'c-1',
        title: 'Unit 2: Municipal Surveillance & Civil Liberties',
        description: 'Auditing municipal surveillance ordinances. Format: Mock Legislative Hearing.',
        order: 2,
        lessons: [
          {
            id: 'l-h2',
            unitId: 'u-h2',
            title: 'Evaluating Municipal Surveillance Ordinances',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Teaches mock hearing. Format: Mock Legislative Hearing.',
            revisionHistory: [],
            tags: ['Surveillance', 'Civil Liberties', 'Ordinance Review'],
            competencies: ['Understanding governance and accountability', 'Recognizing bias and limitations'],
            learningObjectives: {
              knowledge: ['Describe how municipal surveillance regulations govern public tracking tools.'],
              skills: ['Audit municipal surveillance ordinances to find gaps.'],
              judgment: ['Assess balance between street security and personal privacy.'],
              application: ['Draft specific line edits to improve surveillance ordinances.'],
              reflection: ['Reflect on how public tracking tools change neighborhood safety.']
            },
            targetAgeGroup: '14-18 years',
            estimatedDuration: '90 minutes',
            requiredPriorKnowledge: 'Lesson 1',
            keyConcepts: ['Surveillance Ordinance', 'Public Oversight', 'Data Retention', 'Civil Liberty'],
            essentialQuestions: ['How can city councils regulate police use of facial tracking?', 'What checks should govern municipal software procurement?'],
            vocabulary: [
              { word: 'Surveillance Ordinance', definition: 'A city law that regulates how local departments can purchase and use surveillance tools.' }
            ],
            instructionalExplanation: 'Municipal surveillance ordinances establish guidelines for public technologies, requiring city council hearings, audits, and data retention boundaries.',
            discussionQuestions: ['Should city departments publish a list of all surveillance tools?'],
            interactiveActivities: [
              {
                title: 'Surveillance Ordinance Mock Hearing',
                instructions: 'Simulate a city council hearing debating surveillance updates. Testify as legal counsels, civil rights advocates, and police officials.',
                duration: '45 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Seattle Surveillance Ordinance',
                description: 'Seattle passed a surveillance ordinance requiring department audits, but transparency advocates noted compliance gaps.',
                discussionPrompt: 'What penalties should be included in an ordinance to ensure city departments submit audits on time?'
              }
            ],
            realWorldExamples: ['Oakland city council holding public comment hearings on police drone regulations.'],
            debatePrompts: ['Should city councils completely ban facial tracking in public areas?'],
            reflectionQuestions: ['How does camera presence on public transport change your sense of ease?'],
            assessmentQuestions: [
              {
                question: 'Submit line-by-line amendments to a mock surveillance ordinance.',
                rubric: 'Check for: (1) Specific line references. (2) Strong rationale for audit updates.'
              }
            ],
            instructorGuidance: 'Guide students to focus on statutory text and city council procedures.',
            commonMisconceptions: ['Myth: Federal agencies manage all cameras. Fact: Municipal agencies manage most local street cameras.'],
            accessibilityConsiderations: 'Provide side-by-side legal text translations.',
            extensionActivities: ['Check if your local city has a surveillance transparency ordinance.'],
            materialsRequired: ['Mock ordinance texts', 'Testimony cards'],
            supportingResources: ['ACLU municipal policy tools'],
            instructionalFormat: 'mock legislative hearings',
            portfolioArtifactName: 'Ordinance Critique Brief',
            portfolioArtifactDescription: 'A formal critique brief analyzing a municipal surveillance ordinance draft, offering specific statutory amendments to establish public oversight and audit mandates.',
            instructorScript: 'Welcome, council members and public speakers. Today we convene a mock hearing on the City Surveillance Ordinance. We are evaluating rules that dictate when and how local police can track license plates. Let\'s hear the testimonies.',
            facilitationGuidance: '0-20m: Core lecture on local municipal code. 20-70m: Mock legislative hearing. 70-90m: Ordinance critique drafting.',
            classroomManagement: 'Coordinate testimonies strictly, keeping a speaker clock of 2 minutes to mirror local council hearings.',
            studentWorksheet: 'Speaker Role:\nArgument for/against ordinance:\nSpecific code section challenged:\nProposed amendment:',
            expectedStudentResponses: 'Speaker Role: ACLU Advocate. Argument: Section 4 lacks independent audits. Challenge: Section 4, line 12. Amendment: Mandate yearly third-party auditing.',
            interdisciplinaryConnections: ['Civic Education: Municipal law', 'English: Argumentation'],
            localAdaptation: 'Use the surveillance ordinance draft of your closest metropolitan city.'
          }
        ]
      }
    ]
  },
  {
    id: 'c-2',
    programId: 'p-1',
    name: 'The Algorithmic Justice & Governance Clinic (University)',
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
        title: 'Unit 1: High-Stakes Hiring Audits & Federal Accountability',
        description: 'Analyzing regulatory architectures, federal accountability, and hiring audits. Culminates in a legislative policy brief.',
        order: 1,
        lessons: [
          {
            id: 'l-u1',
            unitId: 'u-u1',
            title: 'Auditing Automated Hiring Tools under the Algorithmic Accountability Act',
            order: 1,
            version: '1.0.0',
            status: 'approved',
            internalNotes: 'Focuses on federal policy. Format: Regulatory Evaluation.',
            revisionHistory: [],
            tags: ['Federal Policy', 'Hiring Algorithms', 'Independent Audits'],
            competencies: ['Understanding governance and accountability', 'Recognizing bias and limitations', 'Reasoning about ethical tradeoffs'],
            learningObjectives: {
              knowledge: ['Analyze the federal regulatory landscape for Automated Decision Systems, focusing on the proposed Algorithmic Accountability Act.', 'Explain the statutory requirements for independent third-party audits.'],
              skills: ['Draft a professional, evidence-based 2-page Legislative Policy Brief.', 'Design a hiring software audit protocol.'],
              judgment: ['Critique the balance between commercial trade secrets and regulatory oversight.', 'Assess how proxy variables hide discrimination.'],
              application: ['Formulate a risk classification matrix for automated hiring screening tools.'],
              reflection: ['Reflect on the ethical implications of using automated scoring models to determine employment access.']
            },
            targetAgeGroup: '18-22 years',
            estimatedDuration: '120 minutes',
            requiredPriorKnowledge: 'Familiarity with employment non-discrimination law (Title VII) and basic regression statistics.',
            keyConcepts: ['Algorithmic Accountability Act', 'Third-Party Audit', 'Title VII Compliance', 'Proxy Variable', 'Disparate Impact'],
            essentialQuestions: ['How should federal policy regulate automated hiring tools to protect applicant rights?', 'Why is proprietary opacity an obstacle to regulatory compliance?'],
            vocabulary: [
              { word: 'Algorithmic Accountability Act', definition: 'Proposed federal legislation requiring corporations to perform impact assessments and independent audits of high-risk automated decision systems.' },
              { word: 'Disparate Impact', definition: 'A legal doctrine under Title VII where an employer practice disproportionately screens out protected groups, unless business necessity is proven.' },
              { word: 'Proxy Variable', definition: 'An seemingly neutral data point that correlates strongly with a protected status, leading to indirect discrimination.' }
            ],
            instructionalExplanation: 'Corporations increasingly rely on Automated Hiring Systems (AHS) to parse resumes and grade webcam interviews. Civil rights audits documented instances where screening tools penalized resumes containing the word "women\'s" because they were trained on historical male-dominated hiring records. Under Title VII, systems producing disparate impact are illegal unless consistent with business necessity, which is difficult to verify due to trade secret claims. The proposed federal Algorithmic Accountability Act mandates third-party audits to evaluate bias.',
            discussionQuestions: ['How does an algorithm\'s use of proxy variables challenge Title VII non-discrimination laws?', 'Should hiring algorithm audits be public?'],
            interactiveActivities: [
              {
                title: 'Regulatory Drafting Workshop',
                instructions: 'Review the text of the proposed Algorithmic Accountability Act or a local equivalent (e.g. New York City Local Law 144). Draft specific amendments defining high-risk systems, disparate impact thresholds, and non-compliance penalties.',
                duration: '50 minutes'
              }
            ],
            caseStudies: [
              {
                title: 'The Amazon Automated Resume Bias (2018)',
                description: 'Amazon engineers built an algorithm to rate applicants. The model was trained on resumes submitted over a 10-year period. Because the tech industry was male-dominated, the model taught itself that male candidates were preferred, penalizing resume words associated with women.',
                discussionPrompt: 'How did historical hiring patterns warp the training database, and what metrics should developers monitor to detect bias?'
              }
            ],
            realWorldExamples: ['Video interview tools tracking candidate facial movements and vocal tones to predict corporate fit.'],
            debatePrompts: ['Should candidates have a legal right to bypass AI resume screening and request an initial manual review?'],
            reflectionQuestions: ['How does automated screening affect the diversity of workplaces and the way candidates format their profiles?'],
            assessmentQuestions: [
              {
                question: 'Submit a two-page legislative policy brief.',
                rubric: 'Evaluate student briefs against graduate-level public policy standards: (1) Concise executive summary. (2) Analytical critique of audit standards. (3) Concrete recommendations.'
              }
            ],
            instructorGuidance: 'Structure the lesson as a professional consulting clinic. Students should write in an objective, analytical policy tone.',
            commonMisconceptions: ['Myth: Standard statistical audits automatically eliminate bias. Fact: Audits only measure disparities against predefined targets; they cannot evaluate the underlying justice of the criteria.'],
            accessibilityConsiderations: 'Ensure all regulatory texts are screen-reader accessible.',
            extensionActivities: ['Obtain a public audit report from an employer currently using automated tools and evaluate whether it satisfies compliance.'],
            materialsRequired: ['Federal AAA bill draft excerpts', 'NYC LL144 audit guidelines'],
            supportingResources: ['Congressional Research Service policy summaries'],
            instructionalFormat: 'policy laboratories',
            portfolioArtifactName: 'Two-Page Legislative Policy Brief',
            portfolioArtifactDescription: 'A formal legislative policy brief evaluating NYC LL144 or the federal Algorithmic Accountability Act, offering recommendations for third-party auditing standards, penalty adjustments, and applicant disclosure rights.',
            instructorScript: 'Welcome, colleagues. Today we act as policy advisors to the Senate Commerce Committee. We are evaluating draft text for the Algorithmic Accountability Act. The core tension is between proprietary trade secrets and civil rights transparency. Let\'s outline the statutory balance.',
            facilitationGuidance: '0-30m: Briefing on Title VII and algorithmic disparate impact. 30-80m: Draft amendment workshop. 80-110m: Policy brief structure and writing clinic. 110-120m: Peer debrief.',
            classroomManagement: 'Organize students into pairs representing corporate compliance officers and civil rights attorneys to model real-world regulatory negotiations.',
            studentWorksheet: 'Statutory Section Checked:\nProposed Amendment Text:\nLegal rationale under Title VII:\nFiscal impact on vendor compliance:',
            expectedStudentResponses: 'Statutory Section: Section 4(b). Proposed Amendment: Mandate public registry of all audit outcomes. Legal Rationale: Under Title VII, claimants cannot identify disparate impact without audit access. Fiscal Impact: Low operational cost for registry maintenance, but high legal scrutiny on vendors.',
            interdisciplinaryConnections: ['Administrative Law: Regulatory enforcement', 'Statistics: Disparity ratios and sample sizes'],
            localAdaptation: 'If in New York, focus specifically on NYC Local Law 144 compliance data.'
          }
        ]
      }
    ]
  }
];
