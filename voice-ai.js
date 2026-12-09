// CurioFun - Lumi Voice AI (browser-based STT + TTS)
const LumiVoice = {
  isListening: false,
  recognition: null,
  supported: false
};

function setVoiceFeedback(message) {
  ["lumi-voice-feedback", "lumi-floating-feedback"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
  });
}

function lumiSpeak(text) {
  if (!("speechSynthesis" in window) || !text) {
    setVoiceFeedback("Text-to-speech is not available in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  utterance.pitch = 1.05;
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(v => v.lang === "en-US") || voices.find(v => v.lang.startsWith("en"));
  if (englishVoice) utterance.voice = englishVoice;
  window.speechSynthesis.speak(utterance);
}

function initSpeechToText() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    LumiVoice.supported = false;
    window.lumiVoiceSupported = false;
    setVoiceFeedback("Voice recognition is not supported. Please use Google Chrome.");
    const btn = document.getElementById("lumi-floating-mic-btn");
    if (btn) btn.disabled = true;
    return;
  }

  LumiVoice.supported = true;
  window.lumiVoiceSupported = true;
  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    LumiVoice.isListening = true;
    setVoiceFeedback("🎤 Listening... Speak in English!");
    const btn = document.getElementById("lumi-floating-mic-btn");
    if (btn) btn.textContent = "⏹ Stop listening";
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();
    setVoiceFeedback('You said: "' + transcript + '"');
    if (typeof window.lumiHandleVoiceAnswer === "function" && window.lumiHasActiveChallenge?.()) {
      window.lumiHandleVoiceAnswer(transcript);
    } else {
      const reply = 'Great speaking! I heard: ' + transcript;
      setVoiceFeedback("Lumi: " + reply);
      lumiSpeak(reply);
    }
  };

  recognition.onerror = (event) => {
    setVoiceFeedback("Microphone error: " + event.error + ". Check microphone permission.");
  };

  recognition.onend = () => {
    LumiVoice.isListening = false;
    const btn = document.getElementById("lumi-floating-mic-btn");
    if (btn) btn.textContent = "🎤 Speak to Lumi";
  };

  LumiVoice.recognition = recognition;
}

function lumiStartListening() {
  if (!LumiVoice.recognition) initSpeechToText();
  if (!LumiVoice.supported || LumiVoice.isListening) return;
  try {
    window.speechSynthesis?.cancel();
    LumiVoice.recognition.start();
  } catch (error) {
    setVoiceFeedback("The microphone is already starting. Please try again.");
  }
}

function lumiStopListening() {
  if (LumiVoice.recognition && LumiVoice.isListening) LumiVoice.recognition.stop();
}

function createFloatingMic() {
  if (document.getElementById("lumi-floating-mic-btn")) return;
  const panel = document.createElement("div");
  panel.id = "lumi-floating-voice";
  panel.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:10000;display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:260px;font-family:Arial,sans-serif;";
  const feedback = document.createElement("div");
  feedback.id = "lumi-floating-feedback";
  feedback.textContent = "Hi! I'm Lumi. Tap the microphone and speak English.";
  feedback.style.cssText = "background:#fff;color:#243047;border:1px solid #dbe4f0;border-radius:12px;padding:9px 12px;box-shadow:0 4px 16px rgba(0,0,0,.12);font-size:12px;max-width:240px;";
  const button = document.createElement("button");
  button.id = "lumi-floating-mic-btn";
  button.type = "button";
  button.textContent = "🎤 Speak to Lumi";
  button.style.cssText = "border:0;border-radius:999px;padding:12px 18px;background:#0e7490;color:white;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 5px 15px rgba(0,0,0,.2);";
  button.addEventListener("click", () => {
    if (LumiVoice.isListening) lumiStopListening();
    else lumiStartListening();
  });
  panel.append(feedback, button);
  document.body.appendChild(panel);
}

window.lumiSpeak = lumiSpeak;
window.lumiStartListening = lumiStartListening;
window.lumiStopListening = lumiStopListening;
window.lumiVoiceSupported = false;

document.addEventListener("DOMContentLoaded", () => {
  createFloatingMic();
  initSpeechToText();
  if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
});
