// =====================
// LIMIT SYSTEM 🔥 FINAL
// =====================
let smartUsage = parseInt(localStorage.getItem("smartUsage")) || 0;
let maxUsage = 5;
let cooldown = false;
let cooldownInterval = null;
let lastReset = parseInt(localStorage.getItem("smartResetTime")) || Date.now();

// ✅ RESET AFTER 12 HOURS
function checkReset(){
  let now = Date.now();
  let diff = now - lastReset;

  if(diff > 12 * 60 * 60 * 1000){
    smartUsage = 0;
    localStorage.setItem("smartUsage", 0);
    localStorage.setItem("smartResetTime", now);
  }
}

// =====================
// COOLDOWN SYSTEM 🔥 FIXED
// =====================
function startCooldown(){

  if(cooldown) return; // prevent duplicate timers

  cooldown = true;
  let time = 20;

  const timerBox = document.getElementById("cooldownTimer");

  if(cooldownInterval) clearInterval(cooldownInterval);

  cooldownInterval = setInterval(()=>{
    if(timerBox) timerBox.innerText = `Wait ${time}s...`;
    time--;

    if(time < 0){
      clearInterval(cooldownInterval);
      cooldown = false;
      if(timerBox) timerBox.innerText = "";
    }

  },1000);
}

// =====================
// COUNTER UI
// =====================
function updateCounter(){
  const el = document.getElementById("usageCounter");
  if(el) el.innerText = `${smartUsage}/5`;
}

// =====================
// SAFE EVAL 🔥 SECURE
// =====================
function safeEval(expr){
  try {

    // ❗ allow only safe characters
    if(!/^[0-9+\-*/().%^ √sqrt]+$/i.test(expr)){
      throw new Error("Invalid Expression");
    }

    let clean = expr
      .replace(/×/g,"*")
      .replace(/÷/g,"/")
      .replace(/(\d+)%\s*of\s*(\d+)/g,"($1/100)*$2")
      .replace(/(\d+)%/g,"($1/100)")
      .replace(/\^/g,"**")
      .replace(/sqrt\(([^)]+)\)/gi,"Math.sqrt($1)");

    return Function('"use strict";return (' + clean + ')')();

  } catch {
    throw new Error("Invalid Expression");
  }
}

// =====================
// LOAD UI
// =====================
function loadSmartSolver() {
  document.getElementById("tool-area").innerHTML = `
    <h2>🧠 Smart Math Solver (ULTRA PRO)</h2>

    <input id="smartInput" placeholder="Type any math question..." style="width:100%; padding:10px;">

    <button onclick="solveSmartMath()">Solve</button>
    <button onclick="clearSmart()">Clear</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>

    <h4>History 📜</h4>
    <div id="history"></div>
  `;

  document.getElementById("smartInput").addEventListener("keypress", function(e){
    if(e.key === "Enter") solveSmartMath();
  });

  checkReset();
  updateCounter();
  loadHistory();
}

// =====================
// MAIN SOLVER 🔥 FIXED
// =====================
function solveSmartMath() {

  checkReset();

  if (cooldown) {
    alert("⏳ Wait for cooldown!");
    return;
  }

  if (smartUsage >= maxUsage) {
    startCooldown();
    return;
  }

  smartUsage++;
  localStorage.setItem("smartUsage", smartUsage);

  updateCounter();

  document.getElementById("result").innerText = "Solving...";

  try {

    let inputRaw = document.getElementById("smartInput").value.trim();
    if (!inputRaw) return alert("Enter a question!");

    let input = inputRaw.toLowerCase();
    let steps = [];
    steps.push(`🧠 Given: ${inputRaw}`);

    // =====================
    // GEOMETRY
    // =====================
    if (input.includes("area of rectangle")) {
      let m = input.match(/length\s*=\s*([0-9.]+).*width\s*=\s*([0-9.]+)/);
      if(!m) throw new Error("Invalid format");

      let l = parseFloat(m[1]), w = parseFloat(m[2]);
      let result = l*w;

      steps.push(`Formula: length × width`);
      steps.push(`${l} × ${w} = ${result}`);

      return showFinal(`✅ ${result}`, steps, inputRaw);
    }

    // =====================
    // LINEAR SYSTEM
    // =====================
    let cleanInput = inputRaw.replace(/\s+/g,"");

    if (cleanInput.includes("=") && cleanInput.includes(",")) {

      let [eq1, eq2] = cleanInput.split(",");

      let m1 = eq1.match(/([\-]?\d*)x([+\-]?\d*)y=([\-]?\d+)/);
      let m2 = eq2.match(/([\-]?\d*)x([+\-]?\d*)y=([\-]?\d+)/);

      if (m1 && m2) {

        let a1 = parseInt(m1[1]||1);
        let b1 = parseInt(m1[2]||1);
        let c1 = parseInt(m1[3]);

        let a2 = parseInt(m2[1]||1);
        let b2 = parseInt(m2[2]||1);
        let c2 = parseInt(m2[3]);

        let D = a1*b2 - a2*b1;
        if(D === 0) throw new Error("No unique solution");

        let Dx = c1*b2 - c2*b1;
        let Dy = a1*c2 - a2*c1;

        let x = Dx/D;
        let y = Dy/D;

        steps.push(`x=${x}, y=${y}`);

        return showFinal(`✅ x=${x}, y=${y}`, steps, inputRaw);
      }
    }

    // =====================
    // GENERAL MATH
    // =====================
    let result = safeEval(inputRaw);

    steps.push(`Answer = ${result}`);

    return showFinal(`✅ ${result}`, steps, inputRaw);

  } catch(e){
    console.error(e);
    document.getElementById("result").innerText = "❌ Error";
    alert("Invalid or unsupported question");
  } finally {
    // 🔥 IMPORTANT: cooldown only AFTER solve
    if (smartUsage >= maxUsage) {
      startCooldown();
    }
  }
}

// =====================
// FINAL OUTPUT
// =====================
function showFinal(answer, steps, inputRaw) {
  document.getElementById("result").innerText = answer;

  document.getElementById("steps").innerHTML =
    "<h4>📘 Step-by-step:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  saveHistory(inputRaw, answer.replace("✅ ",""));
}

// =====================
// CLEAR
// =====================
function clearSmart() {
  document.getElementById("smartInput").value = "";
  document.getElementById("result").innerText = "";
  document.getElementById("steps").innerHTML = "";
}

// =====================
// HISTORY
// =====================
function saveHistory(q, a) {
  let history = JSON.parse(localStorage.getItem("mathHistory")) || [];
  history.unshift({ q, a });
  if (history.length > 10) history.pop();
  localStorage.setItem("mathHistory", JSON.stringify(history));
}

function loadHistory() {
  const box = document.getElementById("history");
  if (!box) return;

  let history = JSON.parse(localStorage.getItem("mathHistory")) || [];

  if (!history.length) {
    box.innerHTML = "<p>No history yet</p>";
    return;
  }

  box.innerHTML = history.map(item =>
    `<p onclick="reuseHistory(\`${item.q}\`)">
      🧮 ${item.q} = <b>${item.a}</b>
    </p>`
  ).join("");
}

function reuseHistory(value) {
  document.getElementById("smartInput").value = value;
  solveSmartMath();
}