/* CurioFun — client HTTP partagé avec le back-end */
async function apiRequest(path, options = {}) {
    const {
        method = 'GET',
        body,
        auth = true,
        headers = {},
        timeoutMs = APP_CONFIG.requestTimeoutMs
    } = options;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const requestHeaders = { Accept: 'application/json', ...headers };

    if (body !== undefined) requestHeaders['Content-Type'] = 'application/json';
    if (auth && authState.accessToken) {
        requestHeaders.Authorization = 'Bearer ' + authState.accessToken;
    }

    try {
        const response = await fetch(APP_CONFIG.backendBaseUrl + path, {
            method,
            headers: requestHeaders,
            body: body === undefined ? undefined : JSON.stringify(body),
            signal: controller.signal
        });

        const raw = await response.text();
        let data = {};
        if (raw) {
            try { data = JSON.parse(raw); }
            catch (_) { throw new Error('Le serveur a renvoyé une réponse illisible.'); }
        }

        if (!response.ok) {
            throw new Error(data.message || data.error || ('Erreur serveur (' + response.status + ').'));
        }
        return data;
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('Le serveur met trop de temps à répondre. Réessaie.');
        }
        if (error instanceof TypeError) {
            throw new Error('Impossible de joindre le back-end. Vérifie que le serveur Node.js fonctionne et que son adresse est correcte.');
        }
        throw error;
    } finally {
        clearTimeout(timeoutId);
    }
}
