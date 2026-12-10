const APP_CONFIG = {
    backendBaseUrl: '',
    endpoints: {
        authLogin: '/api/auth/login',
        progressSync: '/api/progress/sync',
        aiGenerate: '/api/ai/generate',
        voiceSave: '/api/voice/save',
        voiceQuery: '/api/voice/query'
    },
    voiceDb: {
        enabled: true,
        storageKey: 'curiofun_voice_db_v1'
    },
    aiModel: {
        provider: 'backend-or-gemini',
        geminiModel: 'gemini-3-flash-preview',
        apiKey: ''
    }
};

async function callAIModelJSON(prompt, responseSchema, fallbackValue) {
    try {
        if (APP_CONFIG.backendBaseUrl && APP_CONFIG.endpoints.aiGenerate) {
            const backendRes = await fetch(`${APP_CONFIG.backendBaseUrl}${APP_CONFIG.endpoints.aiGenerate}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, responseSchema })
            });
            if (backendRes.ok) {
                const backendData = await backendRes.json();
                if (backendData && backendData.data) return backendData.data;
            }
        }

        if (!APP_CONFIG.aiModel.apiKey) {
            return fallbackValue;
        }

        const modelName = APP_CONFIG.aiModel.geminiModel || 'gemini-3-flash-preview';
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${APP_CONFIG.aiModel.apiKey}`;

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    responseMimeType: 'application/json',
                    responseSchema
                }
            })
        });

        const result = await response.json();
        const rawJson = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        return rawJson ? JSON.parse(rawJson) : fallbackValue;
    } catch (err) {
        return fallbackValue;
    }
}