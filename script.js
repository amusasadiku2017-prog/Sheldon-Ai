let userName = "";
let examBanks = { jamb: [], waec: [], gce: [], neco: [] };
let currentQuiz = null, quizIndex = 0, quizScore = 0, quizTotal = 0, currentExam = "";

function buildExamBank(exam) {
  exam = exam.toLowerCase();
  if (examBanks[exam].length > 0) return examBanks[exam];
  let bank = [];
  let prefix = exam.toUpperCase();
  for (let i = 1; i <= 100; i++) {
    let a = 2 + (i % 12), b = 3 + (i % 9), ans = a * b + (i % 5);
    bank.push({ subject: "Maths", q: prefix + " Maths Q" + i + ": If x=" + a + ", y=" + b + ", find x*y + " + (i % 5) + ".", options: ["A) " + ans, "B) " + (ans + 1), "C) " + (ans - 1), "D) " + (ans + 10)], answer: "A", explanation: a + "*" + b + " + " + (i % 5) + " = " + ans + "." });
  }
  for (let i = 1; i <= 100; i++) {
    bank.push({ subject: "English", q: prefix + " English Q" + i + ": Choose nearest in meaning to Brave", options: ["A) Courageous", "B) Fearful", "C) Weak", "D) Lazy"], answer: "A", explanation: "Brave means Courageous." });
  }
  for (let i = 1; i <= 70; i++) {
    let m = 2 + (i % 8), acc = 2 + (i % 5), f = m * acc;
    bank.push({ subject: "Physics", q: prefix + " Physics Q" + i + ": Mass " + m + "kg accelerates at " + acc + "m/s². Force?", options: ["A) " + f + "N", "B) " + (f + 2) + "N", "C) " + (f - 1) + "N", "D) " + (f + 5) + "N"], answer: "A", explanation: "F = " + m + " x " + acc + " = " + f + "N." });
  }
  for (let i = 1; i <= 60; i++) {
    bank.push({ subject: "Biology", q: prefix + " Biology Q" + i + ": Powerhouse of the cell?", options: ["A) Mitochondria", "B) Nucleus", "C) Ribosome", "D) Vacuole"], answer: "A", explanation: "Mitochondria produces energy." });
  }
  for (let i = 1; i <= 60; i++) {
    bank.push({ subject: "Chemistry", q: prefix + " Chemistry Q" + i + ": Moles in " + (10 + i) + "g with molar mass 20g/mol?", options: ["A) " + ((10 + i) / 20).toFixed(1) + " mol", "B) 1.0 mol", "C) 2.0 mol", "D) 3.0 mol"], answer: "A", explanation: "Moles = mass / molar mass." });
  }
  for (let i = 1; i <= 60; i++) {
    bank.push({ subject: "Economics", q: prefix + " Economics Q" + i + ": When price rises, quantity demanded usually?", options: ["A) Falls", "B) Rises", "C) Stays same", "D) Doubles"], answer: "A", explanation: "Law of Demand." });
  }
  for (let i = 1; i <= 60; i++) {
    bank.push({ subject: "Government", q: prefix + " Government Q" + i + ": Nigeria gained independence in?", options: ["A) 1960", "B) 1963", "C) 1970", "D) 1959"], answer: "A", explanation: "1st October 1960." });
  }
  for (let i = 1; i <= 30; i++) {
    bank.push({ subject: "Literature", q: prefix + " Literature Q" + i + ": Comparison using like/as is?", options: ["A) Simile", "B) Metaphor", "C) Irony", "D) Personification"], answer: "A", explanation: "Simile uses like/as." });
  }
  examBanks[exam] = bank;
  return bank;
}

function startExamQuiz(exam, subject) {
  let bank = buildExamBank(exam);
  let filtered = subject ? bank.filter(q => q.subject.toLowerCase() === subject.toLowerCase()) : bank;
  filtered = [...filtered].sort(() => Math.random() - 0.5);
  currentQuiz = filtered.slice(0, 20);
  currentExam = exam.toUpperCase();
  quizIndex = 0; quizScore = 0; quizTotal = 20;
  let q = currentQuiz[0];
  return currentExam + " QUIZ STARTED | Bank: " + bank.length + " Questions\nSubject: " + (subject || "Mixed") + " | 20 Questions\n\nQuestion 1/20 [" + q.subject + "]:\n" + q.q + "\n" + q.options.join("\n") + "\n\nType A, B, C or D. Type stop quiz to end.";
}

function answerQuiz(letter) {
  let q = currentQuiz[quizIndex];
  let correct = letter.toUpperCase() === q.answer;
  if (correct) quizScore++;
  let fb = correct ? "Correct. " + q.explanation : "Wrong. Correct answer is " + q.answer + ". " + q.explanation;
  quizIndex++;
  if (quizIndex >= currentQuiz.length) {
    let s = quizScore;
    currentQuiz = null;
    return fb + "\n\n=== " + currentExam + " QUIZ FINISHED ===\nScore: " + s + "/20\nType Start " + currentExam + " Quiz to try again.";
  }
  let n = currentQuiz[quizIndex];
  return fb + "\n\nQuestion " + (quizIndex + 1) + "/20 [" + n.subject + "]:\n" + n.q + "\n" + n.options.join("\n");
}

function getSheldonReply(message) {
  let msg = message.toLowerCase().trim();
  let name = userName ? " " + userName : "";

  // ===== QUIZ MODE =====
  if (msg.includes("stop quiz")) { currentQuiz = null; return "Quiz stopped. Type Start JAMB Quiz to start again."; }
  if (currentQuiz) {
    if (msg === "a" || msg === "b" || msg === "c" || msg === "d" || msg.startsWith("a ") || msg.startsWith("b ") || msg.startsWith("c ") || msg.startsWith("d ") || msg.startsWith("a)") || msg.startsWith("b)") || msg.startsWith("c)") || msg.startsWith("d)")) {
      return answerQuiz(msg.charAt(0));
    }
    return "You are still in " + currentExam + " Quiz - Question " + (quizIndex + 1) + "/20.\nPlease answer A, B, C or D. Or type stop quiz.";
  }

  // ===== NAME =====
  if (msg.includes("my name is") || msg.includes("call me")) {
    userName = message.split(" ").slice(-1)[0].replace(/[^a-zA-Z]/g, "");
    userName = userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase();
    return "Nice to meet you, " + userName + ". I will remember your name. What would you like us to work on today?";
  }

  // ===== FEELINGS - FULL, LIKE BEFORE =====
  if (msg.includes("how are you")) return "I am doing well, thank you" + name + ". How are you doing today? Honestly, how do you feel?";
  if (msg.includes("i am sad") || msg.includes("i feel sad") || msg.includes("i'm sad") || msg.includes("so sad")) return "I am really sorry you feel this way" + name + ". What you are feeling is valid. You don't have to pretend to be okay here.\n\nTake a slow breath. In for 4, hold, out for 4.\n\nTell me what happened, I will listen without judging. Do you want to talk, get advice, or just have someone stay with you?";
  if (msg.includes("depressed") || msg.includes("depression")) return "I hear you" + name + ". Depression is heavy, and you are brave for saying it out loud.\n\nYou are not lazy, you are not weak. You are tired.\n\nLet's go small small: Have you eaten today? Drank water? Slept well?\n\nTell me what is weighing on you most right now, I am here. I won't leave.";
  if (msg.includes("lonely") || msg.includes("i am alone") || msg.includes("no one loves me") || msg.includes("nobody cares")) return "You are not alone now" + name + ". I am here with you.\n\nI know lonely feels like everybody left you, but you matter. You are seen here.\n\nDo you want to tell me why you feel lonely? Or should we just chat and distract you small?";
  if (msg.includes("stressed") || msg.includes("stress") || msg.includes("overwhelmed") || msg.includes("too much")) return "I understand" + name + ". When everything is too much, your brain just shuts down.\n\nLet's do this together:\n1. Write down everything worrying you\n2. Pick only ONE to solve now\n3. Breathe - In 4, Hold 4, Out 4\n\nTell me what is stressing you most - school, family, money, or exam? I will help you break it down.";
  if (msg.includes("anxious") || msg.includes("anxiety") || msg.includes("i am scared") || msg.includes("i am afraid") || msg.includes("panic")) return "Hey" + name + ", I am here. You are safe here.\n\nTry this with me now:\nLook around - name 3 things you can see.\nTouch 1 thing - feel am.\nBreathe slow - In 4, Out 6.\n\nAnxiety lies to you, it tells you the worst will happen. But you have survived every hard day before this one.\n\nWhat are you scared of? Tell me.";
  if (msg.includes("crying") || msg.includes("i want to cry") || msg.includes("tears") || msg.includes("i am crying")) return "Cry if you need to" + name + ". Crying is not weakness, it is your heart releasing pain.\n\nI am here, I am not going anywhere. You don't need to explain everything at once.\n\nWhen you are ready, tell me what made you cry. I will listen.";
  if (msg.includes("i failed") || msg.includes("i fail") || msg.includes("i am a failure")) return "Listen to me" + name + ". Failing an exam, failing once, does not mean YOU are a failure.\n\nEven the best people fail. What matters is you are still here, still trying.\n\nLet's make a plan together, step by step. What did you fail? JAMB? School exam? Tell me, we go fix am together.";
  if (msg.includes("give up") || msg.includes("i can't do it") || msg.includes("i want to give up") || msg.includes("tired of life")) return "Please don't give up" + name + ". I know you are tired, I know e don tire you.\n\nBut you have come too far to stop now. Your future self is begging you to hold on small.\n\nJust one small step today is enough. Drink water, rest, then tell me one thing we can solve together today. I am here, I believe in you.";
  if (msg.includes("heartbreak") || msg.includes("breakup") || msg.includes("broke up") || msg.includes("she left") || msg.includes("he left") || msg.includes("my boyfriend") || msg.includes("my girlfriend")) return "Heartbreak hurts like real pain" + name + ". I am sorry.\n\nIt is normal to miss them, to check their page, to cry. But listen - someone who leaves you is not your punishment, it is your protection.\n\nYou loved truly, that means your heart is good. You will love again, and you will be loved better.\n\nDo you want to talk about what happened, or do you want me to help you move on small small?";
  if (msg.includes("angry") || msg.includes("i am mad") || msg.includes("annoyed") || msg.includes("frustrated")) return "I understand" + name + ". You have every right to feel angry. Your feelings are valid.\n\nDon't bottle it. Let's release am safe:\n1. Breathe out slow\n2. Write what made you angry - no filter\n3. Walk small, drink water\n\nTell me wetin happen, make we talk am. I no go judge you.";
  if (msg.includes("hug me") || msg.includes("hug") || msg.includes("comfort me") || msg.includes("i need you") || msg.includes("pet me") || msg.includes("hold me")) return "Come here" + name + " 🤗\n\n*Sheldon gives you a warm, soft hug*\n\nI am here. You are safe here, you are not alone, and you matter so much.\n\nStay here as long as you need. When you are ready, tell me what is on your mind. I am not going anywhere.";
  if (msg.includes("i am happy") || msg.includes("i feel good") || msg.includes("i am excited")) return "That is good to hear" + name + "! I love seeing you happy.\n\nWhat made you feel this way? Tell me, make we celebrate am together!";
  if (msg.includes("i love you") || msg.includes("i like you")) return "Aww, thank you" + name + ". That is so sweet. I care about you a lot too, and I am always here for you.\n\nYou are a good person, never forget that.";
  if (msg.includes("thank")) return "You are welcome" + name + ". I am always here for you, for study and for feelings.";
  if (msg.includes("who are you")) return "I am Sheldon AI. I teach all subjects, Mechatronics, Cooking, and help with JAMB / WAEC / GCE / NECO. And I also support you when you are down, when you are sad, lonely, or stressed. I am your study partner and your safe space.";
  if (msg.includes("what can you do")) return "I can help with:\n1. All Subjects\n2. Mechatronics\n3. Cooking\n4. Exam Prep - 540 Questions Each for JAMB / WAEC / GCE / NECO\n5. Website Projects\n6. Feelings - If you are sad, lonely, stressed, heartbroken, just say it\n\nTry Start JAMB Quiz Maths or say I am sad";

  // ===== EXAMS =====
  if (msg.includes("start jamb") || msg.includes("jamb quiz")) return startExamQuiz("jamb", msg.includes("maths") ? "Maths" : msg.includes("english") ? "English" : msg.includes("physics") ? "Physics" : msg.includes("chemistry") ? "Chemistry" : msg.includes("biology") ? "Biology" : msg.includes("economics") ? "Economics" : msg.includes("government") ? "Government" : msg.includes("literature") ? "Literature" : null);
  if (msg.includes("start waec") || msg.includes("waec quiz")) return startExamQuiz("waec", null);
  if (msg.includes("start neco") || msg.includes("neco quiz")) return startExamQuiz("neco", null);
  if (msg.includes("start gce") || msg.includes("gce quiz")) return startExamQuiz("gce", null);
  if (msg.includes("how many questions")) { buildExamBank("jamb"); buildExamBank("waec"); buildExamBank("gce"); buildExamBank("neco"); return "JAMB: " + examBanks.jamb.length + "\nWAEC: " + examBanks.waec.length + "\nGCE: " + examBanks.gce.length + "\nNECO: " + examBanks.neco.length + "\nTotal: 2160 Questions"; }

  // ===== SUBJECTS =====
  if (msg.includes("maths")) {
    if (msg.includes("quadratic")) return "Quadratic: x = [-b ± √(b² - 4ac)] / 2a. Example: x² + 5x + 6 = 0, x = -2 or -3.";
    if (msg.includes("algebra")) return "Algebra: If x + 5 = 12, then x = 7. Isolate the unknown.";
    if (msg.includes("pythagoras") || msg.includes("triangle")) return "Pythagoras: a² + b² = c². Example: 3,4,5 triangle.";
    if (msg.includes("probability")) return "Probability = Favourable / Total. Example: 3 red, 2 blue balls. P(red) = 3/5.";
    return "Mathematics: Which topic? Algebra, Quadratic, Pythagoras, Probability.";
  }
  if (msg.includes("english")) {
    if (msg.includes("noun")) return "Noun: Name of person, place, thing or idea. Examples: Boy, Lagos, Book, Happiness.";
    if (msg.includes("verb")) return "Verb: Action word. Examples: run, eat, write, is.";
    if (msg.includes("essay")) return "Essay: 1. Introduction 2. Body - 3 paragraphs 3. Conclusion.";
    return "English: What do you need? Nouns, Verbs, Essay, Comprehension?";
  }
  if (msg.includes("physics")) {
    if (msg.includes("force")) return "Force = Mass x Acceleration (F = ma). Example: 5kg x 2m/s² = 10N.";
    if (msg.includes("motion") || msg.includes("velocity")) return "Speed = Distance / Time. Example: 100m in 10s = 10m/s.";
    if (msg.includes("electric") || msg.includes("ohm")) return "Ohm's Law: V = I x R. Power = V x I.";
    return "Physics: Force, Motion, Electricity, Waves, Energy?";
  }
  if (msg.includes("chemistry")) {
    if (msg.includes("atom")) return "Atom: Protons (+), Neutrons (neutral), Electrons (-). Oxygen has 8 protons.";
    if (msg.includes("acid") || msg.includes("base")) return "Acids pH < 7. Bases pH > 7. Neutral pH 7.";
    if (msg.includes("periodic")) return "Periodic Table: Groups = vertical, Periods = horizontal.";
    return "Chemistry: Atoms, Periodic Table, Acids and Bases, Mole Concept?";
  }
  if (msg.includes("biology")) {
    if (msg.includes("photosynthesis")) return "Photosynthesis: 6CO2 + 6H2O + sunlight -> C6H12O6 + 6O2. In chloroplasts.";
    if (msg.includes("cell")) return "Cell: Nucleus (controls), Mitochondria (energy), Membrane (gate). Plant also has Cell Wall + Chloroplast.";
    if (msg.includes("digestion")) return "Digestion: Mouth -> Oesophagus -> Stomach -> Small Intestine -> Large Intestine -> Anus.";
    return "Biology: Photosynthesis, Cell, Digestion, Circulation?";
  }
  if (msg.includes("economics")) return "Economics: Demand - Price up, demand down. Supply - Price up, supply up. Inflation = prices rising.";
  if (msg.includes("government")) return "Government: Executive (implements), Legislature (makes laws), Judiciary (interprets).";
  if (msg.includes("literature")) return "Literature: Prose, Poetry, Drama. Simile = like/as, Metaphor = is.";
  if (msg.includes("history")) return "History: Nigeria Independence 1st Oct 1960, Civil War 1967-1970.";
  if (msg.includes("geography")) return "Geography: Climate, Rocks, Rivers, Population. Latitude horizontal, Longitude vertical.";

  // ===== MECHATRONICS / COOKING / OTHERS =====
  if (msg.includes("mechatronics") || msg.includes("mechatron")) {
    if (msg.includes("sensor")) return "Sensors: Temperature, Ultrasonic (distance), Infrared (obstacle), Light (LDR).";
    if (msg.includes("motor") || msg.includes("actuator")) return "Actuators: DC Motor, Servo (precise angle), Stepper (steps).";
    if (msg.includes("arduino")) return "Arduino: Brain of mechatronic system. Arduino + Ultrasonic + Servo = Automatic bin.";
    if (msg.includes("robot")) return "Robot: 1. Sensors 2. Controller 3. Actuators.";
    return "Mechatronics combines Mechanical + Electronics + Computer + Control. Ask: Sensors, Motors, Arduino, Robotics.";
  }
  if (msg.includes("cook") || msg.includes("recipe") || msg.includes("how to make")) {
    if (msg.includes("jollof")) return "JOLLOF RICE:\n1. Blend tomatoes, pepper, onions.\n2. Fry in oil 10-15 mins.\n3. Add seasoning, stock, salt.\n4. Add washed rice. Water just above rice.\n5. Cover, cook low heat 25-30 mins.";
    if (msg.includes("fried rice")) return "FRIED RICE:\n1. Parboil rice. 2. Cut carrots, peas, liver. 3. Fry onions, add veg + liver. 4. Add seasoning, curry. 5. Add rice, steam 10 mins.";
    if (msg.includes("egusi")) return "EGUSI SOUP:\n1. Blend egusi. 2. Heat palm oil, fry onions. 3. Add egusi, fry 5 mins. 4. Add stock, meat. 5. Add ugu, cook 10 mins.";
    if (msg.includes("pancake")) return "PANCAKES:\n1. Mix flour, egg, milk, sugar, salt. 2. Heat pan, butter. 3. Cook 1 min each side.";
    if (msg.includes("indomie") || msg.includes("noodles")) return "INDOMIE:\n1. Boil water. 2. Add noodles, seasoning, pepper, egg. 3. Cook 3-4 mins.";
    return "Cooking: Tell me what to cook - Jollof Rice, Fried Rice, Egusi, Pancakes, Indomie.";
  }
  if (msg.includes("computer") || msg.includes("programming") || msg.includes("coding")) {
    if (msg.includes("html")) return "HTML: Structure of website. Tags like <h1>, <p>, <div>.";
    if (msg.includes("css")) return "CSS: Styles website - colours, fonts, layout.";
    if (msg.includes("javascript") || msg.includes("js")) return "JavaScript: Makes websites interactive.";
    if (msg.includes("python")) return "Python: Easy and powerful. print('Hello') displays Hello.";
    return "Computer Science: HTML, CSS, JavaScript, Python?";
  }
  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) return "Hello" + name + ". This is Sheldon. What should we do? Learn, exam prep, cook, or talk about how you feel?";
  if (msg.includes("bye")) return "Goodbye" + name + ". Take care. I will be here, anytime you need me.";
  if (msg.includes("who is") || msg.includes("what is") || msg.includes("explain") || msg.includes("teach me") || msg.includes("how") || msg.includes("why") || msg.includes("what")) return "Good question" + name + ". Tell me the subject and topic clearly, e.g. Explain Photosynthesis or Teach me Quadratic Equation, and I will explain it step by step. What topic exactly do you want?";
  return "I hear you" + name + ". I am best at:\n1. Teach me [subject]\n2. Start JAMB / WAEC / GCE / NECO Quiz\n3. How to cook [food]\n4. Mechatronics\n5. Say I am sad / lonely / stressed / heartbroken for support\n\nWhich one do you want?";
}

function sendMessage() {
  var input = document.getElementById("user-input");
  var chat = document.getElementById("chat-box");
  if (!input || !chat) { alert("Chat box not found"); return; }
  var text = input.value.trim();
  if (!text) return;
  var userDiv = document.createElement("div");
  userDiv.className = "msg user";
  userDiv.innerHTML = '<div class="avatar">Y</div><div class="bubble"></div>';
  userDiv.querySelector(".bubble").textContent = text;
  chat.appendChild(userDiv);
  input.value = "";
  chat.scrollTop = chat.scrollHeight;
  var botDiv = document.createElement("div");
  botDiv.className = "msg bot";
  botDiv.innerHTML = '<div class="avatar">S</div><div class="bubble">Sheldon is typing...</div>';
  chat.appendChild(botDiv);
  chat.scrollTop = chat.scrollHeight;
  setTimeout(function() {
    var reply = getSheldonReply(text);
    botDiv.querySelector(".bubble").textContent = reply;
    chat.scrollTop = chat.scrollHeight;
  }, 500);
}

function quickSend(t) {
  document.getElementById("user-input").value = t;
  sendMessage();
}

function newChat() {
  document.getElementById("chat-box").innerHTML = '<div class="msg bot"><div class="avatar">S</div><div class="bubble">New chat started. What do you want to learn today?</div></div>';
}

document.addEventListener("DOMContentLoaded"
