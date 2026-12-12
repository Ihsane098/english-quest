/* =====================================================================
   CONFIGURATION GLOBALE CURIOFUN • ENGLISHQUEST
===================================================================== */
const APP_CONFIG = {
    appName: 'CurioFun • EnglishQuest',
    storageKeys: {
        auth: 'curiofun_auth_session_v1',
        progress: 'curiofun_progress_v1',
        voiceDb: 'curiofun_voice_db_v1'
    },
    backendBaseUrl: (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:3000' : '', // URL du backend local; définir l'URL HTTPS du backend après déploiement
    endpoints: {
        authLogin: '/api/auth/login',
        authRegister: '/api/auth/register',
        progressSync: '/api/progress/sync',
        aiGenerate: '/api/ai/generate',
        voiceSave: '/api/voice/save',
        voiceQuery: '/api/voice/query',
        lumiChat: '/api/lumi/chat'
    },
    voiceDb: {
        enabled: true
    },
    aiModel: {
        provider: 'backend-or-gemini',
        geminiModel: 'gemini-3-flash-preview',
        apiKey: '' // Mets ta clé API ici ou laisse ton backend gérer /api/ai/generate
    }
};