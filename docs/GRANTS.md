# CareFlow grant setup
Extract into a new directory. Use Node 24. Copy .env.example to .env.local and enter replacement keys there. Keep this file private. The OpenAI model name comes from your grant notice and is configurable. Use the standard provider endpoints only with credentials issued for those services.

Run npm ci --ignore-scripts, npm run check-grants, then npm start. The check sends one fictional parking question and a short synthetic greeting to configured providers. It may consume credits. PASS tests the specific operation. Skipped means a key is absent. Check credentials for 401, access for 403, model and endpoint for 404, and credit or rate limits for 429.

Visit http://127.0.0.1:3000/#call and select Browser speech. Enable GPT assistance and Smallest AI voice individually. Use fictional data only. GPT classifies unmatched requests using the current turn and stage. Ask "Where can I leave my automobile?" and check the route under the transcript. Responses are limited to approved guide text or proposed actions. Smallest receives Mira's replies, which can include fictional registration details. Emergency handoffs use local logic and browser playback. Text and speech services fall back to local matching and browser voice. The transcription option is independent and may be unavailable on your grant.

These controls apply only to the local server. No keys go into the hosted preview. Never share the .env.local file, database or screenshots of keys.
