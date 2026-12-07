
// ==========================================
// CURIOFUN - LUMI VOICE AI
// Version 1 : moteur vocal intégré
// ==========================================

console.log("CURIOFUN - LUMI VOICE AI LOADED!");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

// État du moteur vocal
const lumi = {
    recognition: null,
    isListening: false,
    supported: Boolean(SpeechRecognition)
};

// ------------------------------------------
// 1. TEXT TO SPEECH
// ------------------------------------------

function lumiSpeak(text) {
    if (!("speechSynthesis" in window)) {
        console.error("Speech synthesis is not supported.");
        return;
    }

    window.speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance(text);

    message.lang = "en-US";
    message.rate = 0.9;
    message.pitch = 1.1;

    window.speechSynthesis.speak(message);
}

window.lumiSpeak = lumiSpeak;

// ------------------------------------------
// 2. INITIALISER LA RECONNAISSANCE VOCALE
// ------------------------------------------

if (lumi.supported) {
    lumi.recognition = new SpeechRecognition();

    lumi.recognition.lang = "en-US";
    lumi.recognition.continuous = false;
    lumi.recognition.interimResults = false;
    lumi.recognition.maxAlternatives = 3;

    lumi.recognition.onstart = () => {
        lumi.isListening = true;
        console.log("Lumi is listening...");
    };

    lumi.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;

        console.log("Child said:", transcript);

        if (typeof window.lumiHandleVoiceAnswer === "function") {
            window.lumiHandleVoiceAnswer(transcript);
        }
    };

    lumi.recognition.onerror = (event) => {
        console.error("Lumi voice error:", event.error);
    };

    lumi.recognition.onend = () => {
        lumi.isListening = false;
        console.log("Lumi stopped listening.");
    };

} else {
    console.warn(
        "Speech recognition is not supported in this browser."
    );
}

// ------------------------------------------
// 3. DEMARRER L'ECOUTE
// ------------------------------------------

function lumiStartListening() {
    if (!lumi.supported || !lumi.recognition) {
        console.error("Voice recognition unavailable.");
        return;
    }

    if (lumi.isListening) return;

    try {
        lumi.recognition.start();
    } catch (error) {
        console.error("Cannot start listening:", error);
    }
}

window.lumiStartListening = lumiStartListening;

// ------------------------------------------
// 4. ARRETER L'ECOUTE
// ------------------------------------------

function lumiStopListening() {
    if (lumi.recognition && lumi.isListening) {
        lumi.recognition.stop();
    }
}

window.lumiStopListening = lumiStopListening;

// ------------------------------------------
// 5. VERIFIER LA DISPONIBILITE
// ------------------------------------------

window.lumiVoiceSupported = lumi.supported;
