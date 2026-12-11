/* =====================================================================
   VOICE OUTPUT — TEXT TO SPEECH
   Les transcriptions des enfants ne sont pas conservées par défaut.
===================================================================== */

function speakEnglish(text, onEndCallback = null) {
    if (!text || typeof text !== 'string') {
        if (onEndCallback) onEndCallback();
        return;
    }

    if (!('speechSynthesis' in window)) {
        if (onEndCallback) onEndCallback();
        return;
    }

    try {
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        utterance.pitch = 1.12;

        if (onEndCallback) utterance.onend = onEndCallback;
        utterance.onerror = () => {
            if (onEndCallback) onEndCallback();
        };

        window.speechSynthesis.speak(utterance);
    } catch (error) {
        console.error('Erreur de synthèse vocale :', error.message);
        if (onEndCallback) onEndCallback();
    }
}

// Conservée temporairement pour compatibilité avec d'anciens appels.
// Elle ne sauvegarde aucune parole ni réponse.
function saveVoiceExchangeToDB() {
    return false;
}
