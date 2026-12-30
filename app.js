// Canonical ordering so "Mars Square Moon" and "Moon Square Mars" share one entry
const PLANETS = ["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto"];
const SIGNS = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
const ASPECTS = ["Conjunct","Sextile","Square","Trine","Inconjunct","Opposition"];

let data = { placements: {}, aspects: {} };

function fillSelect(el, options) {
options.forEach(o => {
const opt = document.createElement("option");
opt.value = o;
opt.textContent = o;
el.appendChild(opt);
});
}

function aspectKey(p1, s1, aspect, p2, s2) {
// Sort the two placements alphabetically by "Planet Sign"
const a = `${p1} ${s1}`;
const b = `${p2} ${s2}`;
const [first, second] = a < b ? [a, b] : [b, a];
return `${first}|${aspect}|${second}`;
}

async function init() {
// Fill all dropdowns
["p-planet","a-planet1","a-planet2"].forEach(id => fillSelect(document.getElementById(id), PLANETS));
["p-sign","a-sign1","a-sign2"].forEach(id => fillSelect(document.getElementById(id), SIGNS));
fillSelect(document.getElementById("a-type"), ASPECTS);

// Tab switching
document.querySelectorAll(".tab").forEach(btn => {
btn.addEventListener("click", () => {
document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
btn.classList.add("active");
document.getElementById(btn.dataset.tab).classList.add("active");
document.getElementById("result").textContent = "Pick options above and click a lookup button.";
});
});

// Load dictionary
try {
const res = await fetch("data.json");
data = await res.json();
} catch (e) {
console.error("Could not load data.json", e);
}

// Placement lookup
document.getElementById("p-lookup").addEventListener("click", () => {
const planet = document.getElementById("p-planet").value;
const sign = document.getElementById("p-sign").value;
const key = `${planet}|${sign}`;
const text = data.placements?.[key];
document.getElementById("result").textContent =
text || `No description yet for ${planet} in ${sign}.`;
});

// Aspect lookup
document.getElementById("a-lookup").addEventListener("click", () => {
const p1 = document.getElementById("a-planet1").value;
const s1 = document.getElementById("a-sign1").value;
const aspect = document.getElementById("a-type").value;
const p2 = document.getElementById("a-planet2").value;
const s2 = document.getElementById("a-sign2").value;
const key = aspectKey(p1, s1, aspect, p2, s2);
const text = data.aspects?.[key];
document.getElementById("result").textContent =
text || `No description yet for ${p1} in ${s1} ${aspect} ${p2} in ${s2}.`;
});
}

init();
