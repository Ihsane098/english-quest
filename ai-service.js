/* CurioFun — client HTTP unique. Aucun appel direct à Groq/Gemini depuis le navigateur. */
class ApiError extends Error {
    constructor(message, status = 0, payload = null) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.payload = payload;
    }
}

async function apiRequest(path, options = {}) {
    const { method = 'GET', body, auth = true, headers = {} } = options;
    if (!APP_CONFIG.backendBaseUrl) throw new ApiError('URL du backend non configurée.');
    const requestHeaders = { ...headers };
    if (body !== undefined) requestHeaders['Content-Type'] = 'application/json';
    if (auth && typeof authState !== 'undefined' && authState.accessToken) {
        requestHeaders.Authorization = `Bearer ${authState.accessToken}`;
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), APP_CONFIG.requestTimeoutMs || 20000);
    try {
        const response = await fetch(`${APP_CONFIG.backendBaseUrl.replace(/\/$/, '')}${path}`, {
            method, headers: requestHeaders,
            body: body === undefined ? undefined : JSON.stringify(body),
            signal: controller.signal
        });
        const raw = await response.text();
        let data = {};
        try { data = raw ? JSON.parse(raw) : {}; } catch (_) { data = { message: raw }; }
        if (response.status === 401 && auth) {
            if (typeof clearAuthSession === 'function') clearAuthSession();
            throw new ApiError(data.message || 'Session expirée. Reconnecte-toi.', 401, data);
        }
        if (!response.ok) throw new ApiError(data.message || `Erreur serveur (${response.status}).`, response.status, data);
        return data;
    } catch (error) {
        if (error.name === 'AbortError') throw new ApiError('Le serveur met trop de temps à répondre. Réessaie.');
        if (error instanceof ApiError) throw error;
        throw new ApiError('Impossible de joindre le backend. Vérifie son démarrage et son URL.');
    } finally {
        clearTimeout(timeout);
    }
}

const learningApi = {
    getPlacementQuestions: () => apiRequest(APP_CONFIG.endpoints.placementQuestions),
    evaluatePlacement: answers => apiRequest(APP_CONFIG.endpoints.placementEvaluate, { method: 'POST', body: { answers } }),
    getPlacementResult: () => apiRequest(APP_CONFIG.endpoints.placementResult),
    async getWorlds() {
        try { return await apiRequest(APP_CONFIG.endpoints.worlds); }
        catch (error) {
            if (error.status !== 404 && error.status !== 501) throw error;
            const catalog = await apiRequest(APP_CONFIG.endpoints.learningCatalog);
            const progress = await apiRequest(APP_CONFIG.endpoints.learningProgress);
            return { worlds: catalog.worlds || [], currentWorldId: null, progress, contractFallback: true };
        }
    },
    getWorldProgress: id => apiRequest(APP_CONFIG.endpoints.worldProgress(id)),
    getLesson: worldId => apiRequest(APP_CONFIG.endpoints.lesson, { method: 'POST', body: { worldId } }),
    getExercises: (worldId, lessonId) => apiRequest(APP_CONFIG.endpoints.exercises, { method: 'POST', body: { worldId, lessonId } }),
    submit: payload => apiRequest(APP_CONFIG.endpoints.learningSubmit, { method: 'POST', body: payload }),
    getStory: worldId => apiRequest(APP_CONFIG.endpoints.story, { method: 'POST', body: { worldId } }),
    practice: (worldId, transcript) => apiRequest(APP_CONFIG.endpoints.practice, { method: 'POST', body: { worldId, transcript } }),
    getTopics: () => apiRequest(APP_CONFIG.endpoints.lumiTopics),
    getProgress: () => apiRequest(APP_CONFIG.endpoints.learningProgress),
    markPresence: () => apiRequest(APP_CONFIG.endpoints.learningPresence, { method: 'POST', body: {} }),
    updatePreferences: preferences => apiRequest(APP_CONFIG.endpoints.learningPreferences, { method: 'PATCH', body: preferences }),
    completeWorld: worldId => apiRequest(APP_CONFIG.endpoints.worldComplete(worldId), { method: 'POST', body: {} })
};

/* Ancien point d'entrée désactivé : les prompts système et les clés IA restent côté serveur. */
async function callAIModelJSON() {
    throw new ApiError('Les contenus pédagogiques doivent être générés par les routes dédiées de Lumi.');
}
