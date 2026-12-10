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
    backendBaseUrl: '', // Ex: 'http://localhost:8000'
    endpoints: {
        authLogin: '/api/auth/login',
        authRegister: '/api/auth/register',
        progressSync: '/api/progress/sync',
        aiGenerate: '/api/ai/generate',
        voiceSave: '/api/voice/save',
        voiceQuery: '/api/voice/query'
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