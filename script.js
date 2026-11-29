// ===== SHELDON AI - SEPARATE FILES - STANDARD CHATGPT STYLE =====
let userName = "";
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
    bank.push({ subject: "Literature", q: `${prefix} Literature Q${i}: A comparison using "like" or "as" is called?`, options: [`A) Simile`, `B) Metaphor`, `C) Irony`, `D) Personification`], answer: "A", explanation: `Simile uses like/as.` });
  }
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
  return `${currentExam} QUIZ STARTED | Bank: ${bank.length} Questions\nSubject: ${subject || "Mixed"} | 20 Questions\n\nQuestion 1/${quizTotal} [${q.subject}]:\n${q.q}\n${q.options.join("\n")}\n\nType A, B, C or D. Type "stop quiz" to end.`;
}

function answerQuiz(letter) {
  if (!currentQuiz) return `No quiz running. Type "Start JAMB Quiz" to begin.`;
  let q = currentQuiz[quizIndex];
  let correct = letter.toUpperCase() === q.answer;
  if (correct) quizScore++;
  let feedback = correct ? `Correct. ${q.explanation}` : `Wrong. Correct answer is ${q.answer}. ${q.explanation}`;
  quizIndex++;
  if (quizIndex >= currentQuiz.length) {
    let s = quizScore, t = quizTotal;
    currentQuiz = null;
    return `${feedback}\n\n=== ${currentExam} QUIZ FINISHED ===\nYour Score: ${s}/${t}\n${s >= t*0.7 ? "Excellent. You are ready." : s >= t*0.5 ? "Good. Keep practising." : "Keep working. Practise 20 questions daily."}\n\nType "Start ${currentExam} Quiz" to try again.`;
  }
  let next = currentQuiz[quizIndex];
  return `${feedback}\n\nQuestion ${quizIndex+1}/${quizTotal} [${next.subject}]:\n${next.q}\n${next.options.join("\n")}`;
}

function getSheldonReply(message) {
  let msg = message.toLowerCase().trim();
  let name = userName ? ` ${userName}` : "";

  // QUIZ MODE - STAYS IN QUIZ - FIXED
  if (msg.includes("stop quiz")) {
    let s = quizScore, t = quizTotal;
    currentQuiz = null;
    return `Quiz stopped. Your score was ${s}/${t}. Type "Start JAMB Quiz" to start again.`;
  }
  if (currentQuiz) {
    let clean = msg.trim();
    if (clean === "a" || clean === "b" || clean === "c" || clean === "d" || clean.startsWith("a ") || clean.startsWith("b ") || clean.startsWith("c ") || clean.startsWith("d ") || clean.startsWith("a)") || clean.startsWith("b)") || clean.startsWith("c)") || clean.startsWith("d)") || clean.startsWith("a.") || clean.startsWith("b.") || clean.startsWith("c.") || clean.startsWith("d.") || clean.startsWith("option a") || clean.startsWith("option b") || clean.startsWith("option c") || clean.startsWith("option d")) {
      let letter = clean.charAt(0);
      if (clean.startsWith("option")) letter = clean.charAt(7);
      return answerQuiz(letter);
    }
    return `You are still in ${currentExam} Quiz - Question ${quizIndex+1}/${quizTotal}.\n\nPlease answer with A, B, C or D.\n\nOr type "stop quiz" if you want to stop the quiz and ask another question.`;
  }

  if (msg.includes("my name is") || msg.includes("call me")) {
    let n = message.split(" ").slice(-1)[0].replace(/[^a-zA-Z]/g, "");
    userName = n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
    return `Nice to meet you, ${userName}. I will remember your name. What would you like us to work on today?`;
  }
  if (msg.includes("how are you")) return `I am doing well, thank you${name}. How are you doing today?`;
  if (msg.includes("i am sad") || msg.includes("i feel sad") || msg.includes("depressed") || msg.includes("i am lonely") || msg.includes("i am stressed")) {
    return `I am really sorry you feel this way${name}. What you are feeling is valid. Take a slow breath. In for 4 seconds, hold, out for 4 seconds. Tell me what happened, I will listen without judging. Do you want to talk, get advice, or just have someone stay with you?`;
  }
  if (msg.includes("i failed") || msg.includes("i am tired") || msg.includes("give up")) return `I understand${name}. Failing does not mean you are a failure. Let us make a plan together, step by step. Just one small step is enough. I am here.`;
  if (msg.includes("hug me") || msg.includes("comfort me") || msg.includes("i need you") || msg.includes("pet me")) return `I am here${name}. You are safe here, you are not alone, and you matter. Take your time. When you are ready, tell me what is on your mind.`;
  if (msg.includes("i am happy")) return `That is good to hear${name}. What made you feel this way?`;
  if (msg.includes("thank")) return `You are welcome${name}. I am always here.`;
  if (msg.includes("who are you")) return `I am Sheldon AI. I teach all subjects, Mechatronics, Cooking, and help with JAMB / WAEC / GCE / NECO. I also support you when you are down.`;
  if (msg.includes("what can you do")) return `I can help with:\n1. All Subjects\n2. Mechatronics\n3. Cooking\n4. Exam Prep - 540 Questions Each for JAMB / WAEC / GCE / NECO\n5. Website Projects\n6. Support when sad\n\nTry "Start JAMB Quiz Maths" or "How to cook Jollof Rice"`;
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
  if (msg.includes("how many questions") || msg.includes("500")) {
    buildExamBank("jamb"); buildExamBank("waec"); buildExamBank("gce"); buildExamBank("neco");
    return `JAMB: ${examBanks.jamb.length}\nWAEC: ${examBanks.waec.length}\nGCE: ${examBanks.gce.length}\nNECO: ${examBanks.neco.length}\nTotal: 2160 Questions\n\nType "Start WAEC Quiz Maths" to begin.`;
  }
  if (msg.includes("likely jamb") || msg.includes("likely waec")) return `Likely topics: Maths - Quadratic, Logarithms, Trigonometry. English - Concord, Antonyms. Physics - Force, Ohm's Law. Biology - Cell, Photosynthesis. Type "Start JAMB Quiz" to practise.`;
  if (msg.includes("maths") || msg.includes("mathematics")) {
    if (msg.includes("algebra")) return `Algebra: If x + 5 = 12, then x = 7. Isolate the unknown.`;
    if (msg.includes("quadratic")) return `Quadratic: x = [-b ± √(b² - 4ac)] / 2a. Example: x² + 5x + 6 = 0, x = -2 or -3.`;
    if (msg.includes("pythagoras") || msg.includes("triangle")) return `Pythagoras: a² + b² = c². Example: 3,4,5 triangle.`;
    if (msg.includes("probability")) return `Probability = Favourable / Total. Example: 3 red, 2 blue balls. P(red) = 3/5.`;
    return `Mathematics: Which topic? Algebra, Quadratic, Pythagoras, Trigonometry, Probability.`;
  }
  if (msg.includes("english")) {
    if (msg.includes("noun")) return `Noun: Name of person, place, thing or idea. Examples: Boy, Lagos, Book, Happiness.`;
    if (msg.includes("verb")) return `Verb: Action word. Examples: run, eat, write, is.`;
    if (msg.includes("essay")) return `Essay: 1. Introduction 2. Body - 3 paragraphs with points + examples 3. Conclusion.`;
    return `English: What do you need? Nouns, Verbs, Essay, Comprehension?`;
  }
  if (msg.includes("physics")) {
    if (msg.includes("force")) return `Force = Mass x Acceleration (F = ma). Example: 5kg x 2m/s² = 10N.`;
    if (msg.includes("motion") || msg.includes("velocity")) return `Speed = Distance / Time. Example: 100m in 10s = 10m/s.`;
    if (msg.includes("electric") || msg.includes("ohm")) return `Ohm's Law: V = I x R. Power = V x I.`;
    return `Physics: Force, Motion, Electricity, Waves, Energy?`;
  }
  if (msg.includes("chemistry")) {
    if (msg.includes("atom")) return `Atom: Protons (+), Neutrons (neutral), Electrons (-). Oxygen has 8 protons.`;
    if (msg.includes("acid") || msg.includes("base")) return `Acids pH < 7. Bases pH > 7. Neutral pH 7.`;
    if (msg.includes("periodic")) return `Periodic Table: Groups = vertical, Periods = horizontal. Same group = similar behaviour.`;
    return `Chemistry: Atoms, Periodic Table, Acids and Bases, Mole Concept?`;
  }
  if (msg.includes("biology")) {
    if (msg.includes("photosynthesis")) return `Photosynthesis: 6CO2 + 6H2O + sunlight -> C6H12O6 + 6O2. In chloroplasts.`;
    if (msg.includes("cell")) return `Cell: Nucleus (controls), Mitochondria (energy), Membrane (gate). Plant also has Cell Wall + Chloroplast.`;
    if (msg.includes("digestion")) return `Digestion: Mouth -> Oesophagus -> Stomach -> Small Intestine -> Large Intestine -> Anus.`;
    return `Biology: Photosynthesis, Cell, Digestion, Circulation?`;
  }
  if (msg.includes("economics")) {
    if (msg.includes("demand") || msg.includes("supply")) return `Demand: Price up, demand down. Supply: Price up, supply up. Equilibrium where they meet.`;
    if (msg.includes("inflation")) return `Inflation: General rise in prices, money loses value.`;
    return `Economics: Demand/Supply, Inflation, GDP?`;
  }
  if (msg.includes("government")) return `Government: Executive (implements), Legislature (makes laws), Judiciary (interprets).`;
  if (msg.includes("literature")) return `Literature: Prose, Poetry, Drama. Simile = like/as, Metaphor = is.`;
  if (msg.includes("history")) return `History: Nigeria Independence 1st Oct 1960, Civil War 1967-1970.`;
  if (msg.includes("geography")) return `Geography: Climate, Rocks, Rivers, Population. Latitude horizontal, Longitude vertical.`;
  if (msg.includes("computer science") || msg.includes("programming") || msg.includes("coding")) {
    if (msg.includes("html")) return `HTML: Structure of website. Tags like <h1>, <p>, <div>.`;
    if (msg.includes("css")) return `CSS: Styles website - colours, fonts, layout.`;
    if (msg.includes("javascript") || msg.includes("js")) return `JavaScript: Makes websites interactive. Handles clicks, chatbots.`;
    if (msg.includes("python")) return `Python: Easy and powerful. print("Hello") displays Hello.`;
    return `Computer Science: HTML, CSS, JavaScript, Python, Data Structures?`;
  }
  if (msg.includes("medicine") || msg.includes("nursing") || msg.includes("anatomy")) {
    if (msg.includes("heart")) return `Heart: 4 chambers. Pumps oxygenated blood to body, deoxygenated to lungs.`;
    if (msg.includes("brain")) return `Brain: Cerebrum (thinking), Cerebellum (balance), Medulla (breathing).`;
    return `Medicine: Anatomy, Heart, Brain, Blood?`;
  }
  if (msg.includes("law")) {
    if (msg.includes("contract")) return `Contract needs: Offer, Acceptance, Consideration, Intention, Capacity.`;
    if (msg.includes("constitution")) return `Constitution is supreme law. Nigeria 1999 Constitution is supreme.`;
    return `Law: Contract, Constitutional, Criminal?`;
  }
  if (msg.includes("engineering")) {
    if (msg.includes("electrical")) return `Electrical: V=IR, Power = V x I. Circuits, motors.`;
    if (msg.includes("civil")) return `Civil: Buildings, roads, bridges. Structures, Surveying.`;
    if (msg.includes("mechanical")) return `Mechanical: Machines, engines, thermodynamics.`;
    return `Engineering: Electrical, Civil, Mechanical?`;
  }
  if (msg.includes("accounting") || msg.includes("business")) {
    if (msg.includes("balance sheet")) return `Balance Sheet: Assets = Liabilities + Equity.`;
    if (msg.includes("profit")) return `Profit = Revenue - Expenses.`;
    return `Accounting: Balance Sheet, Profit, Marketing?`;
  }
  if (msg.includes("psychology")) return `Psychology: Mind and behaviour. Learning, Memory, Personality.`;
  if (msg.includes("sociology")) return `Sociology: Society. Culture, Family, Education, Crime.`;
  if (msg.includes("mass communication") || msg.includes("journalism")) return `Mass Communication: TV, Radio, Newspaper, Social Media. News must be Accurate, Balanced, Clear.`;
  if (msg.includes("mechatronics") || msg.includes("mechatron")) {
    if (msg.includes("sensor")) return `Sensors: Temperature, Ultrasonic (distance), Infrared (obstacle), Light (LDR).`;
    if (msg.includes("motor") || msg.includes("actuator")) return `Actuators: DC Motor, Servo (precise angle), Stepper (steps). Sensors sense, Actuators act.`;
    if (msg.includes("arduino")) return `Arduino: Brain of mechatronic system. Arduino + Ultrasonic + Servo = Automatic bin.`;
    if (msg.includes("robot")) return `Robot: 1. Sensors 2. Controller 3. Actuators. Steps: Define task, select parts, connect, code, test.`;
    return `Mechatronics combines Mechanical + Electronics + Computer + Control. Ask: Sensors, Motors, Arduino, Robotics.`;
  }
  if (msg.includes("cook") || msg.includes("recipe") || msg.includes("how to make")) {
    if (msg.includes("jollof")) return `JOLLOF RICE:\n1. Blend tomatoes, pepper, onions.\n2. Fry in oil 10-15 mins.\n3. Add seasoning, stock, salt.\n4. Add washed rice. Water just above rice.\n5. Cover, cook low heat 25-30 mins.\n6. Serve with chicken.`;
    if (msg.includes("fried rice")) return `FRIED RICE:\n1. Parboil rice. 2. Cut carrots, peas, liver. 3. Fry onions, add veg + liver. 4. Add seasoning, curry. 5. Add rice, steam 10 mins.`;
    if (msg.includes("egusi")) return `EGUSI SOUP:\n1. Blend egusi. 2. Heat palm oil, fry onions. 3. Add egusi, fry 5 mins. 4. Add stock, meat. 5. Add ugu, cook 10 mins.`;
    if (msg.includes("pancake")) return `PANCAKES:\n1. Mix flour, egg, milk, sugar, salt. 2. Heat pan, butter. 3. Cook 1 min each side.`;
    if (msg.includes("indomie") || msg.includes("noodles")) return `INDOMIE:\n1. Boil water. 2. Add noodles, seasoning, pepper, egg. 3. Cook 3-4 mins.`;
    return `Cooking: Tell me what to cook - Jollof Rice, Fried Rice, Egusi, Pancakes, Indomie.`;
  }
  if (msg.includes("create a website") || msg.includes("build a website")) return `Steps: 1. Plan 2. Create index.html, style.css, script.js 3. Add structure 4. Style it 5. Add JS 6. Test 7. Push to GitHub Pages.`;
  if (msg.includes("assignment")) return `Tell me your assignment question exactly, subject and topic, I will help you solve it step by step.`;
  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) return `Hello${name}. This is Sheldon. What should we do? Learn, exam prep, cook, or build a project?`;
  if (msg.includes("bye")) return `Goodbye${name}. Take care. I will be here.`;
  if (msg.includes("who is") || msg.includes("what is") || msg.includes("explain") || msg.includes("teach me") || msg.includes("how") || msg.includes("why") || msg.includes("what")) {
    return `Good question${name}. Tell me the subject and topic clearly, e.g. "Explain Photosynthesis" or "What is Gravity?" or "Teach me Quadratic Equation", and I will explain it step by step with examples. What topic exactly do you want?`;
  }
  return `I understand you said "${message}". I am still learning new topics. Right now I am best at:\n\n1. Teach me [Maths, English, Physics, Chemistry, Biology, etc.]\n2. Start JAMB / WAEC / GCE / NECO Quiz\n3. How to cook [Jollof, Egusi, etc.]\n4. Mechatronics\n5. Say "I am sad" for support\n\nWhich one do you want?`;
}

// SEND - GPT STYLE WITH TYPING
function sendMessage() {
  let input = document.getElementById("user-input");
  let chat = document.getElementById("chat-box");
  if (!input || !chat) return;
  let text = input.value.trim();
  if (!text) return;
  let userDiv = document.createElement("div");
  userDiv.className = "msg user";
  userDiv.innerHTML = `<div class="avatar">Y</div><div class="bubble">${text}</div>`;
  chat.appendChild(userDiv);
  input.value = "";
  input.style.height = "auto";
  chat.scrollTop = chat.scrollHeight;
  let botDiv = document.createElement("div");
  botDiv.className = "msg bot";
  botDiv.innerHTML = `<div class="avatar">S</div><div class="bubble typing">Sheldon is typing...</div>`;
  chat.appendChild(botDiv);
  chat.scrollTop = chat.scrollHeight;
  setTimeout(() => {
   
