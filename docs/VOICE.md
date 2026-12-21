# Voice setup on your own computer

Use Chrome and a microphone. Only use fictional patient details. Start with Test mic on Reception. This test measures audio on the device for six seconds. If the meter stays flat, check the default input, microphone mute switch and OS permissions. If permission is denied, open the page directly in a new tab, allow microphone access in site settings, then reload.

## Optional paid OpenAI transcription

1. Install Node 24. Extract the ZIP and open the careflow folder containing package.json.
2. Copy .env.example to .env.local in the same folder. In a local text editor, paste your API key immediately after OPENAI_API_KEY= and save. Keep the file private. Never upload, commit or share it.
3. Run npm ci --ignore-scripts, then npm start in that folder. Restart after changing the file.
4. Open http://127.0.0.1:3000/#call and select OpenAI · paid. This option detects a nonempty key, not whether it is valid. Start call, allow the microphone and speak after Mira's greeting. Pause for just over a second or press Stop to send the clip. Clips are limited to 18 seconds. Hands-free repeats until disabled or the call ends.
5. If the model is unavailable, check project access and set OPENAI_TRANSCRIBE_MODEL in .env.local to a supported transcription model. Restart. API billing is separate from ChatGPT.

The key remains on your local server. Audio goes to OpenAI only when OpenAI mode is selected. Browser speech may use a browser vendor. The demo stores transcripts in hospital17-*.db. Do not expose this server to the internet. This integration handles transcription only. The private hosted preview does not read files on your computer.
