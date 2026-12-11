/* CurioFun — configuration unique du frontend */
const APP_CONFIG = Object.freeze({
    appName: 'CurioFun',
    backendBaseUrl: 'https://7tkk07xt-3000.uks1.devtunnels.ms',
    storageKeys: {
        auth: 'curiofun_auth_session_v2',
        preferences: 'curiofun_preferences_v1'
    },
    endpoints: {
        register: '/auth/register',
        login: '/auth/login',
        parentProfile: '/auth/profile',
        parentPassword: '/auth/password',
        children: '/children',
        childLogin: '/children/login',
        childSession: id => `/children/${encodeURIComponent(id)}/session`,
        child: id => `/children/${encodeURIComponent(id)}`,
        childPin: id => `/children/${encodeURIComponent(id)}/pin`,
        placementQuestions: '/api/level-test/questions',
        placementEvaluate: '/api/level-test/evaluate',
        placementResult: '/api/level-test/result',
        worlds: '/api/worlds',
        worldProgress: id => `/api/worlds/${encodeURIComponent(id)}/progress`,
        worldComplete: id => `/api/worlds/${encodeURIComponent(id)}/complete`,
        lesson: '/api/lumi/lesson',
        exercises: '/api/lumi/exercises',
        story: '/api/lumi/story',
        practice: '/api/lumi/practice',
        lumiTopics: '/api/lumi/topics',
        learningSubmit: '/api/learning/submit',
        learningSkills: '/api/learning/skills',
        learningProgress: '/api/learning/progress',
        learningChildProgress: id => `/api/learning/children/${encodeURIComponent(id)}/progress`,
        learningPresence: '/api/learning/presence',
        learningPreferences: '/api/learning/preferences',
        learningCatalog: '/api/learning/catalog'
    },
    requestTimeoutMs: 20000
});
