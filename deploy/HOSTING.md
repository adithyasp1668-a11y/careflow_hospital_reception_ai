# CareFlow V29 · GitHub, Render and Vercel

Use fictional patients only. The free Render service can sleep and its local SQLite files disappear on restart or redeploy. Firestore restores synced visits, but local staff assignments, audit records, queues and settings can disappear. Sessions and QR passes reset on restart. Keep one server instance. For durable operation use a persistent disk mounted at /opt/render/project/src/database/data and an independent backup plan. A persistent disk may cost money. This guide uses the free demo option only.

## 1. Publish the prepared Git commit

Extract CareFlow-Publish.zip. In the extracted folder containing careflow.bundle open PowerShell with Git for Windows installed. Leave the working V28 folder untouched. No API keys are needed for the Git commands.

```powershell
git clone .\careflow.bundle CareFlow-v29
cd CareFlow-v29
git remote set-url origin https://github.com/adithyasp1668-a11y/careflow_hospital_reception_ai.git
git push -u origin main
```

If prompted, sign into GitHub in the browser. If Git rejects the push because the remote already contains commits, stop and review the remote history. Do not force push. Verify package.json, frontend, backend and render.yaml are at the repository root. The bundle contains the prepared source and Git history only. Keep your V28 .env.local and service account outside this upload.

## 2. Create the backend on Render

Open https://dashboard.render.com/ and choose New → Web Service. Connect the GitHub repository and choose main. Use the repository root and Node runtime. Choose Free. Set the following fields.

| Field | Value |
|---|---|
| Build command | npm ci --ignore-scripts |
| Start command | npm start |
| Health check path | /health |
| NODE_VERSION | 22.22.0 |
| AUTH_MODE | firebase |
| CAREFLOW_ORIGIN | https://your-planned-project.vercel.app |
| GOOGLE_APPLICATION_CREDENTIALS | /etc/secrets/firebase-admin.json |

In Render's Environment settings add FIREBASE_PROJECT_ID, FIREBASE_APP_ID, FIREBASE_API_KEY and ADMIN_FIREBASE_UID using the matching V28 settings. In Secret Files create firebase-admin.json with the contents of the original Firebase service-account file. Keep the private key out of GitHub, Vercel and chat. The Render runtime provides PORT, RENDER and RENDER_EXTERNAL_HOSTNAME automatically. Leave these untouched.

For the first smoke test leave external AI and mail keys unset. If you later enable grants, put OPENAI_API_KEY, OPENAI_CHAT_MODEL, SMALLEST_API_KEY and SMALLEST_VOICE_ID in Render only. Public usage can consume credits. Restrict access and set usage limits before enabling billable services. Do not copy Windows paths or local PORT settings to Render.

Deploy and copy the assigned https://...onrender.com origin. Open /health on that host and check for ready. The included render.yaml is an alternative Blueprint configuration. Use one deployment method only.

## 3. Deploy the frontend on Vercel

Open https://vercel.com/new and import the same repository. Choose Other for framework and leave Root Directory at the repository root. Use Node 22.x. Keep the build settings from vercel.json and leave the output directory override disabled. Set one production environment variable named RENDER_ORIGIN to the exact Render URL from step 2 with https and no trailing slash. Deploy.

The Vercel build publishes the React bundles, styles, portal code and font. It forwards the session-dependent HTML entry, API, live events, voice uploads, visit passes and ticket downloads to Render. Always use the production Vercel URL when signing in. Preview domains are intentionally excluded.

## 4. Match the domains and verify

Copy the actual production Vercel URL, such as https://your-project.vercel.app, into CAREFLOW_ORIGIN on Render. Use no trailing slash. Save and let Render restart. In Firebase Console → Authentication → Settings → Authorized domains add only the hostname, such as your-project.vercel.app. Keep email/password and Google providers enabled. No Cloudflare process is required for hosted QR passes.

Open the Vercel /health URL, then the homepage. Sign in, refresh and check that you remain signed in. Create a fictional booking and open the visit pass on a phone. Confirm the administrator account can reach staff tools while a normal patient cannot. If the free server is sleeping, wait for /health to respond and reload the page. A 403 at sign-in usually means the production Vercel origin differs from the configured one. After changing RENDER_ORIGIN redeploy the Vercel project.

## Local development

Use the separate V28 setup steps in README.md. The Render branch activates only on Render. Local npm run share-pass still uses cloudflared. The packaged V29 source is based on the shared V28 release. It excludes local edits on your Windows machine, private settings, node_modules, database files and backups.
