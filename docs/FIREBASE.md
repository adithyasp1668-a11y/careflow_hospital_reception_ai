# CareFlow 16 | Authentication and visit storage

## Start with your working Gmail configuration
Stop V15 with Ctrl+C. Extract into a new folder. Copy your private .env.local beside package.json. Keep your existing API keys, passwords, PORT=3001, MAIL_MODE=smtp and Gmail settings. Add AUTH_MODE=email. Run these in the new careflow terminal.

```powershell
npm ci --ignore-scripts
npm run mobile
```

Open http://127.0.0.1:3001/. Every visitor must sign in. Email mode is limited to your configured test inbox. For an offline training session only, use AUTH_MODE=demo with MAIL_MODE=preview. Demo codes appear on screen and provide no identity assurance. Firebase mode never falls back to demo codes.

## Enable Firebase
Use a new, dedicated demo project. Only use synthetic visit details. Real email addresses and display names are personal data. Get permission before inviting testers.

1. Go to https://console.firebase.google.com/ and create a project. In Project overview select Add app → Web (</>). Register CareFlow. Hosting is optional. From the SDK configuration note projectId, apiKey and appId.
2. Under Build → Authentication → Get started → Sign-in method enable Email/Password. Also enable Google and choose the project support email. Under Authentication → Settings → Authorized domains add localhost and 127.0.0.1 if missing. Use one hostname consistently in all laptop tabs.
3. Under Build → Firestore Database create the (default) database in Native mode. Choose its location carefully. Start in production mode. Under Rules paste the contents of firestore.rules and Publish. That file denies direct browser reads and writes across the dedicated database. Never replace rules for another application. The server uses Admin SDK credentials and bypasses client rules.
4. In Project settings → Service accounts → Firebase Admin SDK, generate a new private key if permitted. Move the downloaded JSON to a private folder outside the project such as C:/Users/ashik/.careflow/firebase-admin.json. Keep this file and .env.local out of Git, ZIPs, screenshots and chat. Never put the private key in browser code. If key creation is disabled by policy, use authorized Application Default Credentials instead. Do not disable organization policies.
5. In .env.local update each variable once, replacing the placeholders. Keep the SMTP settings unchanged. The Web app ID includes colons and the word web. The project ID is the string identifier, not the project number.

```dotenv
AUTH_MODE=firebase
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_API_KEY=your-web-apiKey
FIREBASE_APP_ID=your-web-appId
GOOGLE_APPLICATION_CREDENTIALS="C:/Users/ashik/.careflow/firebase-admin.json"
```

6. Stop the running server, then run the commands below. The React bundle is included. Run npm run build only if editing React source.

```powershell
npm run check-firebase
npm run mobile
```

The first command tests a server-side database read. It does not verify browser sign-in or writes.

## Verify the complete flow
Open http://127.0.0.1:3001/. Sign in with Google or choose Create account. For email/password use at least eight characters, verify the inbox link and return to sign in. Password resets use Firebase emails. Sign-in opens a one-hour server session. The top-right exit button signs out. Staff open #staff in the same browser after patient login and still enter the separate Doctor or Reception password.

Book a fictional visit. Open Appointments and check for Firestore Synced. Inspect Authentication → Users and Firestore Database → Data → careflowPatients → your Firebase UID. Confirm the visits.records field contains the correct doctor index, date, slot and status. Change the appointment and check again. Sign out and sign back in with the same account. A different account gets a separate workspace. Google and email/password users with different UIDs have different data.

## Troubleshooting
- unauthorized-domain means the current hostname needs to be added under Authorized domains. operation-not-allowed means the sign-in provider is disabled.
- For a blocked Google popup allow popups for the laptop site. Email verification may go to spam. Try signing in again to resend a verification link.
- If the connection check fails, verify the JSON path, its project, the default database and service account permissions. Admin token checks require Firebase Authentication access. Database sync needs Firestore read and write access.
- Pending retry means the local record exists and Firestore has not acknowledged the update. Keep the server running. Check network connectivity and permissions. The server retries approximately every five seconds.
- MAIL_TEST_TO restricts SMTP appointment messages to your consenting test inbox. Other verified accounts can still use Firebase and download their confirmations. Firebase account emails are separate from Gmail.

## Storage and limits
Firebase Authentication handles passwords. Firestore stores profile email, display name, last login and a per-user snapshot of visits, queue and reminder state. SQLite hospital17-*.db is the working database on one laptop, including call history and mail logs. Transcripts and SMTP passwords are excluded from the snapshot. Firestore restores saved visit state when a Firebase workspace is missing locally. No automatic migration of V15 records. Use a fresh directory and keep previous data private.

One Node server only. Accounts share availability on one server. See V17.md for restore and conflict handling. The mobile QR pass is a separate temporary bearer link for one visit on trusted Wi-Fi. This build is for local demonstrations, not clinical use. Do not deploy it publicly or enter medical records.
