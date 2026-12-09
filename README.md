# CurioFun

Interactive English-learning adventure for children.

## Run the local classroom demo

1. Open the repository folder in VS Code.
2. Open a terminal and start the backend:

   ```cmd
   cd BACKEND
   npm start
   ```

3. Keep that terminal open. The backend should display:

   `Serveur CurioFun demarre sur http://localhost:3000`

4. Open the repository-root `index.html` with VS Code Live Server (not `front-end.html`).
5. The first screen offers Parent access, Child access, and a clearly labelled demo mode.

## Authentication

The parent flow uses `POST /auth/login` and `POST /auth/register`. A signed-in parent can select a child profile or create one. The child flow uses `POST /children/login`.

Real sign-in requires the local MySQL database to be running and initialized with the SQL files in `BACKEND/database`. Demo mode bypasses account authentication so the learning experience can still be presented when demo accounts or MySQL are not prepared.

## Lumi voice assistant

The browser recognizes speech using the Web Speech API, sends the transcript to `POST /api/chat`, and speaks the returned answer with browser text-to-speech. The Groq API key stays in `BACKEND/.env`; never put it in frontend code or commit `.env`.

For this local demo, the frontend calls `http://localhost:3000`. The backend must remain running on the same computer during the presentation.

## Important local configuration

In `BACKEND/.env`, set the Groq `API_KEY`, `AI_MODEL`, and a strong `JWT_SECRET`. Keep `LUMI_CHAT_REQUIRE_AUTH=false` only for a local prototype/demo. Before exposing the backend publicly, require child authentication, configure HTTPS and restrict CORS to the trusted frontend origin.
