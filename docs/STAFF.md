# CareFlow 10 | Solo demonstration
Start the server with npm start. Use three fresh tabs in the same browser profile, all on 127.0.0.1. Open the patient tab first and wait for Asha Rao to appear. The demo cookie shares one dataset across tabs. Each tab stores its own staff session, which expires after an hour. Other devices and private windows have separate datasets.

1. Patient — http://127.0.0.1:3000/#visits shows the sample booking. To add another, use Book a visit or talk to Mira and confirm a time.
2. Reception — http://127.0.0.1:3000/#staff. Select Reception and enter the temporary Reception password printed in your terminal. If you configured RECEPTION_PASSWORD in .env.local, use that instead. Under Patient arrivals match the name, doctor and time. Click Check in. Early check-in is allowed for demonstration.
3. Doctor — open http://127.0.0.1:3000/#staff in another new tab. Select Doctor and enter the Doctor password from the terminal or DOCTOR_PASSWORD. Under Consultation queue choose Call patient. This displays the room on the patient tab. It does not make a phone call.
4. Patient — show the queue number and room. Q numbers count arrivals across the demo. Waiting position counts only people still waiting for that doctor. Each doctor can have one active visit at a time.
5. Doctor — click Complete visit. Expand Completed visits to see elapsed times rounded to minutes. Average wait measures check-in to call for completed visits. The patient sees Visited. The follow-up is recorded locally.
6. Optional — show the daily schedule. A Doctor can block and reopen free times. To demonstrate a handoff, ask Mira for human help. Staff can acknowledge a request, reply in the active handoff and close it. Urgent flags appear above the queue. This is a simulation with no emergency dispatch.

Use fictional data only. Demo passwords may change when you restart the server. Keep the terminal private during presentations. A fresh extraction starts with a new database. WhatsApp is disabled.
