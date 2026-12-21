# CareFlow 15 | Patient sign-in and email

## First run
Extract to a fresh folder. Copy your V14 .env.local next to package.json. Keep PORT=3001, the grants and your staff passwords. Stop the old server with Ctrl+C. Run npm ci --ignore-scripts and npm run mobile. The built React bundle is included. Open http://127.0.0.1:3001/#visits.

## Preview without credentials
1. Leave MAIL_MODE unset or use MAIL_MODE=preview. Enter student@example.test under Patient sign-in. Click Get test code. Enter the displayed code and click Verify code. This simulates a mailbox and provides no identity assurance.
2. My visits starts empty for a new email. Select Book a visit. Use fictional details, select a time and confirm with Mira. Return to Appointments and check Notification history. The email draft download offers a separate way to inspect attachments.
3. Reschedule the appointment and confirm a different time. Check for the new history entry. Remove any old calendar entry before importing a replacement. Cancel to demonstrate a third notification.
4. Sign out to return to guest mode. Sign back in with the same email and mode to access saved visits. Signed-in data is separate from the guest sample and other accounts. Demo patient codes still operate inside each workspace. Sign in before opening the staff console in the same browser profile.
5. Verification codes last five minutes, permit five attempts and are single use. Wait a minute before resending. Sessions last one hour or until server restart. Reopening the same database retains visits and history.

## Optional SMTP
Use only your own consenting inbox and fictional data. Your AI grants do not cover email. For Gmail, use a dedicated account with two-step verification and an app password if available. A college administrator may disable app passwords. Do not enter your regular password. https://support.google.com/accounts/answer/185833

Edit .env.local privately. Use the same inbox for sender and recipient for the simplest test. Replace each placeholder.

```dotenv
MAIL_MODE=smtp
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-address@gmail.com
SMTP_PASS="your-app-password"
MAIL_TEST_TO=your-address@gmail.com
```

Run npm run check-mail to verify login without sending. Restart with npm run mobile. Sign in with MAIL_TEST_TO. Requesting the code sends a real message. Only this one test address is allowed. SMTP and preview accounts use separate storage. Login and verification are required before booking to receive updates.

The laptop web booking flow sends confirmation and rescheduling messages with PDF and .ics attachments, plus cancellation emails. The status shows Preview only, Preparing, Failed or Accepted by SMTP. Acceptance does not prove delivery. Check the inbox and spam. There are no automatic retries or delivery webhooks. Stopping the server during a send may leave Preparing visible. Phone calls are outside this email flow. Keep .env.local and hospital17-*.db private. This is a local prototype with a shared demo schedule.
