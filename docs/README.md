# CareFlow 27 | Lotus Hospital simulation
**Start with [V27.md](V27.md) for mobile data and Wi-Fi visit passes.** Earlier instructions follow.
See [Version 15 email setup](EMAIL.md) for patient sign-in and notification tests.
See [Version 14 demo](V14.md) for the new conversation features.
See [Phone check-in](MOBILE.md) for the Version 14 demo.
See [the three-tab staff walkthrough](STAFF.md) for Version 10.

**Start with [START-HERE.md](START-HERE.md).** The older version notes below describe earlier releases. Version 7 requires staff sign-in.
A solo presentation for outpatient front desks. Demonstrate how one conversation creates a scheduling record, captures the next step and exposes urgent requests for staff review.

## Run
Use Node 24. From the extracted careflow folder run `npm ci --ignore-scripts` (internet required once), then `npm start` and visit http://localhost:3000. No API key required. Run `npm test` to reproduce the engine checks. The server creates hospital17-*.db locally. Use only fictional details. Browser speech recognition may transmit audio to the browser vendor. Use the typed controls if offline or if microphone permission is denied.

## Three-minute presentation
Open reception first. Duplicate that tab and choose Staff console. Keep both visible in the same browser profile. Each profile has its own simulation. Use the circular reset button before presenting.
1. Choose New patient, New patient, Riya Sen, Dermatology. Say “tomorrow morning” using Speak or pick a slot. Confirm. Point out the saved booking and simulated notification. Select Check in, then Queue status. On the staff screen select Complete next visit. Return to the patient tab for Report status, Bill status and Follow-up.
2. Choose Returning patient. Pick 4821, select a new slot and confirm. Select Preparation. Show the visitor guide entry in the activity log.
3. Start any booking and type “I have chest pain” midway, or use Urgent assistance. Show the interrupted workflow, alert and staff acknowledgement. This does not place an emergency call.
4. For voice, use a supported Chrome browser with English or Hindi speech services. Start call, then press Speak for each turn. Press Speak to interrupt playback. The speaker icon mutes responses.

## Architecture
```mermaid
flowchart LR
 A[Browser speech or text] --> B[Node HTTP API]
 B --> C[Rule based risk checks]
 C --> D[Journey rules and visitor guide]
 D --> E[Scheduling and simulated outbox]
 E --> F[(SQLite per browser session)]
 C --> G[Demo escalation queue]
 G --> F
 F --> H[Staff console polling]
 B --> I[Browser speech synthesis]
```

## Evidence and limitations
62 scripted engine cases passed in evaluation.txt. All 16 scripted urgent phrases triggered urgent alerts and blocked booking. The p95 figure is local rule execution only. Browser checks covered registration, rescheduling, staff completion and acknowledgement with guided inputs. There is no measured end-to-end voice latency, clinical accuracy, language coverage or real-world success rate. Target under 1.5 seconds to first audio on simple turns. Instrument and test before claiming it.

Free speech outside the phrase rules can fail. Hindi coverage is partial. Some ambiguous statements can be misclassified. The visitor guide contains eight fictional sections. Slots are generated for a seven-day window at initialization. Reset to refresh dates. Mock codes are public and both roles share all data in a session. Logs retain typed and recognized text. Queue, reports, billing, reminders and transfers are simulations. No real staff access, phone network, generative AI or external delivery.

Before a pilot, require hospital-approved escalation and fallback procedures, staffed transfers, validated multilingual streaming voice, controlled model tool use, reviewed knowledge sources, real identity and role enforcement, retention and privacy controls, transactional multi-user scheduling, hospital integrations and independent clinical safety review.

## Version 2
Home opens guided conversations and visitor information. Appointments lists fictional records for the current demo profile. To demonstrate a two-way handoff, open Staff console in another tab of the same browser profile. Choose Urgent assistance from Home in the first tab. Acknowledge the alert on the staff side and send a reply. The caller can type back. This is simulated text takeover for the current active call only. The two roles share one demo cookie and there is no real phone transfer.

## Version 3
Open Doctors, pick a date and time, then register a fictional patient. Before confirming, ask “Is wheelchair access available?” and show the guide section below the reply. Say “Actually, tomorrow afternoon” to replace the pending time. Choose a new option, confirm, and revisit Doctors to see the slot marked Taken. Existing demo patients with an appointment should use Appointments → Reschedule.

The directory and eight guide entries are fictional JSON fixtures. The engine retrieves the longest matching phrase and returns the stored answer. It uses no generative model. Availability is shared across tabs of the same browser session, with a final booking conflict check. Dates are fixed at session creation. Reset the simulation to regenerate the seven-day window. Tests include guide matches, safety priority, corrections and slot conflicts.

## Version 4 | Local semantic assistance
In Reception, start a call, type “Book Dr Meera kal subah”, select New patient, select a fictional name and choose the first slot. Ask “Is there a ramp for my dad?” before confirming. The transcript cites Access services. The status strip shows the current route and server processing time, excluding network, recognition and playback. The appointment is written only after confirmation.

Hands-free is opt-in. In a compatible browser, grant microphone access and wait until Mira finishes each reply. Speak interrupts playback manually. Toggle Hands-free off to stop automatic turns. Browser recognition availability and installed voices vary. Use text when unavailable.

The Node server keeps scheduling, risk rules and staff handoff deterministic. Unmatched English phrases can use local embedding similarity against guide examples or action suggestions. Scores are heuristic. The model never generates clinical advice or directly executes actions. The model is English-focused, with limited Hindi and Hinglish rules. Misclassification is possible. This is a fictional demo and cannot provide emergency assistance.

Model files bundled from https://huggingface.co/Xenova/all-MiniLM-L6-v2 (onnx/model_quantized.onnx and vocab.txt), derived from https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2 under Apache 2.0. See model/LICENSE. No model weights are sent to the browser.

## Version 6 | Solo demo
Stop the previous app with Ctrl+C. Extract into a new folder. Copy only your private .env.local into the new careflow folder. Run npm ci --ignore-scripts and npm start with Node 24. Open http://127.0.0.1:3000/#call and duplicate the tab for Staff console. See GRANTS.md for optional provider setup.

Say “I am a new patient and need Dr Meera this weekend”, give a fictional full name, and select the first time. Ask about parking. Confirm with “yes please”. Compare the proposed time with the saved booking on Staff console. Download turn metrics to show workflow transitions and server processing times without transcript text, names or verification codes. Times exclude speech capture, network to the browser and audio playback. Schedule changes count successful scheduling turns, including cancellations.

When GPT assistance is enabled, unmatched scheduling requests may send the current phrase, workflow stage, available slots and proposal to OpenAI. The model can suggest a listed time. The caller still selects and confirms it. All data is fictional. The dashboard shows this browser profile's demo only.

## Version 13 frontend
The home, doctors, appointment list and animated voice sculpture are React components in studio.jsx. The call controller, staff view and local device pass retain the existing JavaScript implementation. studio.css contains the new theme. The prebuilt studio.js is included. Run npm run build after editing JSX. No development server or CDN is required.

Use npm run mobile for phone passes. npm start keeps the demo laptop-only. Use only fictional information. Keep .env.local and hospital17-*.db out of shared files.
