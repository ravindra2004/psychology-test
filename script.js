// -------------------------------------------
// FULLY WORKING PSYCHOLOGY TEST ENGINE
// -------------------------------------------

// QUESTIONS (exact text)
const QUESTIONS = {
  1: {
    q: "Team Conflict\n\n“You are working on a project and a colleague strongly disagrees with your approach. Do you:”",
    options: {
      A: "A) Listen carefully and try to find a compromise",
      B: "B) Stand firm on your solution and convince others",
      C: "C) Avoid confrontation and let them decide"
    }
  },
  2: {
    q: "Handling Unexpected Challenges\n\n“A sudden problem arises that could affect the project deadline. How do you react?”",
    options: {
      A: "A) Stay calm, analyze the problem, and propose a solution",
      B: "B) Get stressed but try to handle it",
      C: "C) Panic or blame others"
    }
  },
  3: {
    q: "Creativity and Innovation\n\n“Your team is asked to improve a product or process. Do you:”",
    options: {
      A: "A) Follow standard procedures",
      B: "B) Suggest a new, creative approach even if risky",
      C: "C) Wait for someone else to propose ideas"
    }
  },
  4: {
    q: "Work Discipline\n\n“You have a repetitive task that is important but boring. Do you:”",
    options: {
      A: "A) Complete it on time with full accuracy",
      B: "B) Do it half-heartedly",
      C: "C) Look for ways to automate or improve it"
    }
  },
  5: {
    q: "Leadership and Responsibility\n\n“Your team misses a small deadline due to a mistake. What do you do?”",
    options: {
      A: "A) Take responsibility and work with the team to fix it",
      B: "B) Point out mistakes but guide the team to correct them",
      C: "C) Ignore or blame others"
    }
  },
  6: {
    q: "Empathy and Compassion\n\n“A colleague shares a personal problem affecting work. How do you respond?”",
    options: {
      A: "A) Offer help and support while managing your work",
      B: "B) Listen politely but focus on your tasks",
      C: "C) Ignore or avoid the situation"
    }
  },
  7: {
    q: "Curiosity and Learning\n\n“You are given a task outside your expertise. Do you:”",
    options: {
      A: "A) Learn quickly and complete it confidently",
      B: "B) Struggle but try your best",
      C: "C) Avoid or delegate the task"
    }
  },
  8: {
    q: "Job/Business Opinion\n\n“If you were asked to suggest improvements in your organization or start a small business, what would you focus on?”",
    options: {
      A: "A) Efficiency, process, and structure",
      B: "B) Creativity, new products, and innovation",
      C: "C) Market trends and customer needs"
    }
  },
  9: {
    q: "Handling Feedback\n\n“You receive constructive criticism on your work. How do you react?”",
    options: {
      A: "A) Accept it positively and implement changes",
      B: "B) Feel slightly offended but improve",
      C: "C) Ignore or reject feedback"
    }
  },
  10: {
    q: "Decision-Making and Risk\n\n“You have to make a decision with limited information. Do you:”",
    options: {
      A: "A) Analyze carefully and decide",
      B: "B) Take a calculated risk based on intuition",
      C: "C) Wait for others to decide"
    }
  }
};

// TRAIT MAPPING
const TRAITS = {
  "Teamwork & Cooperation": [1, 5, 6],
  "Emotional Stability & Self-Control": [2, 5, 9],
  "Creativity & Curiosity": [3, 7, 8, 10],
  "Self-Discipline & Work Ethic": [4, 5, 9],
  "Leadership & Decision-Making": [5, 10],
  "Empathy & Agreeableness": [1, 6]
};

// Interpretation rules
function getInterpret(trait, score) {
  const max = TRAITS[trait].length * 3;

  if (trait === "Teamwork & Cooperation") {
    if (score >= 7) return "Highly cooperative & team-oriented";
    if (score >= 4) return "Moderate teamwork";
    return "Needs improvement";
  }
  if (trait === "Emotional Stability & Self-Control") {
    if (score >= 7) return "Calm & self-controlled";
    if (score >= 4) return "Moderate stability";
    return "Easily stressed";
  }
  if (trait === "Creativity & Curiosity") {
    if (score >= 10) return "Highly creative & curious";
    if (score >= 6) return "Some creativity";
    return "Routine-focused";
  }
  if (trait === "Self-Discipline & Work Ethic") {
    if (score >= 7) return "Highly disciplined";
    if (score >= 4) return "Moderate discipline";
    return "Needs improvement";
  }
  if (trait === "Leadership & Decision-Making") {
    if (score >= 5) return "Strong leadership";
    if (score >= 3) return "Moderate leadership";
    return "Avoids responsibility";
  }
  if (trait === "Empathy & Agreeableness") {
    if (score >= 5) return "Compassionate & cooperative";
    if (score >= 3) return "Moderate empathy";
    return "Low empathy";
  }
}

// Role & Business suggestions (from screenshot)
const SUGGEST = {
  "Creativity & Curiosity": {
    roles: ["Design", "R&D", "Marketing", "Innovation"],
    business: ["Startups", "Product Development", "Marketing Agencies"]
  },
  "Emotional Stability & Self-Control": {
    roles: ["Operations", "Project Management", "Finance", "HR"],
    business: ["Consulting", "Process-driven Businesses", "Admin Services"]
  },
  "Teamwork & Cooperation": {
    roles: ["Customer Service", "HR", "Team Leadership", "Social Work"],
    business: ["Client-focused ventures", "Training", "Counseling"]
  },
  "Empathy & Agreeableness": {
    roles: ["Customer Service", "HR", "Team Leadership", "Social Work"],
    business: ["Client-focused ventures", "Training", "Counseling"]
  },
  "Leadership & Decision-Making": {
    roles: ["Management", "Strategy", "Entrepreneurship"],
    business: ["Strategic Businesses", "Startups", "Leadership Roles"]
  }
};

const BALANCED = {
  roles: ["Multi-functional Roles", "Consultancy", "Strategy Projects"],
  business: ["Innovation Projects", "Scaling Companies"]
};

// -------------------------------------------
// SCORING UTILITIES
// -------------------------------------------

function scoreValue(opt) {
  return opt === "A" ? 3 : opt === "B" ? 2 : 1;
}

// -------------------------------------------
// RENDER QUESTIONS
// -------------------------------------------

(function render() {
  const div = document.getElementById("questions");

  Object.entries(QUESTIONS).forEach(([id, q]) => {
    const wrap = document.createElement("div");
    wrap.className = "question";

    wrap.innerHTML = `
      <strong>Q${id}.</strong> ${q.q.replace(/\n/g,"<br>")}
      <div class="opts"></div>
    `;

    const optDiv = wrap.querySelector(".opts");

    ["A","B","C"].forEach(k => {
      const label = document.createElement("label");
      label.innerHTML = `
        <input type="radio" name="q${id}" value="${k}"> ${q.options[k]}
      `;
      optDiv.appendChild(label);
    });

    div.appendChild(wrap);
  });
})();

// -------------------------------------------
// FORM SUBMIT
// -------------------------------------------

document.getElementById("testForm").addEventListener("submit", function(e){
  e.preventDefault();

  const answers = {};

  for (let i=1; i<=10; i++) {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (!selected) {
      alert(`Please answer question ${i}`);
      return;
    }
    answers[i] = selected.value;
  }

  evaluate(answers);
});

// -------------------------------------------
// EVALUATION
// -------------------------------------------

let chart = null;

function evaluate(answers) {
  const scores = {};
  const percents = {};

  // Trait scoring
  Object.keys(TRAITS).forEach(trait => {
    let sum = 0;
    TRAITS[trait].forEach(q => sum += scoreValue(answers[q]));
    const max = TRAITS[trait].length * 3;
    scores[trait] = sum;
    percents[trait] = +(sum/max*100).toFixed(1);
  });

  showResults(scores, percents);
}

// -------------------------------------------
// DISPLAY RESULTS
// -------------------------------------------

function showResults(scores, percents) {
  document.getElementById("results").classList.remove("hidden");

  const out = document.getElementById("traitOutput");
  out.innerHTML = "";

  Object.keys(scores).forEach(trait => {
    const max = TRAITS[trait].length * 3;
    const interp = getInterpret(trait, scores[trait]);

    const p = document.createElement("p");
    p.innerHTML = `
      <strong>${trait}:</strong> ${scores[trait]}/${max} — ${percents[trait]}% 
      <br><em>${interp}</em>
    `;
    out.appendChild(p);
  });

  // SUGGEST CAREERS
  const sorted = Object.entries(percents).sort((a,b)=>b[1]-a[1]);
  const topTrait = sorted[0][0];

  const suggested = SUGGEST[topTrait] || BALANCED;

  document.getElementById("careerList").innerHTML = `
    <strong>Suggested Roles:</strong> ${suggested.roles.join(", ")}<br><br>
    <strong>Business Areas:</strong> ${suggested.business.join(", ")}
  `;

  // PIE CHART
  const ctx = document.getElementById("pieChart").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(percents),
      datasets: [{
        data: Object.values(percents)
      }]
    },
    options: { plugins: { legend: { position:"right" } } }
  });
}

// -------------------------------------------
// RESTART
// -------------------------------------------

document.getElementById("restartBtn").addEventListener("click", () => {
  document.querySelectorAll("input[type=radio]").forEach(r => r.checked = false);
  document.getElementById("results").classList.add("hidden");
  if (chart) chart.destroy();
  chart = null;
  window.scrollTo({top:0, behavior:"smooth"});
});
