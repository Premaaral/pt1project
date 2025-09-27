// Questions Data
const questionsData = {
  Engineering: [
    { question: "1.Which of these is a fundamental unit of electricity?", options: ["Newton", "Volt", "Pascal", "Joule"], answer: "Volt" },
    { question: "2.Which programming language is used for web development?", options: ["Python", "HTML", "C", "Excel"], answer: "HTML" },
    { question: "3.If x² - 5x + 6 = 0, what are the roots?", options: ["2 and 3", "1 and 6", "3 and 2", "None"], answer: "2 and 3" },
    { question: "4.Velocity-time graph of an object moving uniformly is a:", options: ["Line parallel to x-axis", "Line parallel to y-axis", "Parabola", "Circle"], answer: "Line parallel to x-axis" },
    { question: "5.If sin²θ + cos²θ = ?", options: ["0", "1", "2", "θ"], answer: "1" },
    { question: "6.Distance formula between two points (x1,y1) and (x2,y2) is:", options: ["√((x2-x1)²+(y2-y1)²)", "(x2-x1)²+(y2-y1)²", "x2-x1+y2-y1", "(x1+y1)-(x2+y2)"], answer: "√((x2-x1)²+(y2-y1)²)" },
    { question: "7.If acceleration is zero, velocity is:", options: ["Constant", "Increasing", "Decreasing", "None"], answer: "Constant" },
    { question: "8.Derivative of x² is:", options: ["2x", "x²", "x", "2"], answer: "2x" },
    { question: "9.Electric current unit is:", options: ["Ampere", "Volt", "Ohm", "Coulomb"], answer: "Ampere" },
    { question: "10.Binomial coefficient C(5,2) is:", options: ["10", "5", "20", "15"], answer: "10" },
    { question: "11.Force = mass × ?", options: ["Acceleration", "Velocity", "Time", "Momentum"], answer: "Acceleration" },
    { question: "12.Integration of dx/x is:", options: ["ln|x| + C", "x² + C", "1/x + C", "e^x + C"], answer: "ln|x| + C" },

    // ----- Coding / JavaScript -----
    { question: "13.Which of the following declares a variable in JS?", options: ["let x;", "var x;", "const x;", "All of these"], answer: "All of these" },
    { question: "14.JS is a __ language.", options: ["Server-side", "Client-side", "Both", "None"], answer: "Both" },
    { question: "15.Which of these is NOT a JS data type?", options: ["String", "Number", "Boolean", "Character"], answer: "Character" },
    { question: "16.How do you write a comment in JS?", options: ["// comment", "/* comment /", "# comment", "Both // and / /"], answer: "Both // and / */" },
    { question: "17.What will console.log(typeof []) output?", options: ["array", "object", "list", "undefined"], answer: "object" },
    { question: "18.Which method converts JSON to JS object?", options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.toJS()"], answer: "JSON.parse()" },
    { question: "19.Which operator is used for strict equality?", options: ["=", "==", "===", "!="], answer: "===" },
    { question: "20.How to create a function in JS?", options: ["function f(){}", "f = function(){}", "Both", "None"], answer: "Both" },
    { question: "21.Array length in JS can be accessed by:", options: ["array.size", "array.length", "array.len", "array.count"], answer: "array.length" },
    { question: "22.Which loop is guaranteed to run at least once?", options: ["for", "while", "do...while", "foreach"], answer: "do...while" },
    { question: "23.What is NaN in JS?", options: ["Not a Number", "Null", "0", "Undefined"], answer: "Not a Number" },
    { question: "24.Which keyword is used to handle errors?", options: ["try...catch", "throw", "finally", "All"], answer: "All" },
    { question: "25.How to declare a constant in JS?", options: ["const x = 10;", "let x = 10;", "var x = 10;", "x = 10;"], answer: "const x = 10;" },
    { question: "26.Which method adds elements to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: "push()" },
    { question: "27.What does '===' check in JS?", options: ["Value only", "Type only", "Value and Type", "Neither"], answer: "Value and Type" },
    { question: "28.Which keyword declares a variable globally?", options: ["var", "let", "const", "global"], answer: "var" },
    { question: "29.Which of these is a JS framework?", options: ["React", "Angular", "Vue", "All of these"], answer: "All of these" },
    { question: "30.Which event occurs when user clicks on an element?", options: ["onmouseover", "onclick", "onchange", "onload"], answer: "onclick" },
    { question: "31.What will alert(2+ '2') show?", options: ["4", "22", "NaN", "Error"], answer: "22" },
    { question: "32.How do you convert a string to number?", options: ["Number('123')", "parseInt('123')", "Both", "None"], answer: "Both" },
    { question: "33.Which is NOT a JS loop?", options: ["for", "while", "loop", "do...while"], answer: "loop" },
    { question: "34.Which keyword exits a loop immediately?", options: ["stop", "exit", "break", "return"], answer: "break" },
    { question: "35.JS is an abbreviation for?", options: ["Java Standard", "JavaScript", "JustScript", "JavaServer"], answer: "JavaScript" },
    { question: "36.Which method removes last element from array?", options: ["pop()", "push()", "shift()", "unshift()"], answer: "pop()" },
    { question: "37.Which is correct way to create an object?", options: ["var obj = {}", "var obj = Object()", "Both", "None"], answer: "Both" },
    { question: "38.What is the output of 3 > 2 && 2 > 1?", options: ["true", "false", "1", "0"], answer: "true" },
    { question: "39.Which symbol is used for comments?", options: ["//", "/* /", "#", "Both // and / /"], answer: "Both // and / */" },
  ],

  Medicine: [
    { question: "1.Which organ purifies blood in the human body?", options: ["Heart", "Liver", "Kidney", "Lungs"], answer: "Kidney" },
    { question: "2.What is the normal human body temperature?", options: ["98.6°F", "90°F", "102°F", "70°F"], answer: "98.6°F" },
    { question: "3.Unit of electric current is?", options: ["Ampere", "Volt", "Ohm", "Coulomb"], answer: "Ampere" },
    { question: "4.SI unit of Force is?", options: ["Newton", "Joule", "Pascal", "Watt"], answer: "Newton" },
    { question: "5.Acceleration due to gravity on Earth is approximately?", options: ["9.8 m/s²", "10 m/s²", "8.9 m/s²", "9.2 m/s²"], answer: "9.8 m/s²" },
    { question: "6.Speed of light in vacuum is?", options: ["3×10^8 m/s", "3×10^6 m/s", "3×10^5 km/s", "3×10^7 m/s"], answer: "3×10^8 m/s" },
    { question: "7.Ohm's law relates?", options: ["V=IR", "F=ma", "E=mc²", "P=VI"], answer: "V=IR" },

    // ----- Chemistry -----
    { question: "8.Atomic number of Oxygen is?", options: ["8", "16", "6", "12"], answer: "8" },
    { question: "9.pH of pure water is?", options: ["7", "0", "14", "1"], answer: "7" },
    { question: "10.HCl is a?", options: ["Acid", "Base", "Salt", "Oxide"], answer: "Acid" },
    { question: "11.Chemical formula of Glucose is?", options: ["C6H12O6", "CH4", "C2H5OH", "H2O"], answer: "C6H12O6" },
    { question: "12.Which gas is released during photosynthesis?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], answer: "Oxygen" },

    // ----- Biology -----
    { question: "13.Basic unit of life is?", options: ["Cell", "Atom", "Molecule", "Organ"], answer: "Cell" },
    { question: "14.Human heart has how many chambers?", options: ["4", "2", "3", "5"], answer: "4" },
    { question: "15.Blood group universal donor is?", options: ["O-", "O+", "AB+", "AB-"], answer: "O-" },
    { question: "16.Which organ produces insulin?", options: ["Pancreas", "Liver", "Kidney", "Heart"], answer: "Pancreas" },
    { question: "17.Human DNA is located in?", options: ["Nucleus", "Cytoplasm", "Mitochondria", "Ribosome"], answer: "Nucleus" },

    { question: "18.Which vitamin is essential for clotting?", options: ["Vitamin K", "Vitamin A", "Vitamin C", "Vitamin D"], answer: "Vitamin K" },
    { question: "19.Largest gland in human body?", options: ["Liver", "Pancreas", "Thyroid", "Kidney"], answer: "Liver" },
    { question: "20.Which blood cells fight infection?", options: ["WBC", "RBC", "Platelets", "Plasma"], answer: "WBC" },
    { question: "21.Which macronutrient provides maximum energy?", options: ["Fat", "Protein", "Carbohydrate", "Vitamin"], answer: "Fat" },
    { question: "22.Site of fertilization in human female?", options: ["Fallopian tube", "Ovary", "Uterus", "Vagina"], answer: "Fallopian tube" },

    // ----- Mix / General -----
    { question: "23.Bacteria responsible for tuberculosis?", options: ["Mycobacterium tuberculosis", "E. coli", "Streptococcus", "Salmonella"], answer: "Mycobacterium tuberculosis" },
    { question: "24.Osmosis is movement of?", options: ["Solvent", "Solute", "Water and Solute", "Particles"], answer: "Solvent" },
    { question: "25.Boiling point of water at 1 atm is?", options: ["100°C", "90°C", "120°C", "80°C"], answer: "100°C" },
    { question: "26.Which organ stores bile?", options: ["Gallbladder", "Liver", "Stomach", "Pancreas"], answer: "Gallbladder" },
    { question: "27.Which macromolecule is made of amino acids?", options: ["Protein", "Carbohydrate", "Lipid", "Nucleic acid"], answer: "Protein" },
    { question: "28.Which vitamin prevents scurvy?", options: ["Vitamin C", "Vitamin D", "Vitamin A", "Vitamin K"], answer: "Vitamin C" },
    { question: "29.Human brain largest part is?", options: ["Cerebrum", "Cerebellum", "Medulla", "Pons"], answer: "Cerebrum" },
    { question: "30.Which blood group is universal recipient?", options: ["AB+", "O-", "A+", "B+"], answer: "AB+" },
    { question: "31.Hormone controlling sleep cycle?", options: ["Melatonin", "Insulin", "Adrenaline", "Thyroxine"], answer: "Melatonin" },
    { question: "32.Nerve cell is called?", options: ["Neuron", "Axon", "Dendrite", "Synapse"], answer: "Neuron" },
    { question: "33.Which is the powerhouse of cell?", options: ["Mitochondria", "Nucleus", "Ribosome", "ER"], answer: "Mitochondria" },
    { question: "34.Gas exchange in lungs occurs at?", options: ["Alveoli", "Bronchi", "Trachea", "Diaphragm"], answer: "Alveoli" }
  ],
  Commerce: [
    { question: "1.What does GDP stand for?", options: ["Gross Domestic Product", "Global Domestic Policy", "Great Development Plan", "General Data Processing"], answer: "Gross Domestic Product" },
    { question: "2.Which is a liability?", options: ["Cash", "Debtors", "Bank Loan", "Stock"], answer: "Bank Loan" },
    { question: "3.The accounting equation is?", options: ["Assets = Liabilities + Capital", "Assets = Revenue + Expenses", "Capital = Assets + Liabilities", "Revenue = Income - Expenses"], answer: "Assets = Liabilities + Capital" },
    { question: "4.Depreciation means?", options: ["Decrease in value of asset", "Increase in revenue", "Payment to creditor", "None"], answer: "Decrease in value of asset" },
    { question: "5.Capital introduced by owner is recorded in?", options: ["Capital Account", "Revenue Account", "Drawings Account", "Expense Account"], answer: "Capital Account" },
    { question: "6.Liabilities are shown on which side of balance sheet?", options: ["Credit", "Debit", "Both", "None"], answer: "Credit" },
    { question: "7.Trial balance is prepared to?", options: ["Check arithmetical accuracy", "Calculate profit", "Record transactions", "Prepare cash book"], answer: "Check arithmetical accuracy" },

    // ----- Business Studies -----
    { question: "8.Management is the process of?", options: ["Planning, Organising, Staffing, Directing, Controlling", "Buying and Selling", "Accounting only", "Marketing only"], answer: "Planning, Organising, Staffing, Directing, Controlling" },
    { question: "9.Which function of management involves motivating employees?", options: ["Directing", "Controlling", "Planning", "Organising"], answer: "Directing" },
    { question: "10.Entrepreneur is a person who?", options: ["Starts business", "Invests in shares", "Works as employee", "Manages accounts"], answer: "Starts business" },
    { question: "11.A partnership is formed by?", options: ["Two or more persons", "One person", "Government only", "NGOs"], answer: "Two or more persons" },
    { question: "12.Decision-making is part of which function?", options: ["Planning", "Directing", "Controlling", "Staffing"], answer: "Planning" },

    // ----- Economics -----
    { question: "13.GDP stands for?", options: ["Gross Domestic Product", "General Domestic Policy", "Global Development Plan", "Gross Development Product"], answer: "Gross Domestic Product" },
    { question: "14.Which is an example of public sector?", options: ["Indian Railways", "Tata Motors", "Reliance", "Infosys"], answer: "Indian Railways" },
    { question: "15.Demand means?", options: ["Willingness and ability to buy goods", "Only willingness", "Only ability", "Government supply"], answer: "Willingness and ability to buy goods" },
    { question: "16.Law of demand states?", options: ["Price ↑ → Demand ↓", "Price ↑ → Demand ↑", "Price ↓ → Demand ↓", "Price constant → Demand ↑"], answer: "Price ↑ → Demand ↓" },
    { question: "17.Money market deals with?", options: ["Short-term funds", "Long-term funds", "Goods exchange", "Labor market"], answer: "Short-term funds" },

    // ----- Mix Accountancy/Business/Economics -----
    { question: "18.Assets which can be converted into cash within a year are called?", options: ["Current Assets", "Fixed Assets", "Tangible Assets", "Intangible Assets"], answer: "Current Assets" },
    { question: "19.Revenue is recognized when?", options: ["Earned", "Received", "Paid", "Recorded"], answer: "Earned" },
    { question: "20.Stock refers to?", options: ["Goods held for sale", "Capital invested", "Bank balance", "Accounts receivable"], answer: "Goods held for sale" },
    { question: "21.Which is a microeconomic concept?", options: ["Individual demand", "National income", "Inflation rate", "Fiscal policy"], answer: "Individual demand" },
    { question: "22.Which type of business organization has limited liability?", options: ["Private Limited Company", "Sole Proprietorship", "Partnership", "Joint Hindu Family"], answer: "Private Limited Company" },
    { question: "23.Drawings in accounting mean?", options: ["Withdrawal by owner", "Profit", "Expense", "Revenue"], answer: "Withdrawal by owner" },
    { question: "24.Fixed assets are shown on which side of balance sheet?", options: ["Debit", "Credit", "Both", "None"], answer: "Debit" },
    { question: "25.Inflation is rise in?", options: ["General price level", "Income only", "Demand only", "Supply only"], answer: "General price level" },
    { question: "26.Bank overdraft is an example of?", options: ["Liability", "Asset", "Expense", "Revenue"], answer: "Liability" },
    { question: "27.Franchise business is an example of?", options: ["Joint venture", "Sole proprietorship", "Partnership", "Public enterprise"], answer: "Joint venture" },
    { question: "28.Which is a primary function of business?", options: ["Production", "Marketing", "Accounting", "All"], answer: "Production" },
    { question: "29.Balance sheet shows?", options: ["Financial position at a point of time", "Profit of a period", "Cash flow", "Revenue earned"], answer: "Financial position at a point of time" },
    { question: "30.Elasticity of demand measures?", options: ["Responsiveness of demand to price change", "Supply change", "Revenue change", "Cost change"], answer: "Responsiveness of demand to price change" },
    { question: "31.Double-entry system records each transaction in?", options: ["Two accounts", "One account", "Three accounts", "Four accounts"], answer: "Two accounts" },
    { question: "32.Marketing involves?", options: ["Selling, Distribution, Promotion", "Accounting only", "Production only", "Finance only"], answer: "Selling, Distribution, Promotion" }
  ],
  Arts: [
    { question: "1.Who painted the Mona Lisa?", options: ["Picasso", "Leonardo da Vinci", "Michelangelo", "Van Gogh"], answer: "Leonardo da Vinci" },
    { question: "2.Shakespeare is famous for?", options: ["Novels", "Poems", "Plays", "Paintings"], answer: "Plays" },
   { question: "3.Who was the first emperor of India?", options: ["Ashoka", "Chandragupta Maurya", "Akbar", "Shivaji"], answer: "Chandragupta Maurya" },
    { question: "4.In which year did India gain independence?", options: ["1947", "1950", "1930", "1942"], answer: "1947" },
    { question: "5.The Battle of Plassey was fought in?", options: ["1757", "1761", "1857", "1707"], answer: "1757" },
    { question: "6.Who wrote 'The Discovery of India'?", options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhash Chandra Bose", "Rabindranath Tagore"], answer: "Jawaharlal Nehru" },
    { question: "7.Who founded the Maurya Empire?", options: ["Chandragupta Maurya", "Ashoka", "Harsha", "Bimbisara"], answer: "Chandragupta Maurya" },

    // ----- Geography -----
    { question: "8.Which is the longest river in India?", options: ["Ganga", "Godavari", "Brahmaputra", "Yamuna"], answer: "Ganga" },
    { question: "9.Mount Everest is located in?", options: ["Nepal", "India", "China", "Bhutan"], answer: "Nepal" },
    { question: "10.The largest desert in the world is?", options: ["Sahara", "Thar", "Gobi", "Kalahari"], answer: "Sahara" },
    { question: "11.Tropic of Cancer passes through how many Indian states?", options: ["8", "6", "10", "5"], answer: "8" },
    { question: "12.Which ocean is the largest?", options: ["Pacific", "Atlantic", "Indian", "Arctic"], answer: "Pacific" },

    // ----- Sociology -----
    { question: "13.Who is considered the father of sociology?", options: ["Auguste Comte", "Karl Marx", "Max Weber", "Émile Durkheim"], answer: "Auguste Comte" },
    { question: "14.Which term refers to shared norms and values?", options: ["Culture", "Society", "Socialization", "Institution"], answer: "Culture" },
    { question: "15.Primary group in sociology means?", options: ["Family & Close Friends", "Colleagues", "Community", "Nation"], answer: "Family & Close Friends" },
    { question: "16.Social change refers to?", options: ["Transformation of culture, structure, or behavior", "Technological growth only", "Population growth only", "Political change only"], answer: "Transformation of culture, structure, or behavior" },
    { question: "17.Social stratification is based on?", options: ["Class, Caste, Status", "Religion only", "Language only", "Geography only"], answer: "Class, Caste, Status" },

    // ----- Psychology -----
    { question: "18.Who is the father of modern psychology?", options: ["Wilhelm Wundt", "Sigmund Freud", "B.F. Skinner", "Jean Piaget"], answer: "Wilhelm Wundt" },
    { question: "19.What does 'cognition' refer to?", options: ["Mental processes", "Physical activity", "Emotional feeling", "Social behavior"], answer: "Mental processes" },
    { question: "20.Classical conditioning is associated with?", options: ["Pavlov", "Skinner", "Freud", "Bandura"], answer: "Pavlov" },
    { question: "21.The id, ego, and superego were proposed by?", options: ["Sigmund Freud", "Erik Erikson", "Carl Jung", "Piaget"], answer: "Sigmund Freud" },
    { question: "22.Short-term memory lasts for approximately?", options: ["20–30 seconds", "1–2 hours", "24 hours", "Few minutes"], answer: "20–30 seconds" },

    // ----- Mix / General -----
    { question: "23.Who wrote 'Gitanjali'?", options: ["Rabindranath Tagore", "Kalidasa", "Bankim Chandra Chatterjee", "Sarojini Naidu"], answer: "Rabindranath Tagore" },
    { question: "24.The equator passes through how many continents?", options: ["3", "4", "5", "2"], answer: "3" },
    { question: "25.Sociology studies?", options: ["Human society", "Animals", "Plants", "Stars"], answer: "Human society" },
    { question: "26.Motivation in psychology is?", options: ["Process that initiates behavior", "Learning only", "Memory only", "Personality"], answer: "Process that initiates behavior" },
    { question: "27.Which city is known as the 'Pink City'?", options: ["Jaipur", "Delhi", "Lucknow", "Udaipur"], answer: "Jaipur" },
    { question: "28.Cultural diffusion means?", options: ["Spread of cultural traits", "Migration only", "Language learning only", "Tradition preservation"], answer: "Spread of cultural traits" },
    { question: "29,Population density is measured as?", options: ["People per sq. km", "Total population", "Birth rate", "Death rate"], answer: "People per sq. km" },
    { question: "30.Maslow’s hierarchy of needs has how many levels?", options: ["5", "4", "6", "7"], answer: "5" },
    { question: "32.Which psychologist developed behaviorism?", options: ["B.F. Skinner", "Freud", "Piaget", "Erikson"], answer: "B.F. Skinner" },
      { question: "32.The Great Depression occurred in?", options: ["1929", "1914", "1945", "1939"], answer: "1929" }
  
    ],
  };

let currentStream = "";
let currentIndex = 0;
let score = 0;

// To store user's selected answers
let userAnswers = [];

function startQuiz(stream) {
  currentStream = stream;
  currentIndex = 0;
  score = 0;
  userAnswers = Array(questionsData[currentStream].length).fill(null);

  document.getElementById("menu").style.display = "none";
  document.getElementById("quiz").style.display = "block";

  showQuestion();
}

function showQuestion() {
  const questionObj = questionsData[currentStream][currentIndex];
  document.getElementById("question").innerText = questionObj.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  questionObj.options.forEach(option => {
    const label = document.createElement("label");
    label.className = "option-label";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "option";
    radio.value = option;

    // Restore previously selected answer if exists
    if (userAnswers[currentIndex] === option) {
      radio.checked = true;
    }

    label.appendChild(radio);
    label.appendChild(document.createTextNode(option));
    optionsDiv.appendChild(label);
  });

  // Buttons container
  const btnContainer = document.createElement("div");
  btnContainer.className = "btn-container";

  // Previous button
  if (currentIndex > 0) {
    const prevBtn = document.createElement("button");
    prevBtn.innerText = "Previous";
    prevBtn.onclick = goPrevious;
    btnContainer.appendChild(prevBtn);
  }

  // Next button
  const nextBtn = document.createElement("button");
  nextBtn.innerText = currentIndex === questionsData[currentStream].length - 1 ? "Submit" : "Next";
  nextBtn.onclick = goNext;
  btnContainer.appendChild(nextBtn);

  optionsDiv.appendChild(btnContainer);

  document.getElementById("progress").innerText =
    `Question ${currentIndex + 1} of ${questionsData[currentStream].length}`;
}

function goNext() {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert("Please select an option!");
    return;
  }

  // Save user's answer
  userAnswers[currentIndex] = selected.value;

  currentIndex++;
  if (currentIndex < questionsData[currentStream].length) {
    showQuestion();
  } else {
    calculateScore();
    endQuiz();
  }
}

function goPrevious() {
  currentIndex--;
  if (currentIndex >= 0) {
    showQuestion();
  }
}

function calculateScore() {
  score = 0;
  userAnswers.forEach((ans, idx) => {
    if (ans === questionsData[currentStream][idx].answer) score++;
  });
}

function endQuiz() {
  document.getElementById("quiz").style.display = "none";
  document.getElementById("result").style.display = "block";

  document.getElementById("score").innerText =
    `You scored ${score} out of ${questionsData[currentStream].length}`;
  document.getElementById("suggestion").innerText =
    `Suggested Stream: ${currentStream}`;
}

function resetQuiz() {
  document.getElementById("result").style.display = "none";
  document.getElementById("menu").style.display = "block";
}
