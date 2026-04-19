// =====================
// LOAD PERCENTAGE TOOL
// =====================
function loadPercentageTool(){
  document.getElementById("tool-area").innerHTML = `
    <h3>Percentage Calculator %</h3>

    <p class="info-text">
      Examples:<br>
      20% of 150<br>
      What percent is 50 of 200<br>
      Increase 100 by 20%<br>
      Decrease 200 by 10%
    </p>

    <input id="percentInput" placeholder="Type your question..." style="width:100%; padding:10px;">

    <button onclick="solvePercentage()">Calculate</button>
    <button onclick="clearPercentage()">Clear</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;

  document.getElementById("percentInput").addEventListener("keypress", function(e){
    if(e.key === "Enter") solvePercentage();
  });
}

// =====================
// SOLVE PERCENTAGE
// =====================
function solvePercentage(){

  let input = document.getElementById("percentInput").value.trim().toLowerCase();
  if(!input) return alert("Enter a question!");

  let steps = [];
  let result = "";

  try {

    // 1️⃣ 20% of 150
    if(input.includes("% of")){
      let m = input.match(/(\d+)%\s*of\s*(\d+)/);
      let p = parseFloat(m[1]);
      let num = parseFloat(m[2]);

      result = (p/100)*num;

      steps.push(`Convert % → ${p}/100`);
      steps.push(`${p}/100 × ${num} = ${result}`);
    }

    // 2️⃣ what percent is 50 of 200
    else if(input.includes("percent")){
      let m = input.match(/(\d+).*?(\d+)/);
      let part = parseFloat(m[1]);
      let total = parseFloat(m[2]);

      result = (part/total)*100;

      steps.push(`(${part}/${total}) × 100`);
      steps.push(`= ${result}%`);
      result = result + "%";
    }

    // 3️⃣ increase
    else if(input.includes("increase")){
      let m = input.match(/(\d+).*?(\d+)%/);
      let num = parseFloat(m[1]);
      let p = parseFloat(m[2]);

      result = num + (num*p/100);

      steps.push(`${num} + ${p}%`);
      steps.push(`= ${result}`);
    }

    // 4️⃣ decrease
    else if(input.includes("decrease")){
      let m = input.match(/(\d+).*?(\d+)%/);
      let num = parseFloat(m[1]);
      let p = parseFloat(m[2]);

      result = num - (num*p/100);

      steps.push(`${num} - ${p}%`);
      steps.push(`= ${result}`);
    }

    else{
      result = "❌ Not supported yet";
    }

    document.getElementById("result").innerText = "✅ " + result;

    document.getElementById("steps").innerHTML =
      "<h4>Steps:</h4>" +
      steps.map(s=>`<p>${s}</p>`).join("");

  } catch(e){
    console.error(e);
    alert("Error processing input");
  }
}

// =====================
// CLEAR
// =====================
function clearPercentage(){
  document.getElementById("percentInput").value = "";
  document.getElementById("result").innerText = "";
  document.getElementById("steps").innerHTML = "";
}