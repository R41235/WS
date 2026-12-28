const title = document.getElementById("title");
const word  = document.getElementById("word");
const dots  = document.querySelectorAll(".dot");

const WORD_EVERY = 3000;
const DOT_EVERY  = 1000;
const GLITCH_TIME = 800;

let count = 1;
let index = 0;

const words = [["en", "soon"], ["ar", "قريبًا"]];
 
const swaps = 
{
  s: "S",
  o: "0",
  n: "И",
  "ق": "قـ",
  "ر": "ر",
  "ي": "يـ&ـ",
  "ب": "ب",
  "ا": "أ"
};

const symbols = "S0Иقـرـيـبـاـ";

const wordInterval = setInterval(cycleWord, WORD_EVERY);
const dotInterval  = setInterval(updateDots, DOT_EVERY);

function pick(s)
{
    return s[Math.floor(Math.random() * s.length)];
}

function toggleDot(d, i) 
{
  d.classList.toggle("on", i < count);
}

function updateDots() 
{
  count = (count % 3) + 1;
  dots.forEach(toggleDot);
}

function show(text) 
{
  word.textContent = text;
  word.dataset.text = text;
}
  
function getIndex(_, i) 
{
  return i;
}

function randomSort() 
{
  return Math.random() - 0.5;
}

function corrupt(text, amount) 
{
  const chars = Array.from(text);
  const spots = chars.map(getIndex).sort(randomSort).slice(0, amount);

  function replaceChar(i) 
  {
    const c = chars[i];
    chars[i] = swaps[c] ? pick(swaps[c]) : pick(symbols);

    if (Math.random() < 0.3) 
    {
      chars[i] += pick(symbols);
    }
  }

  spots.forEach(replaceChar);
  return chars.join("");
}

function cycleWord() 
{
  index = (index + 1) % words.length;

  const [lang, text] = words[index];

  title.classList.add("glitch");

  const oldText = word.textContent;

  const damage =[1, 2, 3, 4, 4, 3, 2, 1];

  let step = 0;

  function animateGlitch() 
  {
    if (step === 4) 
    { 
      title.lang = lang;
      title.dir = lang === "ar" ? "rtl" : "ltr";
    }

    if (step >= damage.length) 
    {
      clearInterval(timer);
      show(text);
      title.classList.remove("glitch");
    } 
    else
    {
      show(corrupt(step < 4 ? oldText : text, damage[step]));
    }

    step++;
  }

  const timer = setInterval(animateGlitch, GLITCH_TIME / 9);
}