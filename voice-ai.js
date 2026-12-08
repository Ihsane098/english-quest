
/* ==========================================
   CURIOFUN - LUMI VOICE AI
   Speech To Text (STT) + Text To Speech (TTS)
   ========================================== */

console.log("CURIOFUN VOICE AI LOADED!");

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const LumiVoice = {
  recognition: null,
  isListening: false,
  supported: Boolean(SpeechRecognition)
};

// ==========================================
// 1. LUMI SPEAKS (TTS)
// ==========================================

function lumiSpeak(text) {
  if (!("speechSynthesis" in window)) {
    console.warn("Speech synthesis is not supported.");
    return;
  }

  window.speechSynthesis.cancel();

  const message = new SpeechSynthesisUtterance(text);
  message.lang = "en-US";
  message.rate = 0.9;
  message.pitch = 1.1;

  window.speechSynthesis.speak(message);
}

// ==========================================
// 2. LUMI LISTENS (STT)
// ==========================================

if (LumiVoice.supported) {
  LumiVoice.recognition = new SpeechRecognition();

  LumiVoice.recognition.lang = "en-US";
  LumiVoice.recognition.continuous = false;
  LumiVoice.recognition.interimResults = false;
  LumiVoice.recognition.maxAlternatives = 3;

  LumiVoice.recognition.onstart = () => {
    LumiVoice.isListening = true;
    updateVoiceFeedback("Lumi is listening...");
  };

  LumiVoice.recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();

    console.log("Child said:", transcript);

    updateVoiceFeedback("You said: " + transcript);

    if (typeof window.lumiHandleVoiceAnswer === "function") {
      window.lumiHandleVoiceAnswer(transcript);
    } else {
      console.warn("No voice answer handler is connected yet.");
    }
  };

  LumiVoice.recognition.onerror = (event) => {
    console.error("Lumi voice error:", event.error);

    if (event.error === "not-allowed") {
      updateVoiceFeedback("Please allow microphone access.");
    } else if (event.error === "no-speech") {
      updateVoiceFeedback("I didn't hear you. Try again!");
    } else {
      updateVoiceFeedback("Voice recognition error. Please try again.");
    }
  };

  LumiVoice.recognition.onend = () => {
    LumiVoice.isListening = false;
  };

} else {
  console.warn("Speech recognition is not supported in this browser.");
}

// ==========================================
// 3. START AND STOP LISTENING
// ==========================================

function lumiStartListening() {
  if (!LumiVoice.supported) {
    updateVoiceFeedback("Your browser does not support voice recognition.");
    return;
  }

  if (LumiVoice.isListening) return;

  try {
    LumiVoice.recognition.start();
  } catch (error) {
    console.error("Could not start recognition:", error);
  }
}

function lumiStopListening() {
  if (LumiVoice.recognition && LumiVoice.isListening) {
    LumiVoice.recognition.stop();
  }
}

// ==========================================
// 4. UPDATE THE VOICE MESSAGE
// ==========================================

function updateVoiceFeedback(message) {
  const feedback = document.getElementById("lumi-voice-feedback");

  if (feedback) {
    feedback.textContent = message;
  }
}

// ==========================================
// 5. MAKE FUNCTIONS AVAILABLE TO THE GAME
// ==========================================

window.lumiSpeak = lumiSpeak;
window.lumiStartListening = lumiStartListening;
window.lumiStopListening = lumiStopListening;
window.lumiVoiceSupported = LumiVoice.supported;
