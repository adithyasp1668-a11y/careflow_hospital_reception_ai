# CareFlow 27 | Windows quick start
**Start with [V27.md](V27.md) for mobile data and Wi-Fi visit passes.** Earlier instructions follow.
See [Version 15 email setup](EMAIL.md) for patient sign-in and notification tests.
See [Phone check-in](MOBILE.md) for the Version 14 demo.
See [the three-tab staff walkthrough](STAFF.md) for Version 10.

1. Stop the previous app with Ctrl+C. Extract the new zip to a different folder. Copy your existing private .env.local beside package.json. No key edits are required for your two working grants.
2. Install Node 24. In the new careflow folder run the following in PowerShell.

```powershell
npm ci --ignore-scripts
npm start
```

3. Keep that terminal open. It prints one temporary password per role on each start. To set your own, put different RECEPTION_PASSWORD and DOCTOR_PASSWORD values in .env.local. Restart after edits. Never share this file.
4. Open http://127.0.0.1:3000/#call in Chrome. Keep Browser speech selected. Enable GPT assistance and Smallest AI voice for optional paid services. Open http://127.0.0.1:3000/#staff in another tab of the same browser profile and sign in. Use the same hostname across both tabs.
5. Optional checks include npm test (local and mock), npm audit and npm run check-grants (real provider calls may cost credits). If the PDF dependencies print deprecation notices, check npm audit separately. The SQLite experimental warning is expected on some Node versions.

## Solo demo

- Ask “I am a new patient and need Dr Meera this weekend”. Give a fictional name and select the first option. End the call before confirming.
- Start a new call. Choose Resume visit, then the patient's code from Appointments. Mira rechecks the requested time. Ask about parking, then confirm. Open the PDF.
- In Appointments choose Show reminder now. Wait up to five seconds. Reschedule before a scheduled reminder and check that the old reminder is cancelled.
- Check in. Switch to Reception and inspect the timeline. On the patient side say “I have severe chest pain”. Watch the urgent alert and acknowledgement timer. Acknowledge in the staff tab, type a reply, then close the request. The overdue indicator at 30 seconds is a demonstration threshold only. No real clinical escalation occurs.
- Sign out and sign in as Doctor. Call patient and then Complete visit. Show follow-up in the notification history.

## What gets sent

Use only fictional details. GPT generates short, constrained questions from workflow stages. It may also receive unmatched text, a proposed time and available times. Local code controls confirmations, safety rules, records and schedule updates. Browser speech may use your browser vendor. Smallest receives replies that can include names and times. OpenAI audio transcription is separate and may be outside your grant. Test your grant only on your own machine.

## Scope

This is a single-browser simulation, not a hospital deployment. The demo cookie lasts 30 days and storage is local SQLite. A fresh folder starts with new records. The schedule is a fixed seven-day demo window. Reset replaces the current demo. Staff login protects staff actions and history. Demo patient codes and records remain visible to the browser owner. Doctor and Reception share an inbox. Only Doctor calls and completes visits. Use Latin-script fictional names for the PDF font. Urgent flags rely on rules and cannot replace a clinician. Test on your own device before judging.

## Restore grants from an earlier version
If .env.local is missing, run npm run restore-grants in the new careflow folder. Choose the file from the working installation. The importer copies grant settings only, prints no keys, makes no network request and refuses to overwrite existing settings. Run npm run check-grants to test the providers (can use credits), then npm start. Reload http://127.0.0.1:3000/#call.

## Version 8 demo
Use two tabs in the same browser. Sign in as Doctor in #staff and block a free time. In #call request that doctor and check the available times. Reopen the time, book and download the appointment PDF. Publish sample-faq.txt through staff tools and ask about lost property. Only upload reviewed fictional administrative information, one question | answer per line. Hindi support covers selected phrases.



## Version 9 walkthrough
Use the same browser and host for both tabs. Open http://127.0.0.1:3000/#visits and http://127.0.0.1:3000/#staff. Sign in as Doctor using the password printed in the terminal. Choose the second day in Daily schedule to find the sample booking. Choose other dates to compare open and blocked times. Book a new visit with Mira and watch the assigned slot update in the staff tab.

Download Add to calendar on a booked visit. Import the .ics into a calendar to reserve 30 minutes and request a one-hour reminder. Calendar apps control alarms. Remove outdated entries manually after cancellations or changes. Email draft saves an unsent .eml with the PDF and calendar attached. Open with a compatible desktop mail app. Some clients only preview the file. No email provider is needed. WhatsApp is disabled in the server even when older settings exist. Use fictional names and protect downloads.
