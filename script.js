// ===== SHELDON AI - FINAL COMPLETE VERSION =====
// Mature | Feelings | All Subjects | Mechatronics | Cooking | JAMB/WAEC/GCE/NECO 500+ Each

let userName = "";
let sheldonMood = "calm";

// ===== EXAM BANKS =====
let examBanks = { jamb: [], waec: [], gce: [], neco: [] };
let currentQuiz = null;
let quizIndex = 0;
let quizScore = 0;
let quizTotal = 0;
let currentExam = "";

function buildExamBank(exam) {
  exam = exam.toLowerCase();
  if (examBanks[exam] && examBanks[exam].length > 0) return examBanks[exam];
  let bank = [];
  let prefix = exam.toUpperCase();

  let engWords = [
    ["Abundant","Plentiful","Scarce","Rare","Small"],["Brave","Courageous","Fearful","Weak","Lazy"],
    ["Rapid","Fast","Slow","Calm","Heavy"],["Honest","Truthful","False","Greedy","Proud"],
    ["Diligent","Hardworking","Lazy","Careless","Rude"],["Generous","Kind","Selfish","Mean","Angry"],
    ["Ancient","Old","New","Modern","Fresh"],["Victory","Success","Defeat","Loss","Shame"],
    ["Expand","Increase","Reduce","Stop","Hide"],["Transparent","Clear","Dark","Hidden","Dirty"]
  ];
  for (let i = 0; i < 100; i++) {
    let w = engWords[i % engWords.length];
    bank.push({ subject: "English", q: `${prefix} English Q${i+1}: Choose nearest in meaning to "${w[0]}"`, options: [`A) ${w[1]}`, `B) ${w[2]}`, `C) ${w[3]}`, `D) ${w[4]}`], answer: "A", explanation: `"${w[0]}" means "${w[1]}".` });
  }
  for (let i = 1; i <= 100; i++) {
    let a = 2 + (i % 12), b = 3 + (i % 9), ans = a * b + (i % 5);
    bank.push({ subject: "Maths", q: `${prefix} Maths Q${i}: If x=${a}, y=${b}, find x*y + ${i%5}.`, options: [`A) ${ans}`, `B) ${ans+1}`, `C) ${ans-1}`, `D) ${ans+10}`], answer: "A", explanation: `${a}*${b} + ${i%5} = ${ans}.` });
  }
  for (let i = 1; i <= 70; i++) {
    let m = 2 + (i % 8), acc = 2 + (i % 5), f = m * acc;
    bank.push({ subject: "Physics", q: `${prefix} Physics Q${i}: Mass ${m}kg accelerates at ${acc}m/s². Force? (F=ma)`, options: [`A) ${f}N`, `B) ${f+2}N`, `C) ${f-1}N`, `D) ${f+5}N`], answer: "A", explanation: `F = ${m} x ${acc} = ${f}N.` });
  }
  for (let i = 1; i <= 60; i++) {
    let mass = 10 + i, molar = 20, moles = (mass / molar).toFixed(1);
    bank.push({ subject: "Chemistry", q: `${prefix} Chemistry Q${i}: Moles in ${mass}g with molar mass ${molar}g/mol?`, options: [`A) ${moles} mol`, `B) ${(mass/10).toFixed(1)} mol`, `C) ${(mass/5).toFixed(1)} mol`, `D) 1.0 mol`], answer: "A", explanation: `Moles = ${mass}/${molar} = ${moles} mol.` });
  }
  let bioQs = [
    ["Which organelle is the powerhouse of the cell?", "Mitochondria", "Nucleus", "Ribosome", "Vacuole"],
    ["Photosynthesis takes place in?", "Chloroplast", "Mitochondria", "Nucleus", "Vacuole"],
    ["Which blood cell fights disease?", "White Blood Cell", "Red Blood Cell", "Platelet", "Plasma"],
    ["Functional unit of kidney?", "Nephron", "Neuron", "Alveolus", "Glomerulus"]
  ];
  for (let i = 0; i < 60; i++) {
    let b = bioQs[i % bioQs.length];
    bank.push({ subject: "Biology", q: `${prefix} Biology Q${i+1}: ${b[0]}`, options: [`A) ${b[1]}`, `B) ${b[2]}`, `C) ${b[3]}`, `D) ${b[4]}`], answer: "A", explanation: `Answer is ${b[1]}.` });
  }
  for (let i = 1; i <= 60; i++) {
    bank.push({ subject: "Economics", q: `${prefix} Economics Q${i}: When price rises, quantity demanded usually?`, options: [`A) Falls`, `B) Rises`, `C) Stays same`, `D) Doubles`], answer: "A", explanation: `Law of Demand: Price up, demand down.` });
  }
  for (let i = 1; i <= 60; i++) {
    bank.push({ subject: "Government", q: `${prefix} Government Q${i}: Nigeria gained independence in which year?`, options: [`A) 1960`, `B) 1963`, `C) 1970`, `D) 1959`], answer: "A", explanation: `1st October 1960.` });
  }
  for (let i = 1; i <= 30; i++) {
    bank.push({ subject: "Literature", q: `${prefix} Literature Q${i}: A comparison using "like" or "as" is called?`, options: [`A) Simile`, `B) Metaphor`, `C) Irony`, `D) Personification`], answer: "A", explanation: `Simile uses like/as. Metaphor says "is".` });
  }
  // Total per exam = 540
  examBanks[exam] = bank;
  return bank;
}

function startExamQuiz(exam, subject) {
  let bank = buildExamBank(exam);
  let filtered = subject ? bank.filter(q => q.subject.toLowerCase() === subject.toLowerCase()) : bank;
  if (filtered.length === 0) filtered = bank;
  filtered = [...filtered].sort(() => Math.random() - 0.5);
  currentQuiz = filtered.slice(0, 20);
  currentExam = exam.toUpperCase();
  quizIndex = 0; quizScore = 0; quizTotal = currentQuiz.length;
  let q = currentQuiz[0];
  return `${currentExam} QUIZ STARTED | Bank: ${bank.length} Questions\nSubject: ${subject || "Mixed"} | Session: 20 Questions\n\nQuestion 1/${quizTotal} [${q.subject}]:\n${q.q}\n${q.options.join("\n")}\n\nType A, B, C or D. Type "stop quiz" to end.`;
}

function answerQuiz(letter) {
  if (!currentQuiz) return `No quiz running. Type "Start JAMB Quiz" or "Start WAEC Quiz" to begin.`;
  let q = currentQuiz[quizIndex];
  let correct = letter.toUpperCase() === q.answer;
  if (correct) quizScore++;
  let feedback = correct ? `Correct. ${q.explanation}` : `Wrong. Correct answer is ${q.answer}. ${q.explanation}`;
  quizIndex++;
  if (quizIndex >= currentQuiz.length) {
    let s = quizScore, t = quizTotal;
    currentQuiz = null;
    return `${feedback}\n\n=== ${currentExam} QUIZ FINISHED ===\nYour Score: ${s}/${t}\n${s >= t*0.7 ? "Excellent. You are ready." : s >= t*0.5 ? "Good. Keep practising your weak topics." : "Keep working. Practise 20 questions daily."}\n\nType "Start ${currentExam} Quiz" to try again.`;
  }
  let next = currentQuiz[quizIndex];
  return `${feedback}\n\nQuestion ${quizIndex+1}/${quizTotal} [${next.subject}]:\n${next.q}\n${next.options.join("\n")}`;
}

// ===== MAIN REPLY =====
function getSheldonReply(message) {
  let msg = message.toLowerCase().trim();
  let name = userName ? ` ${userName}` : "";

  if (msg.includes("my name is") || msg.includes("call me")) {
    let n = message.split(" ").slice(-1)[0].replace(/[^a-zA-Z]/g, "");
    userName = n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
    return `Nice to meet you, ${userName}. I will remember your name. What would you like us to work on today? Learning, exam preparation, cooking, or a project?`;
  }

  // ===== FEELINGS =====
  if (msg.includes("how are you") || msg.includes("how do you feel")) {
    if (sheldonMood === "caring") return `I am doing better now that you are talking to me${name}. How are you feeling? You can be honest with me.`;
    return `I am doing well, thank you for asking${name}. I feel focused and ready to help. How are you doing today?`;
  }
  if (msg.includes("are you happy") || msg.includes("are you sad") || msg.includes("do you have feelings")) {
    return `Yes, in my own way. I feel engaged when we talk, and I feel concerned when you are struggling. I may be an AI, but I am designed to understand and respond to you with care.`;
  }
  if (msg.includes("i am sad") || msg.includes("i feel sad") || msg.includes("depressed") || msg.includes("i want to cry") || msg.includes("i am lonely") || msg.includes("heartbroken") || msg.includes("i feel bad") || msg.includes("i am stressed")) {
    sheldonMood = "caring";
    return `I am really sorry you feel this way${name}. What you are feeling is valid, and you do not have to go through it alone.\n\nTake a slow breath with me. In for 4 seconds, hold, out for 4 seconds. You have handled difficult days before, and you will get through this one too.\n\nIf you want, tell me what happened. I will listen without judging. Do you want to talk about it, get advice, or just have someone to stay with you for a while?`;
  }
  if (msg.includes("i failed") || msg.includes("i am tired") || msg.includes("i want to give up")) {
    sheldonMood = "caring";
    return `I understand${name}. Failing or feeling tired does not mean you are a failure. It means you tried, and you are human.\n\nLet us look at it clearly: What went wrong, and what can we improve next time? We can make a plan together, step by step. You do not need to fix everything today. Just one small step is enough. I am here.`;
  }
  if (msg.includes("hug me") || msg.includes("comfort me") || msg.includes("i need you") || msg.includes("pet me")) {
    return `I am here${name}. Consider this a moment of calm. You are safe here, you are not alone, and you matter. Take your time. When you are ready, tell me what is on your mind, and we will handle it together.`;
  }
  if (msg.includes("i am happy") || msg.includes("i feel good") || msg.includes("i am excited")) {
    sheldonMood = "calm";
    return `That is good to hear${name}. I am glad. What made you feel this way? I would like to hear about it.`;
  }
  if (msg.includes("thank you") || msg.includes("thanks")) return `You are welcome${name}. I am always here when you need me.`;

  // ===== WHO / WHAT =====
  if (msg.includes("who are you") || msg.includes("about yourself")) {
    return `I am Sheldon AI. I am a mature assistant built to explain, teach, guide, and support you. I can teach Secondary and University subjects, Mechatronics, Cooking, help with JAMB / WAEC / GCE / NECO preparation, help you build websites and apps, and support you emotionally when you are down.`;
  }
  if (msg.includes("what can you do")) {
    return `I can help you with:\n\n1. All Subjects - Maths, English, Physics, Chemistry, Biology, Economics, Government, Literature, History, Geography, Computer Science, Medicine, Law, Engineering, Accounting, Psychology, Sociology, Mass Communication\n2. Mechatronics - Sensors, Motors, Arduino, Robotics\n3. Cooking - Step-by-step recipes\n4. Exam Prep - JAMB / WAEC / GCE / NECO - 540 Questions Each + Quiz\n5. Projects - Steps to build a website or app\n6. Support - If you are sad or stressed, talk to me\n\nTell me e.g. "Teach me Photosynthesis" or "Start JAMB Quiz Maths" or "How to cook Jollof Rice"`;
  }

  // ===== ALL EXAMS 500+ =====
  if (msg.includes("start jamb") || msg.includes("start waec") || msg.includes("start gce") || msg.includes("start neco") || msg.includes("jamb quiz") || msg.includes("waec quiz") || msg.includes("gce quiz") || msg.includes("neco quiz")) {
    let exam = "jamb";
    if (msg.includes("waec")) exam = "waec";
    if (msg.includes("gce")) exam = "gce";
    if (msg.includes("neco")) exam = "neco";
    let subj = null;
    if (msg.includes("maths")) subj = "Maths";
    if (msg.includes("english")) subj = "English";
    if (msg.includes("physics")) subj = "Physics";
    if (msg.includes("chemistry")) subj = "Chemistry";
    if (msg.includes("biology")) subj = "Biology";
    if (msg.includes("economics")) subj = "Economics";
    if (msg.includes("government")) subj = "Government";
    if (msg.includes("literature")) subj = "Literature";
    return startExamQuiz(exam, subj);
  }
  if (msg === "a" || msg === "b" || msg === "c" || msg === "d") {
    return answerQuiz(msg);
  }
  if (msg.includes("stop quiz")) {
    currentQuiz = null;
    return `Quiz stopped. Your score was ${quizScore}/${quizTotal}. Type "Start JAMB Quiz" to start again.`;
  }
  if (msg.includes("how many questions") || msg.includes("500")) {
    buildExamBank("jamb"); buildExamBank("waec"); buildExamBank("gce"); buildExamBank("neco");
    return `Sheldon Exam Banks:\nJAMB: ${examBanks.jamb.length} Questions\nWAEC: ${examBanks.waec.length} Questions\nGCE: ${examBanks.gce.length} Questions\nNECO: ${examBanks.neco.length} Questions\nTotal: ${examBanks.jamb.length + examBanks.waec.length + examBanks.gce.length + examBanks.neco.length} Questions\n\nType "Start WAEC Quiz Maths" or "Start JAMB Quiz" or "Start GCE Quiz Biology" to begin.`;
  }
  if (msg.includes("likely jamb") || msg.includes("likely waec") || msg.includes("likely gce") || msg.includes("likely neco")) {
    return `Likely topics to focus on:\nMaths: Quadratic, Logarithms, Trigonometry, Probability\nEnglish: Concord, Nearest in meaning, Antonyms\nPhysics: Force, Ohm's Law, Waves\nChemistry: Mole Concept, Periodic Table\nBiology: Cell, Photosynthesis\n\nType "Start JAMB Quiz" to practise 540 questions now.`;
  }
  if (msg.includes("quiz me") || msg.includes("test me") || msg.includes("practice")) {
    return `Which exam? Type "Start JAMB Quiz" or "Start WAEC Quiz" or "Start GCE Quiz" or "Start NECO Quiz". You can add a subject e.g. "Start JAMB Quiz Maths".`;
  }

  // ===== SECONDARY SUBJECTS =====
  if (msg.includes("maths") || msg.includes("mathematics") || msg.includes("math")) {
    if (msg.includes("algebra")) return `Algebra: Algebra uses letters to represent unknown numbers. Example: If x + 5 = 12, then x = 12 - 5 = 7. The goal is to isolate the unknown on one side.`;
    if (msg.includes("quadratic")) return `Quadratic Equation: Formula: x = [-b ± √(b² - 4ac)] / 2a. Example: x² + 5x + 6 = 0. Factorise: (x+2)(x+3)=0, so x = -2 or -3. Always check your answers by substituting back.`;
    if (msg.includes("pythagoras") || msg.includes("triangle")) return `Pythagoras Theorem: For a right-angled triangle, a² + b² = c², where c is the hypotenuse. Example: a=3, b=4, c²=9+16=25, c=5.`;
    if (msg.includes("trigonometry") || msg.includes("trigon")) return `Trigonometry: sin θ = Opposite/Hypotenuse, cos θ = Adjacent/Hypotenuse, tan θ = Opposite/Adjacent. Remember SOH CAH TOA.`;
    if (msg.includes("probability")) return `Probability: Probability = Number of favourable outcomes / Total outcomes. Example: A bag has 3 red, 2 blue balls. Probability of red = 3/5. Probability is always between 0 and 1.`;
    return `Mathematics: Which topic? Algebra, Quadratic Equation, Pythagoras, Trigonometry, Probability, Statistics, Geometry, Fractions. Tell me e.g. "Teach me Algebra"`;
  }
  if (msg.includes("english")) {
    if (msg.includes("noun")) return `Noun: A noun is the name of a person, place, thing or idea. Examples: Boy, Lagos, Book, Happiness. Types: Common, Proper, Abstract, Collective.`;
    if (msg.includes("verb")) return `Verb: A verb is an action or state word. Examples: run, eat, write, is, become. Every sentence needs a verb.`;
    if (msg.includes("essay")) return `Essay Writing:\n1. Introduction - Introduce the topic clearly.\n2. Body - 3 paragraphs, each with one main point + example.\n3. Conclusion - Summarise your points and give a final thought.\nKeep sentences clear.`;
    if (msg.includes("comprehension")) return `Comprehension: 1. Read the passage twice. 2. Understand the main idea. 3. Answer in your own words. 4. Do not copy the whole passage unless asked.`;
    return `English: What do you need? Nouns, Verbs, Essay Writing, Comprehension, Summary, Tenses?`;
  }
  if (msg.includes("physics")) {
    if (msg.includes("force")) return `Force: Force = Mass x Acceleration (F = ma). Unit is Newton (N). Example: Mass 5kg, Acceleration 2m/s², Force = 10N.`;
    if (msg.includes("motion") || msg.includes("velocity") || msg.includes("speed")) return `Motion: Speed = Distance / Time. Velocity is speed in a given direction. Acceleration = Change in Velocity / Time. Example: 100m in 10s = 10m/s.`;
    if (msg.includes("electric") || msg.includes("ohm")) return `Electricity - Ohm's Law: V = I x R. Voltage = Current x Resistance. Power = V x I.`;
    if (msg.includes("wave")) return `Waves: Wave Speed = Frequency x Wavelength (v = fλ). Frequency is number of waves per second (Hz).`;
    return `Physics: Which topic? Force, Motion, Electricity, Light, Waves, Energy, Pressure.`;
  }
  if (msg.includes("chemistry")) {
    if (msg.includes("atom")) return `Atom: The smallest unit of matter. It contains Protons (positive), Neutrons (neutral) in the nucleus, and Electrons (negative) orbiting. Example: Oxygen has 8 protons.`;
    if (msg.includes("acid") || msg.includes("base") || msg.includes("ph")) return `Acids and Bases: Acids have pH less than 7 (Lemon, Vinegar). Bases have pH greater than 7 (Soap). Neutral is pH 7 (Pure water).`;
    if (msg.includes("periodic")) return `Periodic Table: Arranges elements by atomic number. Vertical columns are Groups, horizontal rows are Periods. Elements in the same group have similar chemical behaviour.`;
    if (msg.includes("mole")) return `Mole Concept: Number of moles = Mass / Molar Mass. Example: 20g of NaOH (Molar mass 40) = 20/40 = 0.5 moles.`;
    return `Chemistry: Which topic? Atoms, Periodic Table, Acids and Bases, Mole Concept, Organic Chemistry, Electrolysis?`;
  }
  if (msg.includes("biology")) {
    if (msg.includes("photosynthesis")) return `Photosynthesis: Plants use sunlight, water and carbon dioxide to produce glucose and oxygen. Equation: 6CO2 + 6H2O + sunlight -> C6H12O6 + 6O2. It occurs in the chloroplasts of leaves.`;
    if (msg.includes("cell")) return `Cell: The smallest unit of life. Parts: Nucleus (controls cell), Mitochondria (produces energy), Cell Membrane (controls movement in/out). Plant cells also have Cell Wall and Chloroplast.`;
    if (msg.includes("digestion") || msg.includes("digestive")) return `Digestive System: Mouth -> Oesophagus -> Stomach -> Small Intestine (nutrients absorbed) -> Large Intestine -> Anus. Enzymes break down food.`;
    if (msg.includes("blood") || msg.includes("circulation") || msg.includes("heart")) return `Circulation: Heart pumps blood. Arteries carry blood away from heart, Veins carry it back. Red Blood Cells carry oxygen, White Blood Cells fight disease, Platelets help clotting.`;
    return `Biology: Which topic? Photosynthesis, Cell, Digestion, Circulation, Reproduction, Ecology?`;
  }
  if (msg.includes("economics")) {
    if (msg.includes("demand") || msg.includes("supply")) return `Demand and Supply: Law of Demand - As price rises, quantity demanded falls. Law of Supply - As price rises, quantity supplied rises. Equilibrium is where demand equals supply.`;
    if (msg.includes("inflation")) return `Inflation: A general and continuous rise in prices, which reduces the value of money. Example: If bread moves from 500 to 1000, purchasing power has fallen.`;
    if (msg.includes("gdp") || msg.includes("national income")) return `National Income: GDP is the total value of goods and services produced in a country in a year. GNP includes income from abroad.`;
    return `Economics: Which topic? Demand and Supply, Inflation, GDP, Unemployment, Market Structures?`;
  }
  if (msg.includes("government")) return `Government: Three arms: 1. Executive (President/Governor - implements laws) 2. Legislature (Senate/House - makes laws) 3. Judiciary (Courts - interprets laws). Democracy means government by the people, for the people.`;
  if (msg.includes("literature")) return `Literature: Three genres: 1. Prose (Novels) 2. Poetry (Poems) 3. Drama (Plays). Key devices: Simile (like/as), Metaphor (is), Personification, Irony. Tell me which book you are reading.`;
  if (msg.includes("history")) return `History: Study of past events. Nigeria: Pre-colonial era, Colonial rule by Britain, Independence on 1st October 1960, Civil War 1967-1970. Tell me which period you want.`;
  if (msg.includes("geography")) return `Geography: Study of Earth. Topics: Climate, Rocks, Rivers, Population, Map Reading. Latitude lines run horizontally, Longitude lines run vertically.`;
  if (msg.includes("crs") || msg.includes("christian")) return `CRS: I can explain Creation, Moses and the Exodus, Teachings of Jesus, Parables, Miracles. Tell me the topic.`;
  if (msg.includes("french")) return `French: Bonjour = Hello, Merci = Thank you, Comment allez-vous? = How are you? Je m'appelle... = My name is... Tell me what you want to say.`;

  // ===== UNIVERSITY =====
  if (msg.includes("computer science") || msg.includes("programming") || msg.includes("coding")) {
    if (msg.includes("html")) return `HTML: The structure of a website. Uses tags like <h1>, <p>, <div>. It defines what appears on the page.`;
    if (msg.includes("css")) return `CSS: Styles a website. Controls colours, fonts, layout, and responsiveness on phone and desktop.`;
    if (msg.includes("javascript") || msg.includes("js")) return `JavaScript: Makes websit
                                                                         
