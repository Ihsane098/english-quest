function speakEnglish(text, onEndCallback = null) {
    if ('speechSynthesis' in window) {
        try {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.lang = 'en-US';
            utter.rate = 0.9;
            utter.pitch = 1.12;
            if (onEndCallback) utter.onend = onEndCallback;
            window.speechSynthesis.speak(utter);
        } catch (err) {
            if (onEndCallback) setTimeout(onEndCallback, 1000);
        }
    } else if (onEndCallback) {
        setTimeout(onEndCallback, 1000);
    }
}

function saveVoiceExchangeToDB(childSpeech, lumiReply, username = 'Lina', worldId = 1) {
    if (!APP_CONFIG.voiceDb.enabled) return;

    const record = {
        id: Date.now(),
        username,
        worldId,
        childSpeech,
        lumiReply
    };

    try {
        const list = JSON.parse(localStorage.getItem(APP_CONFIG.voiceDb.storageKey) || '[]');
        list.push(record);
        localStorage.setItem(APP_CONFIG.voiceDb.storageKey, JSON.stringify(list.slice(-50)));
    } catch (err) {}

    if (APP_CONFIG.backendBaseUrl && APP_CONFIG.endpoints.voiceSave) {
        fetch(`${APP_CONFIG.backendBaseUrl}${APP_CONFIG.endpoints.voiceSave}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record)
        }).catch(() => {});
    }
}