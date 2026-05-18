const TRAITS = {
  openness: "Openness",
  discipline: "Discipline",
  social: "Social Energy",
  empathy: "Empathy",
  stability: "Stability",
  drive: "Drive"
};

const QUESTIONS = [
  {
    text: "When things don’t go as planned, what do you usually do?",
    options: [
      { text: "Stay calm and find another solution", scores: { stability: 3, discipline: 1, openness: 1 } },
      { text: "Feel stressed but still try to manage", scores: { discipline: 2, stability: 1, drive: 1 } },
      { text: "Get frustrated and react quickly", scores: { drive: 2, social: 1 } },
      { text: "Step away and process it alone", scores: { stability: 2, openness: 1 } },
      { text: "Ask someone trusted for help", scores: { empathy: 2, social: 2 } }
    ]
  },
  {
    text: "Which environment helps you perform best?",
    options: [
      { text: "Quiet and peaceful", scores: { stability: 3, discipline: 1 } },
      { text: "Social and energetic", scores: { social: 3, openness: 1 } },
      { text: "Competitive and challenging", scores: { drive: 3, discipline: 1 } },
      { text: "Creative and flexible", scores: { openness: 3, social: 1 } },
      { text: "Organized and structured", scores: { discipline: 3, stability: 1 } }
    ]
  },
  {
    text: "What motivates you most in life?",
    options: [
      { text: "Achievement and success", scores: { drive: 3, discipline: 1 } },
      { text: "Peace and happiness", scores: { stability: 3, empathy: 1 } },
      { text: "Security and stability", scores: { stability: 2, discipline: 2 } },
      { text: "Learning and growth", scores: { openness: 3, discipline: 1 } },
      { text: "Love and connection", scores: { empathy: 3, social: 1 } }
    ]
  },
  {
    text: "When making important decisions, you mostly rely on:",
    options: [
      { text: "Logic and facts", scores: { discipline: 3, stability: 1 } },
      { text: "Feelings and intuition", scores: { empathy: 2, openness: 2 } },
      { text: "Advice from trusted people", scores: { social: 2, empathy: 2 } },
      { text: "Past experience", scores: { stability: 2, discipline: 2 } },
      { text: "The option that gives me freedom", scores: { openness: 3, drive: 1 } }
    ]
  },
  {
    text: "How do you usually handle conflict?",
    options: [
      { text: "Talk directly and solve it calmly", scores: { stability: 2, social: 1, discipline: 1 } },
      { text: "Avoid it until things cool down", scores: { stability: 2, empathy: 1 } },
      { text: "React emotionally at first", scores: { drive: 1, empathy: 1, social: 1 } },
      { text: "Try to make everyone feel okay", scores: { empathy: 3, social: 1 } },
      { text: "Stay silent and distance myself", scores: { stability: 2, discipline: 1 } }
    ]
  },
  {
    text: "In a group, you naturally become:",
    options: [
      { text: "The leader", scores: { drive: 3, social: 2 } },
      { text: "The supporter", scores: { empathy: 3, social: 1 } },
      { text: "The independent worker", scores: { discipline: 3, stability: 1 } },
      { text: "The quiet observer", scores: { stability: 2, discipline: 1, openness: 1 } },
      { text: "The flexible adapter", scores: { openness: 2, social: 1, stability: 1 } }
    ]
  },
  {
    text: "In friendships, what role do you usually play?",
    options: [
      { text: "The fun and energetic one", scores: { social: 3, openness: 1 } },
      { text: "The thoughtful advice-giver", scores: { discipline: 2, empathy: 1, stability: 1 } },
      { text: "The ambitious motivator", scores: { drive: 3, social: 1 } },
      { text: "The caring emotional support", scores: { empathy: 3, stability: 1 } },
      { text: "The calm peacekeeper", scores: { stability: 3, empathy: 1 } }
    ]
  },
  {
    text: "Which fear affects you most?",
    options: [
      { text: "Failure", scores: { drive: 2, discipline: 2 } },
      { text: "Rejection", scores: { empathy: 2, social: 1 } },
      { text: "Being stuck or trapped", scores: { openness: 3, drive: 1 } },
      { text: "Losing control", scores: { discipline: 2, stability: 2 } },
      { text: "Being misunderstood", scores: { openness: 2, empathy: 2 } }
    ]
  },
  {
    text: "Your ideal life would be:",
    options: [
      { text: "Successful and respected", scores: { drive: 3, discipline: 1 } },
      { text: "Peaceful and balanced", scores: { stability: 3, empathy: 1 } },
      { text: "Adventurous and exciting", scores: { openness: 3, social: 1 } },
      { text: "Financially secure and stable", scores: { discipline: 2, stability: 2 } },
      { text: "Meaningful and emotionally fulfilling", scores: { empathy: 3, openness: 1 } }
    ]
  },
  {
    text: "When people misread you, it is usually because:",
    options: [
      { text: "I seem too serious, but I care", scores: { discipline: 2, empathy: 1, stability: 1 } },
      { text: "I seem quiet, but I notice everything", scores: { stability: 2, discipline: 1, openness: 1 } },
      { text: "I seem confident, but I also doubt myself", scores: { drive: 2, stability: 1 } },
      { text: "I seem emotional, but I feel deeply", scores: { empathy: 3, openness: 1 } },
      { text: "I seem relaxed, but I avoid pressure", scores: { stability: 2, openness: 1 } }
    ]
  },
  {
    text: "Under pressure, you usually become:",
    options: [
      { text: "More focused", scores: { discipline: 3, drive: 1 } },
      { text: "More emotional", scores: { empathy: 2, social: 1 } },
      { text: "More quiet", scores: { stability: 2, discipline: 1 } },
      { text: "More aggressive or impatient", scores: { drive: 3, social: 1 } },
      { text: "More dependent on others", scores: { social: 2, empathy: 2 } }
    ]
  },
  {
    text: "Which quality describes you best?",
    options: [
      { text: "Creative", scores: { openness: 3 } },
      { text: "Logical", scores: { discipline: 3, stability: 1 } },
      { text: "Loyal", scores: { empathy: 3, stability: 1 } },
      { text: "Ambitious", scores: { drive: 3, discipline: 1 } },
      { text: "Adaptable", scores: { openness: 2, social: 1, stability: 1 } }
    ]
  },
  {
    text: "What matters most to you long-term?",
    options: [
      { text: "Freedom", scores: { openness: 3, drive: 1 } },
      { text: "Stability", scores: { stability: 3, discipline: 1 } },
      { text: "Recognition", scores: { drive: 3, social: 1 } },
      { text: "Relationships", scores: { empathy: 3, social: 2 } },
      { text: "Personal growth", scores: { openness: 2, discipline: 1, drive: 1 } }
    ]
  },
  {
    text: "How do you recharge your energy?",
    options: [
      { text: "Spending time alone", scores: { stability: 3, discipline: 1 } },
      { text: "Talking to friends", scores: { social: 3, empathy: 1 } },
      { text: "Doing hobbies or personal projects", scores: { openness: 2, discipline: 2 } },
      { text: "Sleeping or resting", scores: { stability: 3 } },
      { text: "Trying new experiences", scores: { openness: 3, social: 1 } }
    ]
  },
  {
    text: "If nothing was stopping you, what would you focus on first?",
    options: [
      { text: "Explore the world", scores: { openness: 3, social: 1 } },
      { text: "Build something meaningful", scores: { drive: 2, discipline: 1, openness: 1 } },
      { text: "Help family and friends", scores: { empathy: 3, social: 1 } },
      { text: "Learn and master new things", scores: { openness: 2, discipline: 2 } },
      { text: "Create a peaceful stress-free life", scores: { stability: 3, empathy: 1 } }
    ]
  }
];

const PERSONALITY_TYPES = [
  {
    name: "The Analyst",
    traits: ["discipline", "stability"],
    icon: "assets/brain.png",
    description: "You think carefully, prefer reliable systems, and usually make decisions after checking the facts. You are steady, practical, and hard to shake under pressure.",
    strengths: ["Clear thinking", "Strong planning", "Reliable decision-making"],
    growthTip: "Do not wait for perfect certainty every time. Sometimes action teaches faster than over-analysis."
  },
  {
    name: "The Achiever",
    traits: ["drive", "discipline"],
    icon: "assets/rocket.png",
    description: "You are motivated by progress, achievement, and self-improvement. You work best when you have a target and a clear path to reach it.",
    strengths: ["Goal-focused", "Hard-working", "Consistent under pressure"],
    growthTip: "Balance ambition with rest so your motivation stays strong instead of turning into burnout."
  },
  {
    name: "The Empath",
    traits: ["empathy", "stability"],
    icon: "assets/heart.png",
    description: "You understand emotions deeply and usually bring comfort to people around you. You value emotional safety, trust, and meaningful connection.",
    strengths: ["Emotional intelligence", "Loyal support", "Calming presence"],
    growthTip: "Care for others without absorbing every problem as your own. Boundaries protect your kindness."
  },
  {
    name: "The Explorer",
    traits: ["openness", "social"],
    icon: "assets/globe.png",
    description: "You are curious, expressive, and energized by new people, places, and ideas. You enjoy variety and learn well through experience.",
    strengths: ["Curiosity", "Adaptability", "Social confidence"],
    growthTip: "Keep exploring, but choose one important direction at a time so your energy creates real progress."
  },
  {
    name: "The Creator",
    traits: ["openness", "discipline"],
    icon: "assets/sparkle.png",
    description: "You combine imagination with structure. You do not just dream of ideas; you can shape them into something useful, polished, or meaningful.",
    strengths: ["Original thinking", "Focused creativity", "Problem-solving"],
    growthTip: "Do not judge your ideas too early. Build first, improve later."
  },
  {
    name: "The Peacemaker",
    traits: ["stability", "empathy"],
    icon: "assets/balance.png",
    description: "You naturally look for harmony and emotional balance. You are usually the person who reduces tension and helps others feel safe.",
    strengths: ["Conflict control", "Patience", "Emotional balance"],
    growthTip: "Peace is valuable, but do not avoid necessary conversations just to keep things calm."
  },
  {
    name: "The Leader",
    traits: ["drive", "social"],
    icon: "assets/leader.png",
    description: "You are action-oriented and people-aware. You can motivate others, take charge, and push a group toward results.",
    strengths: ["Initiative", "Influence", "Fast decision-making"],
    growthTip: "A strong leader also listens. Slow down enough to understand quieter people."
  },
  {
    name: "The Guardian",
    traits: ["discipline", "empathy"],
    icon: "assets/strength.png",
    description: "You are responsible, loyal, and protective. People may trust you because you combine care with commitment and follow-through.",
    strengths: ["Dependability", "Loyalty", "Protective care"],
    growthTip: "Do not take responsibility for everything. Let others carry their part too."
  },
  {
    name: "The Free Spirit",
    traits: ["openness", "stability"],
    icon: "assets/bolt.png",
    description: "You want freedom, but not chaos. You like new possibilities while still needing inner peace and emotional space.",
    strengths: ["Open-mindedness", "Calm independence", "Flexible thinking"],
    growthTip: "Freedom becomes more powerful when supported by a simple routine."
  },
  {
    name: "The Strategist",
    traits: ["drive", "openness"],
    icon: "assets/target.png",
    description: "You are future-focused and ambitious, but also imaginative. You see possibilities and want to turn them into wins.",
    strengths: ["Vision", "Bold planning", "Creative ambition"],
    growthTip: "Test your ideas early instead of keeping them only in your head."
  },
  {
    name: "The Connector",
    traits: ["social", "empathy"],
    icon: "assets/heart.png",
    description: "You build relationships naturally. You notice how people feel and often become the bridge between different personalities.",
    strengths: ["Communication", "Warmth", "Relationship-building"],
    growthTip: "Stay connected, but do not depend on everyone’s approval to feel secure."
  },
  {
    name: "The Realist",
    traits: ["stability", "discipline"],
    icon: "assets/chart.png",
    description: "You are grounded, practical, and focused on what actually works. You prefer clear expectations, steady progress, and real-world results.",
    strengths: ["Practical judgement", "Consistency", "Calm problem-solving"],
    growthTip: "Leave some space for experimentation. Not every valuable thing looks practical at first."
  }
];

let answers = {};
let userName = "";

const $ = id => document.getElementById(id);
const show = id => {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
};

function renderQuestions(filter = "") {
  const wrap = $("questionsWrap");
  wrap.innerHTML = "";
  const f = filter.trim().toLowerCase();

  QUESTIONS.forEach((q, i) => {
    const haystack = `${q.text} ${q.options.map(o => o.text).join(" ")}`.toLowerCase();
    if (f && !haystack.includes(f)) return;

    const card = document.createElement("article");
    card.className = "question-card";
    card.innerHTML = `
      <div class="q-number">Question ${i + 1} of ${QUESTIONS.length}</div>
      <div class="q-text">${q.text}</div>
      <div class="options">
        ${q.options.map((o, idx) => `
          <label class="option ${answers[i] === idx ? "selected" : ""}">
            <input type="radio" name="q${i}" ${answers[i] === idx ? "checked" : ""}/>
            <span>${o.text}</span>
          </label>
        `).join("")}
      </div>`;

    card.querySelectorAll(".option").forEach((label, idx) => {
      label.addEventListener("click", () => {
        answers[i] = idx;
        updateProgress();
        renderQuestions($("searchInput").value);
      });
    });

    wrap.appendChild(card);
  });

  if (!wrap.children.length) {
    wrap.innerHTML = '<p class="warning">No matching questions found. Clear the search to see all questions.</p>';
  }
}

function updateProgress() {
  const count = Object.keys(answers).length;
  $("answeredCount").textContent = count;
  $("progressFill").style.width = `${(count / QUESTIONS.length) * 100}%`;
  $("submitBtn").disabled = count !== QUESTIONS.length;
  $("warning").style.display = count === QUESTIONS.length ? "none" : "block";
}

function calculate() {
  const raw = Object.fromEntries(Object.keys(TRAITS).map(t => [t, 0]));
  const max = Object.fromEntries(Object.keys(TRAITS).map(t => [t, 0]));

  QUESTIONS.forEach((q, i) => {
    Object.keys(TRAITS).forEach(trait => {
      max[trait] += Math.max(...q.options.map(option => option.scores[trait] || 0));
    });

    const selected = q.options[answers[i]];
    Object.entries(selected.scores).forEach(([trait, value]) => {
      raw[trait] += value;
    });
  });

  const percentages = {};
  Object.keys(TRAITS).forEach(trait => {
    percentages[trait] = max[trait] ? Math.round((raw[trait] / max[trait]) * 100) : 0;
  });

  const ranked = Object.entries(percentages).sort((a, b) => b[1] - a[1]);
  const topTraits = ranked.slice(0, 2);
  const hiddenTrait = ranked[ranked.length - 1];
  const personality = matchPersonality(topTraits, percentages);
  const summary = buildDynamicSummary(personality, topTraits, hiddenTrait);

  return { raw, percentages, ranked, topTraits, hiddenTrait, personality, summary };
}

function matchPersonality(topTraits, percentages) {
  const ordered = topTraits.map(([trait]) => trait).join("+");
  const exact = PERSONALITY_TYPES.find(type => type.traits.join("+") === ordered);
  if (exact) return exact;

  const reversed = topTraits.map(([trait]) => trait).reverse().join("+");
  const reverseMatch = PERSONALITY_TYPES.find(type => type.traits.join("+") === reversed);
  if (reverseMatch) return reverseMatch;

  return PERSONALITY_TYPES
    .map(type => ({
      ...type,
      match: type.traits.reduce((sum, trait) => sum + percentages[trait], 0)
    }))
    .sort((a, b) => b.match - a.match)[0];
}

function buildDynamicSummary(personality, topTraits, hiddenTrait) {
  const [first, second] = topTraits;
  return `${userName}, your MindMap result is based on your strongest trait pattern, not a fixed answer category. Your top traits are ${TRAITS[first[0]]} (${first[1]}%) and ${TRAITS[second[0]]} (${second[1]}%), which creates the ${personality.name} profile. Your hidden trait is ${TRAITS[hiddenTrait[0]]} (${hiddenTrait[1]}%), meaning it may be present but less visible in your current choices.`;
}

function iconImg(src, alt = "") {
  return `<img class="section-icon" src="${src}" alt="${alt}">`;
}

function showResult() {
  const { percentages, ranked, topTraits, hiddenTrait, personality, summary } = calculate();
  const average = Math.round(Object.values(percentages).reduce((a, b) => a + b, 0) / Object.keys(percentages).length);

  $("resultContent").innerHTML = `
    <div class="result-card">
      <img class="result-icon" src="${personality.icon}" alt="${personality.name} icon">
      <small class="pill"><img class="mini-icon" src="assets/sparkle.png" alt=""> ${userName}'s Dynamic MindMap Profile</small>
      <div class="personality-type">${personality.name}</div>
      <p>${personality.description}</p>
      <p>${summary}</p>
      <div class="chips">
        ${topTraits.map(([trait, score]) => `<span class="chip">${TRAITS[trait]} · ${score}%</span>`).join("")}
      </div>
    </div>

    <div class="traits">
      <h3>${iconImg("assets/chart.png")} Trait Scores</h3>
      ${ranked.map(([trait, score]) => `
        <div class="trait-row">
          <div class="trait-name">${TRAITS[trait]}</div>
          <div class="trait-bg"><div class="trait-fill" style="width:${score}%"></div></div>
          <div class="trait-score">${score}%</div>
        </div>`).join("")}

      <h3>${iconImg("assets/strength.png")} Strengths</h3>
      ${personality.strengths.map(item => `<div class="insight">→ ${item}</div>`).join("")}

      <h3>${iconImg("assets/dna.png")} Hidden Trait</h3>
      <div class="insight">→ ${TRAITS[hiddenTrait[0]]}: ${hiddenTrait[1]}%</div>
      <div class="insight">→ This does not mean you lack this trait. It means it appeared less strongly compared with your top traits in this quiz.</div>

      <h3>${iconImg("assets/growth.png")} Growth Tip</h3>
      <div class="insight">→ ${personality.growthTip}</div>

      <h3>${iconImg("assets/target.png")} Result Logic</h3>
      <div class="insight">→ Top trait: ${TRAITS[ranked[0][0]]} (${ranked[0][1]}%)</div>
      <div class="insight">→ Second trait: ${TRAITS[ranked[1][0]]} (${ranked[1][1]}%)</div>
      <div class="insight">→ Overall personality intensity: ${average}/100</div>

      <p style="text-align:center;font-weight:900;color:#4f46e5">Result is calculated live from trait scores, not selected from one fixed answer.</p>
    </div>`;

  show("resultScreen");
}

$("year").textContent = new Date().getFullYear();

$("startBtn").addEventListener("click", () => {
  const name = $("nameInput").value.trim();
  if (!name) {
    $("nameInput").focus();
    return;
  }
  userName = name;
  $("greeting").textContent = `Hey ${userName}!`;
  renderQuestions();
  updateProgress();
  show("questionScreen");
});

$("nameInput").addEventListener("keydown", e => {
  if (e.key === "Enter") $("startBtn").click();
});

$("searchInput").addEventListener("input", e => renderQuestions(e.target.value));
$("submitBtn").addEventListener("click", showResult);

$("retakeBtn").addEventListener("click", () => {
  answers = {};
  userName = "";
  $("nameInput").value = "";
  $("searchInput").value = "";
  show("nameScreen");
  window.location.hash = "quiz";
});
