const input = document.getElementById("input");
const text = document.getElementById("text");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const setInfo = document.getElementById("setInfo");
const keys = document.querySelectorAll(".keyboard span");

let timer = null;
let time = 0;
let started = false;
let finished = false;

const sets = [
    ["The quick brown fox jumps over the lazy dog.", "Typing builds speed and accuracy.", "Practice daily to improve typing."],
    ["Coding requires logic and patience.", "Errors help you learn better.", "Debugging sharpens your thinking."],
    ["Stay consistent with your goals.", "Discipline leads to success.", "Focus on progress not perfection."],
    ["Technology keeps evolving daily.", "Learning never truly ends.", "Curiosity drives innovation."],
    ["Hard work beats talent sometimes.", "Effort creates real results.", "Stay determined always."],
    ["Small steps lead to big wins.", "Consistency is powerful.", "Keep pushing forward."],
    ["Think before you type quickly.", "Accuracy matters in typing.", "Speed follows accuracy."],
    ["Web development is creative.", "Design and code go together.", "User experience is important."],
    ["Mistakes are part of learning.", "Never fear failure.", "Growth comes from effort."],
    ["Practice makes things easier.", "Repetition builds mastery.", "Stay focused daily."],
    ["Time management is essential.", "Avoid distractions while working.", "Plan your tasks well."],
    ["Believe in your abilities.", "Confidence improves performance.", "Keep improving yourself."]
];

let currentSet = 0;
let currentSentence = 0;

function startTimer() {
    timer = setInterval(() => {
        time++;
        timeDisplay.innerText = time;

        let words = input.value.length / 5;
        let wpm = Math.round((words / time) * 60);
        wpmDisplay.innerText = wpm || 0;
    }, 1000);
}

function loadSentence() {
    const sentence = sets[currentSet][currentSentence];

    text.innerHTML = "";
    sentence.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        text.appendChild(span);
    });

    input.value = "";
    finished = false;
    setInfo.innerText = `Set ${currentSet + 1} of 12 • Sentence ${currentSentence + 1}`;
}

input.addEventListener("input", () => {
    const spans = text.querySelectorAll("span");
    const value = input.value.split("");

    let correct = true;

    spans.forEach((span, index) => {
        const char = value[index];

        if (char == null) {
            span.classList.remove("correct", "wrong");
            correct = false;
        } else if (char === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("wrong");
        } else {
            span.classList.add("wrong");
            span.classList.remove("correct");
            correct = false;
        }
    });

    if (!started) {
        started = true;
        startTimer();
    }

    finished = correct;

    if (correct) {
        clearInterval(timer);
    }
});

function nextSentence() {
    if (!finished) {
        alert("Finish the sentence first.");
        return;
    }

    clearInterval(timer);
    time = 0;
    started = false;
    finished = false;

    timeDisplay.innerText = 0;
    wpmDisplay.innerText = 0;

    currentSentence++;

    if (currentSentence >= sets[currentSet].length) {
        currentSentence = 0;
        currentSet++;

        if (currentSet >= sets.length) {
            alert("All sets completed!");
            currentSet = 0;
        }
    }

    loadSentence();
}

function resetSet() {
    currentSentence = 0;
    loadSentence();
}

input.addEventListener("keydown", (e) => {
    keys.forEach(key => {
        if (key.innerText.toLowerCase() === e.key.toLowerCase()) {
            key.classList.add("active");
            setTimeout(() => key.classList.remove("active"), 150);
        }
    });
});

loadSentence();