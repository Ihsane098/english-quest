
// ==========================================
// CURIOFUN - FOXY VOICE AI (FIRST TEST)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // 1. Create Foxy's voice interface
  const voiceBox = document.createElement("div");

  voiceBox.id = "foxy-voice-box";

  voiceBox.innerHTML = `
    <div style="
      position:fixed;
      right:20px;
      bottom:20px;
      width:280px;
      padding:20px;
      background:white;
      border-radius:20px;
      box-shadow:0 5px 25px rgba(0,0,0,0.2);
      z-index:9999;
      text-align:center;
      font-family:Arial,sans-serif;
    ">
      <div style="font-size:45px;">🦊</div>

      <h3 style="color:#e67e22;">Talk with Foxy!</h3>

      <p id="foxy-status">
        Hi! Click the microphone and talk to me!
      </p>

      <button id="foxy-mic-btn" type="button"
        style="
          background:#ff9f43;
          color:white;
          border:none;
          border-radius:50%;
          width:65px;
          height:65px;
          font-size:28px;
          cursor:pointer;
        ">
        🎤
      </button>

      <p id="foxy-transcript"
        style="color:#555;font-size:13px;">
        Your words will appear here.
      </p>
    </div>
  `;

  document.body.appendChild(voiceBox);

  // 2. Get interface elements
  const micButton = document.getElementById("foxy-mic-btn");
  const status = document.getElementById("foxy-status");
  const transcript = document.getElementById("foxy-transcript");

  // 3. Configure Speech Recognition
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    status.textContent =
      "Sorry! Please use Google Chrome or Microsoft Edge.";
    micButton.disabled = true;
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  // 4. Foxy speaks
  function foxySpeak(message) {

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);

    speech.lang = "en-US";
    speech.rate = 0.9;
    speech.pitch = 1.3;

    window.speechSynthesis.speak(speech);
  }

  // 5. Start listening when button is clicked
  micButton.addEventListener("click", () => {

    transcript.textContent = "";
    status.textContent = "I'm listening... 👂";
    micButton.textContent = "🔴";

    try {
      recognition.start();
    } catch (error) {
      status.textContent = "Please wait and try again.";
    }
  });

  // 6. When the child finishes speaking
  recognition.onresult = (event) => {

    const spokenText =
      event.results[0][0].transcript;

    transcript.textContent =
      "You said: " + spokenText;

    status.textContent =
      "Great! Now listen to me! 🦊";

    foxySpeak("You said: " + spokenText);
  };

  // 7. Handle errors
  recognition.onerror = (event) => {

    status.textContent =
      "Microphone error: " + event.error;

    micButton.textContent = "🎤";
  };

  // 8. Recognition finished
  recognition.onend = () => {

    micButton.textContent = "🎤";

    if (status.textContent === "I'm listening... 👂") {
      status.textContent = "Click the microphone to try again!";
    }
  };

});
