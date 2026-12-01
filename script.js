const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.getElementById("year").textContent = new Date().getFullYear();

const assistantPanel = document.getElementById("portfolio-assistant-panel");
const assistantFab = document.querySelector(".assistant-fab");
const assistantClose = document.querySelector(".assistant-close");
const assistantReset = document.querySelector(".assistant-reset");
const assistantForm = document.querySelector(".assistant-form");
const assistantInput = document.getElementById("assistant-question");
const assistantMessages = document.querySelector(".assistant-messages");
const assistantSuggestions = document.querySelector(".assistant-suggestions");
const assistantVoiceToggle = document.querySelector(".assistant-voice-toggle");
const assistantVoiceStatus = document.querySelector(".assistant-voice-status");
let lastAssistantFocus = null;
let voiceRepliesEnabled = true;
let activeSpeechId = 0;
const voiceRepliesAvailable = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

if (!voiceRepliesAvailable) {
  assistantVoiceToggle.disabled = true;
  assistantVoiceToggle.setAttribute("aria-pressed", "false");
  assistantVoiceStatus.textContent = "Voice replies aren't supported by this browser. Text chat is still available.";
} else {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    if (
      window.speechSynthesis.getVoices().length &&
      assistantVoiceStatus.textContent.startsWith("No system speech voice detected.")
    ) {
      assistantVoiceStatus.textContent = "Speech voice ready. Check device volume and browser audio if you still hear nothing.";
    }
  });
}

function speakReply(text) {
  if (!voiceRepliesAvailable || !voiceRepliesEnabled) return;

  const speechId = ++activeSpeechId;
  window.speechSynthesis.cancel();
  const utterance = new window.SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 1;
  const voices = window.speechSynthesis.getVoices();
  const selectedVoice = voices.find((voice) => /^en(-|_)/i.test(voice.lang)) || voices[0];
  if (selectedVoice) utterance.voice = selectedVoice;
  utterance.onend = () => {
    if (speechId !== activeSpeechId) return;
    assistantVoiceStatus.textContent = window.speechSynthesis.getVoices().length
      ? "Reply spoken. If you couldn't hear it, check your device volume and browser audio settings."
      : "Your browser has no speech voices available. Enable/install a system text-to-speech voice, then check device volume.";
  };
  utterance.onerror = (event) => {
    if (speechId !== activeSpeechId || event.error === "canceled" || event.error === "interrupted") return;
    assistantVoiceStatus.textContent = `Voice playback failed (${event.error}). Text replies are still available. Check your device audio settings.`;
  };
  assistantVoiceStatus.textContent = voices.length
    ? "Speaking reply… If silent, check your device volume and browser audio settings."
    : "No system speech voice detected. Trying browser speech; enable/install a text-to-speech voice if silent.";
  window.speechSynthesis.resume();
  window.speechSynthesis.speak(utterance);
}

function stopSpeech() {
  activeSpeechId += 1;
  if (voiceRepliesAvailable) window.speechSynthesis.cancel();
}

const answers = [
  { terms: ["gateway", "llm", "ai project", "circuit breaker", "router", "routing"], answer: "Divya’s featured project is a Spring Boot AI gateway. It authenticates users with JWT, routes prompts between local and premium providers, and protects premium-provider calls with Resilience4j.", link: { label: "View featured project", href: "#featured" } },
  { terms: ["backend", "technology", "technologies", "java", "spring", "stack", "skill"], answer: "Her backend toolkit includes Java, Spring Boot, Spring MVC, Spring Security, JWT, REST APIs, JPA, Hibernate, Resilience4j, and MySQL.", link: { label: "Explore all skills", href: "#skills" } },
  { terms: ["study", "studying", "education", "mca", "college", "degree", "university"], answer: "Divya is pursuing a Master of Computer Applications at The Oxford College of Engineering in Bengaluru (VTU), from 2026 to 2028. She completed BCA with a 9.5 CGPA and University First Rank.", link: { label: "See education", href: "#education" } },
  { terms: ["contact", "email", "reach", "linkedin", "github", "location"], answer: "You can reach Divya at divyasankratti72@gmail.com. She is based in Bengaluru, Karnataka, and is available on GitHub and LinkedIn.", link: { label: "Go to contact", href: "#contact" } },
  { terms: ["hostel", "voting", "portfolio", "other project", "projects"], answer: "Alongside the AI gateway, Divya built a Hostel Management System and an Online Voting System using PHP and MySQL.", link: { label: "Browse projects", href: "#projects" } },
  { terms: ["certificate", "certification", "course"], answer: "Her certifications include JPMorgan Chase Software Engineering Job Simulation, Spring and Spring Boot with Madan Reddy, Java Programming, Simplilearn Full Stack, and Generative AI.", link: { label: "See certifications", href: "#certifications" } },
  { terms: ["language", "languages", "speak"], answer: "The languages listed on Divya’s portfolio are Kannada, English, and Hindi.", link: { label: "About Divya", href: "#about" } }
];

function findAnswer(question) {
  const normalized = question.toLowerCase();
  return answers.find(({ terms }) => terms.some((term) => normalized.includes(term))) || {
    answer: "I don’t have that detail in Divya’s portfolio, so I don’t want to guess. I can help with her projects, skills, education, certifications, languages, or contact links.",
    link: { label: "Explore the portfolio", href: "#about" }
  };
}

function openAssistant() {
  lastAssistantFocus = document.activeElement;
  assistantPanel.hidden = false;
  assistantFab.classList.add("fab-open");
  assistantFab.setAttribute("aria-expanded", "true");
  assistantFab.querySelector(".fab-label").textContent = "Close assistant";
  speakReply("Hi! I'm Divya's portfolio guide. Divya is a backend-focused developer and MCA student in Bengaluru, building secure Java and Spring Boot APIs while exploring AI-integrated systems. Ask me about her projects, skills, education, or how to connect.");
  window.setTimeout(() => assistantInput.focus(), 0);
}

function closeAssistant() {
  stopSpeech();
  assistantPanel.hidden = true;
  assistantFab.classList.remove("fab-open");
  assistantFab.setAttribute("aria-expanded", "false");
  assistantFab.querySelector(".fab-label").textContent = "Ask About My Portfolio";
  lastAssistantFocus?.focus();
}

assistantFab.addEventListener("click", () => assistantPanel.hidden ? openAssistant() : closeAssistant());
assistantClose.addEventListener("click", closeAssistant);
document.getElementById("open-assistant").addEventListener("click", openAssistant);
assistantVoiceToggle.addEventListener("click", () => {
  voiceRepliesEnabled = !voiceRepliesEnabled;
  assistantVoiceToggle.setAttribute("aria-pressed", String(voiceRepliesEnabled));
  assistantVoiceToggle.classList.toggle("voice-muted", !voiceRepliesEnabled);
  assistantVoiceToggle.setAttribute("aria-label", voiceRepliesEnabled ? "Mute voice replies" : "Enable voice replies");
  assistantVoiceToggle.title = voiceRepliesEnabled ? "Mute voice replies" : "Enable voice replies";
  if (voiceRepliesEnabled) {
    speakReply("Voice replies are on.");
  } else {
    stopSpeech();
    assistantVoiceStatus.textContent = "Voice replies are muted. Text replies remain available.";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !assistantPanel.hidden) closeAssistant();
});

function askQuestion(question) {
  const trimmed = question.trim();
  if (!trimmed) return;
  const result = findAnswer(trimmed);
  const pair = document.createElement("div");
  pair.className = "message-pair";
  pair.innerHTML = `<div class="assistant-message assistant-message-user"><p></p></div><div class="assistant-message assistant-message-bot"><span class="message-label">PORTFOLIO ASSISTANT</span><p></p><a class="assistant-answer-link" href="${result.link.href}">${result.link.label} ↗</a></div>`;
  pair.querySelector(".assistant-message-user p").textContent = trimmed;
  pair.querySelector(".assistant-message-bot p").textContent = result.answer;
  assistantMessages.appendChild(pair);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
  assistantSuggestions.hidden = true;
  assistantInput.value = "";
  speakReply(result.answer);
  pair.querySelector(".assistant-answer-link").addEventListener("click", closeAssistant);
}

assistantSuggestions.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => askQuestion(button.dataset.question));
});

assistantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  askQuestion(assistantInput.value);
});

assistantReset.addEventListener("click", () => {
  assistantMessages.querySelectorAll(".message-pair").forEach((message) => message.remove());
  assistantSuggestions.hidden = false;
  assistantInput.value = "";
  assistantInput.focus();
});

document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  const education = document.getElementById("education");
  ["about", "skills", "featured", "projects"].forEach((id) => {
    const section = document.getElementById(id);
    if (main && education && section) main.insertBefore(section, education);
  });
});
