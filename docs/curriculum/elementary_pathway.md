# Rebuilt TruthInTech Curriculum: Elementary School Pathway (Grades 3–5)

**Theme:** Algorithmic Curiosity & Everyday Observation

---

## Lesson 1: Mapping Smart Helpers in Our School

### 1. Complete Instructor Overview

*   **Purpose:** This lesson guides students to identify automated sensors and systems in their daily school environment. By mapping how simple machines (like motion lights, thermostats, and smart speakers) operate on rules, students learn that technology does not act on its own accord, but rather executes human design.
*   **Educational Philosophy:** Constructivist learning. Students build understanding by physically observing their environment, identifying concrete instances of automation, and translating those observations into logical diagrams.
*   **Why This Lesson Exists:** Children are surrounded by technology that behaves like "magic." This lesson demystifies automation by showing that all smart helpers run on logical step-by-step instructions written by humans.
*   **Connection to Previous Lesson:** This is the introductory lesson of the elementary pathway. It establishes the baseline definitions of input, rules, and output.
*   **Connection to Future Lesson:** This lesson leads into Lesson 2 (Training Classifiers), where students transition from rule-based systems to example-based machine learning systems.
*   **Expected Instructor Preparation:** Inspect the classroom and surrounding school corridors to ensure that at least three automated helpers (e.g., motion-activated lights, water fountains, card readers, or digital screens) are functional and accessible for student observation.
*   **Common Classroom Challenges:** Students may associate "smart" devices with actual human thought. The instructor must redirect anthropomorphic claims (e.g., "The speaker wants to play music") to technical execution (e.g., "The speaker follows a code that matches sound patterns to music files").
*   **Learning Science Rationale:** Concrete-Representational-Abstract (CRA) instructional model. Students start with a concrete physical object (a sensor), create a representational drawing (a flow map), and write abstract logic rules (if/then statements).

---

### 2. Complete Instructor Script

**Instructor:** "Welcome, Class! Today, we are going to become technology detectives. Look around this classroom. It looks quiet, doesn't it? But hidden in the walls, the ceiling, and on the desks are smart helpers. When you walk into the school library and the lights turn on by themselves, is there a tiny ghost sitting on top of the ceiling switch flipping it? What do you think?"

**Anticipated Student Response:** "No! It's a sensor! It sees you!"

**Instructor:** "A sensor! Exactly. But how does a sensor know what to do? Does a light bulb have a brain? Can a light bulb think, 'Oh, look, there is Sarah, let me turn on for her'?"

**Anticipated Student Response:** "No, it just reacts when someone walks past it."

**Instructor:** "Exactly. It doesn't have a brain. It is following a list of instructions. We call this list of instructions an **algorithm**. Say it with me: Al-go-rith-m."

**Class:** "Al-go-rith-m!"

**Instructor:** "Excellent. An algorithm is just a list of step-by-step rules written by a human designer to tell a computer how to complete a job. Today, we are going to write the rules for our own school sensors. Let's look at a water fountain. If you place your hands under it, the water starts. If you pull your hands away, the water stops. What is the input? What is the trigger that the sensor feels?"

**Anticipated Student Response:** "Your hands being in front of it!"

**Instructor:** "Yes! The input is the sensor feeling your hands. Now, what is the action or output that the fountain does?"

**Anticipated Student Response:** "It squirts water!"

**Instructor:** "Right! The output is turning on the water. And what is the rule that connects the input to the output? Let's write it in our detective logs: 'IF the sensor sees hands, THEN turn on the water. IF the sensor does NOT see hands, THEN turn off the water.' Let's practice drawing this flow map."

---

### 3. Student Reading: Textbook Chapter

#### The Secret Life of Smart Helpers
Have you ever noticed that the world around you is full of "smart" machines? When you step near a grocery store door, it slides open. When you wave your hands under a faucet in the bathroom, water pours out. When a parent says "Hey Google" or "Hey Siri" to a cylinder on the counter, it starts playing your favorite song. 

These smart helpers look like they are playing magic tricks. But if you open them up, you will not find any magic wands, ghosts, or tiny robots. Instead, you will find two main things: **sensors** and **algorithms**.

```
+------------------+       +-------------------+       +-------------------+
|  INPUT (Sensor)  | ----> |  ALGORITHM (Rule) | ----> |  OUTPUT (Action)  |
|  Motion detected |       |  IF motion, THEN  |       |  Turn light ON    |
+------------------+       +-------------------+       +-------------------+
```

#### What is a Sensor?
A sensor is a tool that acts like a machine’s eyes, ears, or skin. It gathers information from the physical world. This information is called **input**.
*   **Motion Sensors:** Feel when a person walks past.
*   **Microphone Sensors:** Hear when a person speaks a command.
*   **Temperature Sensors:** Feel when a room gets too hot or too cold.

#### What is an Algorithm?
A sensor by itself cannot do anything. It needs to know the rules. An **algorithm** is a step-by-step list of instructions written by a human programmer. The programmer types these rules into the machine's computer chip. These rules are usually written as "IF/THEN" statements:
*   *IF* a hand is under the faucet, *THEN* turn on the water.
*   *IF* the room temperature falls below 68 degrees, *THEN* turn on the heater.

#### Case Study: The Automatic School Light
Let us look at a real-world case: the lighting system in the library of Oakwood Elementary School. In 2024, the school installed motion-sensor lights to save electricity. 

The system has a motion sensor pointing at the doorway. When a student walks in, the sensor sends a signal (input) to the light controller. The controller runs the algorithm:
1.  *Rule 1:* IF motion is detected, THEN turn on the lights.
2.  *Rule 2:* IF no motion is detected for 10 minutes, THEN turn off the lights.

One afternoon, a student named Leo sat completely still in a corner reading a book. Suddenly, the library went completely dark! Why did the lights turn off? The sensor did not see Leo because he was not moving. The algorithm executed Rule 2. Leo had to wave his arms to trigger the sensor again.

This shows us that machines do not understand what we are doing—they only follow the rules exactly as written by their human designers.

---

### 4. Visual Learning Components

*   **Infographic: Input-Logic-Output Pathway**
    *   *Visual Structure:* A horizontal flow chart with three distinct cards.
    *   *Card 1 (Input):* Drawing of a motion detector sensor glowing blue. Label: "INPUT: Sensor detects movement in the library."
    *   *Card 2 (Logic):* Drawing of a computer tablet with a line of code: `if (movement === true) { lights.on() }`. Label: "ALGORITHM: Human programmer's rules are evaluated."
    *   *Card 3 (Output):* Drawing of a yellow ceiling light bulb shining. Label: "OUTPUT: Action is executed."
*   **Flowchart: The Automated Water Faucet**
    *   *Visual Structure:* A vertical decision tree.
    *   *Node 1 (Start):* "Sensor Checks for Hands."
    *   *Node 2 (Decision Diamond):* "Are hands detected?"
    *   *Arrow 'Yes':* Points to "Action: Open Water Valve." -> Loop back to start.
    *   *Arrow 'No':* Points to "Action: Close Water Valve." -> Loop back to start.

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Smart Classroom Designer"**
    *   *Platform Functionality:* A drag-and-drop playground.
    *   *User Interaction:* Students are presented with an empty classroom layout. On the left sidebar, they have sensors (Motion Sensor, Temperature Probe, Light Sensor) and output devices (Heater, Light Bulb, Window Blinds).
    *   *Core Action:* Students drag a sensor and an output device into the classroom, then double-click the connection line to write the rule using a visual dropdown interface: `[IF] [Motion Sensor] [Detects Movement] [THEN] [Light Bulb] [Turn On]`.
    *   *Simulated Event:* Once the system is wired, the student clicks "Simulate Day." A virtual student walks into the room, causing the configured device to activate. If the student configures conflicting rules (e.g., IF temperature is high, turn on heater), the simulation alerts them with an warning notice: "Logic Conflict Detected!"

---

### 6. Real Case Study

*   **Case Title:** YouTube Kids Content Moderation Filters (2017)
*   **Background:** YouTube Kids was launched as a safe version of the video platform for children under 13, relying on automated filtering algorithms to screen out adult content.
*   **Timeline:**
    *   *2015:* YouTube Kids platform launched.
    *   *2017:* Parents and news outlets report that disturbing and inappropriate videos are bypassing the filters and appearing in children's feeds.
    *   *2018:* YouTube hires thousands of human review moderators to check videos alongside the algorithms.
*   **Stakeholders:** Children, parents, YouTube developers, independent creators.
*   **Decision Points:** YouTube chose to rely almost entirely on automated algorithms to categorize and screen millions of videos because hiring human reviewers for every video was too expensive.
*   **What Happened:** The automated filtering algorithms checked video tags and basic shapes, but bad actors bypassed them by placing popular cartoon characters (like Peppa Pig) in inappropriate scenarios, which the algorithms could not parse.
*   **Consequences:** Children viewed disturbing content, leading to public backlash, advertiser boycotts, and a restructuring where YouTube combined automated filtering with mandatory human verification.
*   **Discussion & Reflection Questions:**
    1.  Why did YouTube trust the algorithm to sort all the videos?
    2.  What are the limitations of a machine trying to understand if a cartoon video is funny or scary?
*   **Sources for Instructors:** FTC enforcement reports regarding COPPA and YouTube Kids algorithms (2019).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Students often believe that smart speakers "know" their names and identity. Clarify that the speaker stores an audio profile mapping voice wave patterns to a database query string, not human familiarity.
*   **Differentiation & Accommodations:**
    *   *ELL Support:* Provide visual vocabulary cards with photos matching terms (e.g., photo of a motion light sensor matching the term "Sensor").
    *   *Special Education:* Provide physical block representations of input and output connectors for tactile learners.
*   **Suggested Pacing:**
    *   *00-15m:* Introduction, script setup, and baseline vocabulary.
    *   *15-30m:* Chapter textbook reading and discussion.
    *   *30-50m:* Interactive simulator play ("Smart Classroom Designer").
    *   *50-60m:* Reflection and portfolio mapping assignment.

---

### 8. Assessment

*   **Multiple Choice:**
    1. What is an algorithm?
       *   (A) A battery that powers a smartphone.
       *   *(B) A step-by-step list of rules written by humans.*
       *   (C) A robot that can think on its own.
*   **Short Response:** Describe the input, rule, and output for a motion-activated hallway light.
*   **Scenario Analysis:** If a room thermostat sensor breaks down and always reads the temperature as 100 degrees, what will the heater algorithm (IF temperature is below 68, THEN turn on heater) do? Explain your answer.
*   **Rubric:**
    *   *Mastery Criteria:* Student correctly identifies that inputs are physical triggers, rules are human-designed logic, and outputs are machine actions.

---

### 9. Portfolio Project: The Smart Helper Flow Map

*   **Objective:** Students identify an automated system in their own home or school corridors, log its behaviors, and draw a formal input-rule-output flow map.
*   **Format:** A structured worksheet with:
    1.  Name of device.
    2.  Input trigger (what does the sensor detect?).
    3.  Written rule (written in IF/THEN format).
    4.  Output action (what does the device do?).
*   **Significance:** This artifact becomes the first entry in the student's portfolio, proving their capability to identify and diagram automation.

---

### 10. Cross-Curricular Connections

*   **Computer Science:** Logical pathways and boolean logic (if/then statements).
*   **Social Studies:** Community infrastructure and public works (how city traffic lights are coordinated).
*   **Language Arts:** Writing clear directions and descriptive step-by-step instructions.

---
---

## Lesson 2: Training a Friendly Classifier

### 1. Complete Instructor Overview

*   **Purpose:** Introduce students to machine learning. Instead of writing fixed rules, programmers train computers using examples. Students learn how data variety prevents classification errors.
*   **Educational Philosophy:** Experiential inquiry. Students observe how algorithms learn patterns from user-contributed training libraries, identify bias in skewed datasets, and actively fix errors by contributing diverse data.
*   **Why This Lesson Exists:** Most AI systems children interact with (such as facial recognition, predictive text, and image search) do not use hard-coded rules; they are machine learning models. Understanding training data is key to identifying algorithmic bias.
*   **Connection to Previous Lesson:** Moves from Lesson 1's fixed rule-based algorithms to example-based classifiers.
*   **Connection to Future Lesson:** Leads to Lesson 3 (Recommendation Rules), which explores how these classification models are prioritized in feed recommendations.
*   **Learning Science Rationale:** Inquiry-based dataset auditing. By observing a model fail due to skewed inputs, students engage in active debugging, reinforcing the concept that data quality dictates outcomes.

---

### 2. Complete Instructor Script

**Instructor:** "Detectives, welcome back! Last time, we wrote rules like 'IF hands are detected, THEN turn on water.' But what if we want a computer to look at a drawing and tell us if it is a cat or a dog? Can we write an IF/THEN rule for that?"

**Anticipated Student Response:** "IF it has ears... IF it has a tail!"

**Instructor:** "But dogs have ears and tails too! And some cats don't have tails. Writing a rule for every single cat in the world would take thousands of years. So programmers do something different. They use **machine learning**. Instead of rules, they show the computer thousands of pictures of cats. The computer finds the patterns. We call these pictures **training examples**. But what if we only show the computer pictures of black cats? What will it do when it sees a white cat?"

**Anticipated Student Response:** "It won't know it's a cat! It thinks cats are only black!"

**Instructor:** "Exactly! It will get confused because its training examples were incomplete. The computer only knows what we teach it. If our dataset is biased or missing variety, our AI will make mistakes. Today, we are going to audit a dataset and train a model to sort fruits fairly."

---

### 3. Student Reading: Textbook Chapter

#### Teaching Computers with Examples
Imagine you want to teach a friend how to play a new game. You could read them a long rulebook. Or, you could show them a few practice rounds. 

For a long time, computer programmers could only give computers rulebooks. But today, they use **machine learning**. This means training a computer by showing it examples. A system that sorts items into groups based on examples is called a **classifier**.

```
+------------------------------------+       +----------------------------+
|  TRAINING EXAMPLES (Dataset)       | ----> |  CLASSIFIER PERFORMANCE    |
|  90% Red Apples, 10% Green Apples  |       |  Fails to classify green   |
|                                    |       |  apples correctly          |
+------------------------------------+       +----------------------------+
```

#### The Power of the Dataset
The collection of examples used to teach a computer is called a **dataset**. Think of it as a machine's learning library. 
If you want to train a computer to recognize a leaf, you need to show it many green leaves. But what happens if you only show it maple leaves? If a student shows the computer an oak leaf, the machine will say: "Not a leaf!"

The machine did not make this mistake because it is broken. It made the mistake because its dataset lacked **representation**. It was missing examples of other leaves.

#### Case Study: The Apple Sorting Machine
At the Fresh Fruit Farm in Washington, engineers built an automated sorting machine. The machine had a camera that looked at apples passing on a belt. If an apple was red, it sorted it into the "Top Grade" box. 

The engineers trained the machine by showing it 5,000 pictures of red delicious apples. The machine worked perfectly for weeks. 

But one day, the farm started harvesting Granny Smith apples, which are bright green. When the green apples passed under the camera, the machine sorted them into the trash bin! 

The machine did not recognize them because it had never seen a green apple in its training dataset. To fix the error, the engineers had to add 2,000 pictures of green, yellow, and striped apples to the dataset, retraining the model to recognize all colors of apples.

---

### 4. Visual Learning Components

*   **Infographic: How a Classifier Learns**
    *   *Visual Structure:* A split layout screen.
    *   *Left Side (Training Library):* A grid containing 12 photos of various dogs (retrievers, poodles, bulldogs). Label: "TRAINING DATA: Diverse examples of dogs."
    *   *Right Side (Classification Test):* A photo of a husky dog. The machine draws a green box around it with the label: "DOG (98% match)."
*   **Diagram: Dataset Skew & Classification Error**
    *   *Visual Structure:* Left-to-right flow chart showing a failure state.
    *   *Input:* 10 pictures of yellow bananas + 1 green banana.
    *   *Classifier:* A box labeled "Yellow Detector Model."
    *   *Test Input:* A green banana.
    *   *Output:* A red warning box: "ERROR: Object Unknown."

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Sorting Classifier Sandbox"**
    *   *Platform Functionality:* An online training dataset workbench.
    *   *User Interaction:* Students train a virtual recycling robot to sort trash (Plastic Bottles, Metal Cans, Paper Cardboard).
    *   *Core Action:* The simulator starts with a skewed dataset (the "Plastic Bottles" library contains only transparent water bottles; "Metal Cans" contains only silver soda cans). The robot begins sorting items on a belt. 
    *   *Simulated Event:* When a green sprite bottle or a crushed blue soda can passes, the robot misclassifies them, throwing them into the wrong bins. Students click "Audit Dataset," identify that green and blue items are missing from the training library, drag new sample images into the training bins, and click "Retrain." The conveyor belt restarts, and students observe the updated sorting accuracy in real time.

---

### 6. Real Case Study

*   **Case Title:** Amazon's Biased Hiring Algorithm Audit (2018)
*   **Background:** In 2014, Amazon began developing an automated recruitment program to review job applications and select top resumes for technical roles.
*   **Timeline:**
    *   *2014:* Development of the recruitment tool begins.
    *   *2015:* Engineers discover the software is systematically downgrading resumes containing the word "women's" (e.g., "women's chess club captain") and candidates from women's colleges.
    *   *2018:* Amazon decommissions the software program.
*   **Stakeholders:** Job candidates, HR recruiters, software developers.
*   **Decision Points:** Developers chose to train the model on resumes submitted to the company over a 10-year period.
*   **What Happened:** Because the tech industry was historically male-dominated, the 10-year training dataset consisted mostly of resumes from men. The algorithm identified patterns in these resumes (specific words, schools, formats) and concluded that male candidates were preferred, automatically penalizing resumes associated with women.
*   **Consequences:** The program could not be easily fixed to ensure fairness, leading Amazon to terminate the project entirely.
*   **Discussion & Reflection Questions:**
    1.  Why did the algorithm associate success with male candidates?
    2.  How could developers have balanced the dataset before training the model?
*   **Sources for Instructors:** Reuters investigative report on Amazon's algorithmic recruiting bias (October 2018).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Students may believe that retraining a model requires rewriting code. Explain that retraining simply means providing a different, more balanced set of examples for the machine to calculate new mathematical weights.
*   **Accommodations & ELL Support:**
    *   *ELL Support:* Provide physical, real-world sorting containers (e.g., fruit sorting boxes) to make the dataset sorting exercises concrete before moving to screen simulators.
    *   *Accessibility:* Add alternative descriptive text for all visual simulator assets.

---

### 8. Assessment

*   **Multiple Choice:**
    1. Why did the apple sorting machine throw the green apples in the trash?
       *   (A) The machine was broken and needed a new battery.
       *   *(B) The training dataset did not contain green apples.*
       *   (C) Green apples are not healthy.
*   **Short Response:** What is the difference between rule-based programming (Lesson 1) and machine learning (Lesson 2)?
*   **Scenario Analysis:** You want to train an AI to recognize school bus vehicles, but you only train it on bright yellow buses. What happens when it sees a blue transit bus? How do you fix this?
*   **Rubric:**
    *   *Mastery Criteria:* Student clearly explains that machine output depends entirely on training examples, and identifies missing data variety as the cause of classification bias.

---

### 9. Portfolio Project: Dataset Audit Card

*   **Objective:** Students perform a mini-audit on a classification model (e.g., sorting leaves or school supplies) and draft a formal corrective card.
*   **Format:** A structured worksheet listing:
    1.  What the model classifies.
    2.  The bias identified (what did it misclassify?).
    3.  Analysis of the existing dataset (what examples did it have?).
    4.  Corrective dataset list (list 5 new diverse examples that must be added).
*   **Significance:** Demonstrates system auditing capability.

---

### 10. Cross-Curricular Connections

*   **Statistics & Math:** Sample sizes, distributions, and representative data mapping.
*   **Civics:** Principles of equal treatment, representation, and civil rights.

---
---

## Lessons 3–6: Elementary Pathway Core Outline

*   **Lesson 3: Who Chooses Next? Recommendation Rules**
    *   *Textbook Reading:* The Feed Engines. Details how platforms score content using engagement metrics (clicks, views) vs. balanced diet metrics (educational value).
    *   *Script Focus:* "If a buffet chef only displays cookies, you eat cookies. Let's write rules that display dynamic varieties."
    *   *Interactive Simulator:* **Balanced Feed builder** (changing weights to optimize kids' screen time recommendations).
    *   *Portfolio Project:* Balanced Play Rules Map.
*   **Lesson 4: Decoding the Infinite Scroll**
    *   *Textbook Reading:* Screen Traps. Explains behavioral psychology, stopping cues, and infinite scrolling feeds.
    *   *Script Focus:* "Why is it hard to turn off the tablet? The app acts like a bottomless soup bowl that never empties."
    *   *Interactive Simulator:* **Stopping Cue Simulator** (test user exit time on paginated vs. infinite feeds).
    *   *Portfolio Project:* Attention-Tracking Journal with physical stopping cues.
*   **Lesson 5: Privacy Patrol: What Smart Devices Hear**
    *   *Textbook Reading:* Listening Sensors. Explores microphones, wake word triggers, and database audio recordings.
    *   *Script Focus:* "A smart speaker does not have ears like you. It has voice trackers that record and save files online."
    *   *Interactive Simulator:* **Smart Home Microphone Mapper** (drag speakers to isolate sensitive rooms).
    *   *Portfolio Project:* Everyday Privacy Shield Guidelines.
*   **Lesson 6: Hosting the School Algorithmic Fair**
    *   *Textbook Reading:* Sharing Tech Discoveries. Explores public communication, digital citizenship, and public service.
    *   *Script Focus:* "You are now tech observers. Let's teach our community how these helpers operate."
    *   *Interactive Simulator:* **Hallway Poster Builder** (digital layout creator).
    *   *Portfolio Project:* Public Literacy Poster.
