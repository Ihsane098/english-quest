const LUMI_API_URL = "http://localhost:3000/api/chat";

const LumiVoice = {
  isListening: false,
  recognition: null,
  supported: false
};

function setVoiceFeedback(text) {
  const el = document.getElementById("lumi-voice-feedback");
  if (el) el.textContent = text;
  console.log("[LumiVoice]", text);
}

// 4. Lire la réponse à voix haute (Text-to-Speech)
function lumiSpeak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  utterance.pitch = 1.1;

  const voices = window.speechSynthesis.getVoices();
  const enVoice =
    voices.find((v) => v.lang.startsWith("en-US")) ||
    voices.find((v) => v.lang.startsWith("en"));
  if (enVoice) utterance.voice = enVoice;

  window.speechSynthesis.speak(utterance);
}

// 2 & 3. Envoyer le texte au backend et récupérer la réponse
async function sendToBackendAndSpeak(transcript) {
  const cleanText = (transcript || "").trim();
  if (!cleanText) return;

  setVoiceFeedback(`You said: "${cleanText}" — Sending to Lumi...`);

  try {
    const res = await fetch(LUMI_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: cleanText })
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const reply =
      data.reply || data.response || data.message || "I didn't get a reply.";

    setVoiceFeedback(`Lumi: ${reply}`);
    lumiSpeak(reply);
  } catch (err) {
    console.warn("Backend indisponible, test local activé :", err);
    const fallback = `Lumi heard: "${cleanText}". Good job speaking English!`;
    setVoiceFeedback(`Lumi (test): ${fallback}`);
    lumiSpeak(fallback);
  }
}

// 1. Reconnaissance vocale (Speech-to-Text)
function initSpeechToText() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    LumiVoice.supported = false;
    setVoiceFeedback("Speech recognition is not supported in this browser.");
    return;
  }

  LumiVoice.supported = true;
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    LumiVoice.isListening = true;
    setVoiceFeedback("Listening... Speak now!");
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    sendToBackendAndSpeak(transcript);
  };

  recognition.onerror = (event) => {
    LumiVoice.isListening = false;
    setVoiceFeedback(`Mic error: ${event.error}`);
  };

  recognition.onend = () => {
    LumiVoice.isListening = false;
  };

  LumiVoice.recognition = recognition;
}

function lumiStartListening() {
  if (!LumiVoice.recognition) initSpeechToText();
  if (!LumiVoice.supported || LumiVoice.isListening) return;
  window.speechSynthesis.cancel();
  LumiVoice.recognition.start();
}

function lumiStopListening() {
  if (LumiVoice.recognition && LumiVoice.isListening) {
    LumiVoice.recognition.stop();
  }
}

// Bouton micro de secours si #lumi-mic-btn n'est pas visible sur l'écran
function ensureMicButton() {
  if (document.getElementById("lumi-mic-btn")) return;

  const box = document.createElement("div");
  box.style.cssText =
    "position:fixed;right:20px;bottom:20px;z-index:9999;background:#fff;border:2px solid #0ea5e9;border-radius:12px;padding:10px 14px;box-shadow:0 6px 20px rgba(0,0,0,.15);max-width:260px;font-family:sans-serif;font-size:13px;";

  const btn = document.createElement("button");
  btn.id = "lumi-mic-btn";
  btn.type = "button";
  btn.textContent = "🎤 Speak to Lumi";
  btn.style.cssText =
    "background:#0ea5e9;color:#fff;border:none;border-radius:999px;padding:8px 14px;font-weight:bold;cursor:pointer;margin-bottom:8px;";
  btn.onclick = () =>
    LumiVoice.isListening ? lumiStopListening() : lumiStartListening();

  const feedback = document.createElement("div");
  feedback.id = "lumi-voice-feedback";
  feedback.textContent = "Ready to listen.";

  box.appendChild(btn);
  box.appendChild(feedback);
  document.body.appendChild(box);
}

window.lumiSpeak = lumiSpeak;
window.lumiStartListening = lumiStartListening;
window.lumiStopListening = lumiStopListening;

window.addEventListener("DOMContentLoaded", () => {
  initSpeechToText();
  ensureMicButton();
  if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
});