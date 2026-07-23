# Rebuilt TruthInTech Curriculum: Middle School Pathway (Grades 6–8)

**Theme:** Critical Inquiry & Social Auditing

---

## Lesson 1: Who Feeds the Feed? Algorithmic Feedback Loops

### 1. Complete Instructor Overview

*   **Purpose:** Guide students to analyze how social media recommendation algorithms capture personal profile data to optimize user engagement. By mapping how initial clicks reinforce interest clusters, students learn how recommendation engines create feedback loops and "filter bubbles."
*   **Educational Philosophy:** Critical media literacy. Students analyze technology not just as utility tools, but as corporate assets designed to monetize human attention, evaluating the systemic impacts on their information environment.
*   **Why This Lesson Exists:** Middle schoolers are heavy consumers of feed-driven platforms. Understanding how algorithms shape their feeds helps them recognize how their digital actions (likes, view duration) alter the content they encounter.
*   **Connection to Previous Pathway:** Rebuilds elementary concepts of rules and classifiers (Elementary Pathway) into complex systemic behaviors (dynamic feedback loops).
*   **Connection to Future Lesson:** Leads to Lesson 2 (Auditing Representation in Search Engines), where students apply auditing tools to investigate search result bias.
*   **Expected Instructor Preparation:** Verify that students have access to the local intranet or computers to run the interactive web simulation. Prepare chart paper for feedback loop mapping.
*   **Common Classroom Challenges:** Students may struggle to see how subtle actions (such as lingering on a post for 3 extra seconds) train the recommendation model. The instructor must highlight that "view duration" is a primary input parameter.
*   **Learning Science Rationale:** System dynamics modeling. Students map recommendation engines as closed-loop systems, identifying how system state variables (user profile interest weights) are updated by input signals (user interactions).

---

### 2. Complete Instructor Script

**Instructor:** "Welcome back, class! Today, we are going to talk about something you interact with every single day: the feed. Think about your favorite video or photo sharing app. You open it up, and you scroll. The posts feel like they are just appearing randomly, or that they represent exactly what is happening in the world. But is that true? Who chose the very next video you are going to see?"

**Anticipated Student Response:** "The app does! The algorithm!"

**Instructor:** "The algorithm. Correct. But how does it decide? Does it pick the video that is the most educational? Or the video that is the truest?"

**Anticipated Student Response:** "No, it picks what you like! What keeps you clicking!"

**Instructor:** "Exactly. The algorithm is designed for one primary goal: **engagement**. That means keeping your eyes on the screen for as long as possible, because more screen time means more ads shown, which means more profit for the company. 

Let's look at how this works. Imagine you click on a single video of a dog doing a trick. The app records that input: 'User clicked dog video.' It also records: 'User watched dog video for 45 seconds.' The algorithm recalculates your profile weights. Now, it suggests three more dog videos. If you click them, the loop gets stronger. We call this a **feedback loop**. 

But what happens if you click on a controversial or angry post? The algorithm sees that you stayed on it. It thinks, 'Ah, they are hooked! Let me show them more angry posts.' Soon, your entire screen is full of anger. This is called a **filter bubble**. Today, we are going to map these bubbles and learn how to disrupt them."

---

### 3. Student Reading: Textbook Chapter

#### The Architecture of the Loop
Every time you unlock your smartphone and open a feed-driven app, you are entering a loop. You scroll, you pause, you double-tap, you share. To you, these are simple actions. To the application's **recommendation engine**, these are valuable data signals.

```
+------------------+       +-------------------+       +-------------------+
|  USER ACTION     | ----> |  RECOMMENDATION   | ----> |  FEED UPDATE      |
|  Click/Watch     |       |  ENGINE           |       |  More of the same |
|  Time Logged     |       |  Update Weights   |       |  content shown    |
+------------------+       +-------------------+       +-------------------+
        ^                                                            |
        |                                                            |
        +----------------------- Recalculate ------------------------+
```

#### Optimization for Engagement
App developers program algorithms to optimize for **engagement metrics**. These metrics include:
*   **Click-Through Rate (CTR):** The percentage of users who click a suggested link.
*   **Watch Time / View Duration:** The exact number of seconds a user lingers on an item.
*   **Interaction Rates:** Likes, comments, shares, and saves.

The algorithm uses these inputs to build a profile of your interests. It then ranks incoming posts, prioritizing those with the highest predicted engagement scores.

#### Feedback Loops and Filter Bubbles
A **feedback loop** occurs when the output of a system is routed back as an input. If you click on a soccer video, the engine outputs more soccer videos. Your subsequent clicks on those suggestions feed back into the model, confirming its prediction. 

Over time, this loop narrows your digital horizon, placing you inside a **filter bubble**. A filter bubble is an information environment where alternative viewpoints, diverse topics, and quiet educational materials are filtered out, leaving only content that matches and amplifies your existing profile. This can lead to echo chambers, confirmation bias, and the rapid spread of sensationalized misinformation.

#### Case Study: The Surfer Feed Bias (2021)
In a 2021 study by media researchers, a clean test profile was created to simulate a teenager interested in healthy lifestyles. The profile started searching for simple salad recipes and home workouts. 

Within 48 hours of automated interactions, the recommendation algorithm began suggesting extreme diet channels, calorie-counting apps, and body-shaming posts. 

Why did this happen? The algorithm identified that the user lingered longer on posts with emotional or dramatic headlines. To maximize engagement, the system automatically pushed the user toward more sensational, high-engagement content, trapping them in a negative health bubble.

---

### 4. Visual Learning Components

*   **Infographic: The Filter Bubble Loop**
    *   *Visual Structure:* A circular flowchart.
    *   *Step 1 (Interaction):* Icon of a finger clicking a post. Label: "User clicks a sensational headline."
    *   *Step 2 (Data Log):* Icon of a database. Label: "Algorithm records watch time and weights."
    *   *Step 3 (Filtration):* Icon of a funnel. Label: "System filters out moderate/unrelated posts."
    *   *Step 4 (Feed Update):* Icon of a phone screen containing 5 similar posts. Label: "Feed is updated with related content, encouraging the next click."
*   **Flowchart: Disruption Protocols**
    *   *Visual Structure:* Branching diagram showing options to break the loop.
    *   *Node 1:* "Engagement Trap Detected."
    *   *Branch 1 (Clear History):* Points to -> "Reset Profile Weights."
    *   *Branch 2 (Active Search):* Points to -> "Search Opposing/Diverse Topics."
    *   *Branch 3 (System Exit):* Points to -> "Close App (Create Stopping Cue)."

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Filter Bubble Visualizer"**
    *   *Platform Functionality:* An interactive algorithmic feed builder.
    *   *User Interaction:* Students see a mock social media feed on the left, and a circular graph representing their "Filter Bubble" on the right.
    *   *Core Action:* The feed displays diverse posts (Science, Sports, Gaming, Politics, Art). The student clicks on posts of interest. 
    *   *Simulated Event:* If the student clicks exclusively on "Gaming" and "Politics," the circular graph on the right begins to skew, showing a narrowing of their information horizon. Within 10 scrolls, all other categories disappear, and the feed contains only gaming and highly sensational political headlines. Students must use "Disruption Tools" (like clicking a mandatory "diversity button" or searching for "art history" to force-reset the profile weights) and observe how the circular graph re-balances.

---

### 6. Real Case Study

*   **Case Title:** The Rohingya Misinformation and Facebook Recommendations (2017)
*   **Background:** In Myanmar, Facebook was the primary internet portal for millions of residents. The recommendation algorithms were optimized to promote highly engaging, emotional content.
*   **Timeline:**
    *   *2015-2017:* Hate speech, false rumors, and violent rhetoric against the Rohingya minority spike on the platform.
    *   *2017:* Violent outbreaks occur; international human rights organizations audit the platform.
    *   *2018:* UN human rights investigators state that Facebook played a determining role in amplifying hate speech.
*   **Stakeholders:** Rohingya residents, Myanmar citizens, Facebook developers, UN human rights investigators.
*   **Decision Points:** Facebook chose to deploy automated recommendation feeds without local-language content moderators or cultural context safety metrics in Myanmar.
*   **What Happened:** The recommendation algorithms identified that sensational, divisive posts (including false rumors about local violence) received high interaction rates. Consequently, the algorithm automatically pushed these posts to the top of users' feeds, accelerating the spread of violent propaganda.
*   **Consequences:** Misinformation led to physical violence; Facebook admitted it failed to prevent its platform from being used to foment division.
*   **Discussion & Reflection Questions:**
    1.  What was the metric the recommendation engine optimized for, and why did this lead to disaster?
    2.  Should tech platforms be held legally responsible when automated recommendations amplify hate speech?
*   **Sources for Instructors:** Amnesty International report: "Social Atrocity: Facebook in Myanmar" (2022).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Students often believe that their feeds show exactly what their friends post in real time. Explain that feeds are *algorithmic selections*; they only show a fraction of friends' posts based on engagement prediction models.
*   **Accommodations & ELL Support:**
    *   *Special Education:* Provide printable diagram layouts for mapping loops.
    *   *ELL Support:* Use clear visual icons in the flowchart layouts.

---

### 8. Assessment

*   **Multiple Choice:**
    1. What is optimized by a social media recommendation algorithm?
       *   (A) High factual accuracy.
       *   *(B) High user engagement and watch time.*
       *   (C) Balanced representation of news.
*   **Short Response:** Describe how a feedback loop is created on a video recommendation platform.
*   **Scenario Analysis:** You notice that your video feed contains only cooking and baking videos after you spent an hour looking for birthday cake recipes. Map the input, logic, and output of this feedback loop, and propose two steps to break the bubble.
*   **Rubric:**
    *   *Mastery Criteria:* Student correctly maps the feedback loop, details input variables (watch time, clicks), and explains how engagement optimization creates filter bubbles.

---

### 9. Portfolio Project: Feed Disruption Playbook

*   **Objective:** Students execute a feed disruption experiment on their own devices or a sandbox simulator and write a protocol playbook.
*   **Format:** A structured guide including:
    1.  Log of original feed content (types of posts).
    2.  Disruption steps taken (e.g., searching for opposite topics, clearing cache).
    3.  Log of updated feed content.
    4.  5 Rules for maintaining a healthy digital information diet.
*   **Significance:** Actionable media literacy artifact.

---

### 10. Cross-Curricular Connections

*   **Media Literacy:** Spotting clickbait and sensationalism.
*   **Psychology:** Attention capture and dopamine loops.
*   **Economics:** The attention economy and advertising business models.

---
---

## Lesson 2: Auditing Representation in Search Engines

### 1. Complete Instructor Overview

*   **Purpose:** Guide students to perform a quantitative audit of search engine image results. By comparing image representations of professional roles (e.g., "doctor", "scientist", "nurse") to actual workforce demographics, students learn to detect algorithmic bias and database representation gaps.
*   **Educational Philosophy:** Evidence-based auditing. Students don't just read about bias; they gather empirical data, perform statistical analyses, and evaluate system equity.
*   **Why This Lesson Exists:** Image search results shape our subconscious expectations of gender and racial roles. Auditing these tools teaches students how training database skews perpetuate real-world stereotypes.
*   **Connection to Previous Lesson:** Applies critical inquiry skills from Lesson 1 to investigate representation bias.
*   **Connection to Future Lesson:** Leads to Lesson 3 (Bot Accounts), which looks at how database bias is weaponized to manipulate online dialogue.
*   **Learning Science Rationale:** Empirical quantitative inquiry. Doing math calculations (fractions, percentages) on visual representations anchors concepts of systemic bias in verifiable evidence.

---

### 2. Complete Instructor Script

**Instructor:** "Researchers, today we are going to do a real algorithmic audit. Let's think: when you type 'doctor' or 'nurse' or 'construction worker' into an image search engine, what do you expect to see? Do you expect the images to look like the actual people who do these jobs in the real world?"

**Anticipated Student Response:** "Yes, they should look like real doctors and nurses!"

**Instructor:** "You would think so! But algorithms are trained on historical image libraries. If a search algorithm is trained on old databases that contain mostly male doctors and female nurses, it will prioritize those images in search results. This can create a distorted picture that doesn't match our actual society. 

Today, we are going to test this. We will search for different jobs, count the gender and demographic representations in the first 30 images, calculate the percentages, and compare them to actual workforce data. We are going to find out if the search engine displays a fair representation of our world. Let's start the audit!"

---

### 3. Student Reading: Textbook Chapter

#### The Mirrors of Search
Search engines are the entryways to digital knowledge. When we search for a term, we trust the engine to show us an accurate representation of the topic. But search engines are not neutral mirrors. They are systems trained on datasets, and if those datasets have gaps, the search results will display those gaps as algorithmic bias.

```
+------------------------------------+       +----------------------------+
|  WORKFORCE STATISTICS (Real World) | vs.   |  SEARCH RESULTS IMAGES     |
|  e.g., 38% Female Physicians       |       |  e.g., 10% Female Doctor   |
|  (Source: Bureau of Labor Stats)   |       |  Images in Search          |
+------------------------------------+       +----------------------------+
```

#### Understanding Search Bias
Algorithmic bias in search results often stems from:
1.  **Skewed Training Data:** The model is trained on historical photos that reflect past social imbalances.
2.  **Popularity Reinforcement:** The algorithm tracks click rates. If users click on images that match traditional stereotypes, the engine will rank those images higher, reinforcing the stereotype.

#### Case Study: The Gender Shades Audit (2018)
In 2018, researcher Joy Buolamwini published the **Gender Shades Study**. She audited three major commercial facial recognition systems (IBM, Microsoft, and Face++). 

Her audit revealed that the software systems had error rates of less than 1% for lighter-skinned men, but error rates up to 34.7% for darker-skinned women. 

Why did this happen? The systems were trained on databases that were over 75% male and over 80% light-skinned. The machines had not learned to map darker, female features accurately because their datasets lacked representation. This landmark audit forced these tech corporations to completely rebuild their training datasets to ensure equity.

---

### 4. Visual Learning Components

*   **Infographic: Joy Buolamwini's Gender Shades Error Rates**
    *   *Visual Structure:* A bar graph comparison.
    *   *Bar 1:* Lighter Males -> 0.8% Error Rate (represented by a tiny red line).
    *   *Bar 2:* Darker Females -> 34.7% Error Rate (represented by a large red block).
*   **Audit Table: Classroom Search Analysis**
    *   *Visual Structure:* A structured worksheet layout.
    *   *Columns:* "Search Query", "Images Audited (N)", "Men (%)", "Women (%)", "Actual Workforce statistics (%)".

---

### 5. Interactive Digital Learning Specification

*   **Interactive Simulation: "The Image Search Auditor"**
    *   *Platform Functionality:* An image categorization and database auditing sandbox.
    *   *User Interaction:* Students select a search query (e.g., "CEO", "Nurse", "Coder"). The simulator displays a grid of 30 search result avatar thumbnails.
    *   *Core Action:* Students click on each avatar to categorize its demographic details. The tool automatically tallies the numbers and draws a bar chart comparing the search result percentages to the actual Bureau of Labor Statistics (BLS) data. If a disparity exceeds 15%, the tool highlights the disparity in yellow and generates a "Bias Alert Report."

---

### 6. Real Case Study

*   **Case Title:** The "Professional Hair" Search Bias (2016)
*   **Background:** In 2016, media student Kabir Alli searched for "three black teenagers" and "three white teenagers" on image search, revealing a stark contrast: the search for Black teenagers showed mugshots, while the search for white teenagers showed clean stock photos. Similarly, searches for "professional hairstyles" vs. "unprofessional hairstyles" showed stark racial disparities.
*   **Timeline:**
    *   *2016:* Kabir Alli's video of the searches goes viral, prompting global discussion on search bias.
    *   *2016:* Search engine companies state their algorithms scrape public metadata from stock photo sites.
    *   *2017:* Search algorithms are updated to address systemic descriptor disparities.
*   **Stakeholders:** Internet users, search engine companies, stock photo providers.
*   **Decision Points:** Search engines relied on raw keyword associations from public web content, without accounting for underlying racial bias in image labels.
*   **What Happened:** Because public stock sites and news articles historically labeled Black natural hair as "unprofessional" in business grooming debates, the search engine indexed these associations, displaying only Black women when users searched for "unprofessional hairstyles."
*   **Consequences:** Public outcry forced companies to adjust their indexing algorithms to filter out discriminatory associations.
*   **Discussion & Reflection Questions:**
    1.  Why did the algorithm associate Black hairstyles with unprofessionalism?
    2.  Who should decide if a search result is "fair" or "accurate"?
*   **Sources for Instructors:** Harvard Business Review: "How Search Engines Reinforce Racism" (2018).

---

### 7. Instructor Notes

*   **Common Misconceptions:** Students might assume the search engine is "racist" or "sexist" by design. Explain that the algorithm is math-based and neutral; it merely reflects the biases present in the metadata and historical libraries created by humans.
*   **Accessibility & Accommodation:**
    *   *Accessibility:* Provide descriptive voice tags for the simulation avatars.

---

### 8. Assessment

*   **Multiple Choice:**
    1. What did Joy Buolamwini's Gender Shades study prove?
       *   (A) Facial recognition is 100% accurate for everyone.
       *   *(B) Systems trained on mostly light-skinned male faces fail for darker-skinned women.*
       *   (C) Computers cannot see faces.
*   **Short Response:** Explain how user clicks can reinforce stereotypical search engine results.
*   **Scenario Analysis:** A search for "software engineer" displays 28 male faces and 2 female faces. In the real world, 25% of software engineers are female. Calculate the representation gap, and explain what dataset adjustments would resolve this disparity.
*   **Rubric:**
    *   *Mastery Criteria:* Student accurately calculates representation ratios, compares them to real-world baselines, and explains how database biases manifest in search engines.

---

### 9. Portfolio Project: Search Engine Audit Report

*   **Objective:** Students execute a search audit on 2 professional keywords, analyze the demographic distributions, and draft a formal audit report.
*   **Format:** A structured audit document containing:
    1.  Keyword queries searched.
    2.  Tally tables of gender/racial representation in the first 30 images.
    3.  Comparison chart to BLS workforce data.
    4.  A letter to the search engine engineering team detailing findings and proposed dataset expansions.
*   **Significance:** Builds empirical auditing capability.

---

### 10. Cross-Curricular Connections

*   **Statistics:** Calculating percentages, sample averages, and statistical disparities.
*   **Social Studies:** History of civil rights and workforce integration.

---
---

## Lessons 3–6: Middle School Pathway Core Outline

*   **Lesson 3: Spotting the Bots: Automated Social Media Accounts**
    *   *Textbook Reading:* Social Engineers. Explores bot profiles, social engineering, and the manipulation of community trends.
    *   *Script Focus:* "A bot doesn't sleep or eat. It posts 1,000 times a day to make a topic look popular. Let's learn how to spot them."
    *   *Interactive Simulator:* **Bot Detector Sandbox** (analyzing profile timelines for bot signatures).
    *   *Portfolio Project:* Social Media Bot-Spotting Manual.
*   **Lesson 4: Generative AI and the Veracity of Information**
    *   *Textbook Reading:* Seeing is Not Believing. Explores LLM hallucinations, deepfakes, and forensic verification tools.
    *   *Script Focus:* "If an image looks real, we must still search for its origin. Let's perform a reverse image lookup."
    *   *Interactive Simulator:* **Deepfake Detector Challenge** (forensic photo analyzer).
    *   *Portfolio Project:* Fact-Checking Verification Log.
*   **Lesson 5: School Tech Guidelines Charter**
    *   *Textbook Reading:* Policy at School. Explores classroom academic integrity, student rights, and rules for AI-assisted writing.
    *   *Script Focus:* "If we use AI to write our homework, are we learning? Let's write a charter that balances help with integrity."
    *   *Interactive Simulator:* **Charter Clause Editor** (collaborative drafting tool).
    *   *Portfolio Project:* Student-Led School Tech Charter.
*   **Lesson 6: Presenting Our Charter to the Principal**
    *   *Textbook Reading:* Speaking to Power. Explores administrative presentation styles, memo layouts, and advocating for student tech rights.
    *   *Script Focus:* "Today we present our policy. Speak clearly, present our evidence, and show how this charter helps all classes."
    *   *Interactive Simulator:* **Principal Pitch Simulator** (verbal pacing tracker).
    *   *Portfolio Project:* Slide Deck & Pitch Memo.
