# CareFlow V29 · AI hospital receptionist

[Deploy on Render and Vercel](deploy/HOSTING.md) · [Architecture](docs/ARCHITECTURE.md)

## Local setup inherited from V28

This release reorganizes the V27 application. Run every npm command from the inner careflow folder containing package.json. One installation covers both the web interface and Node server. Use Node 22.15 or Node 24.

## Upgrade from V27

1. Stop V27 with Ctrl+C. Keep that folder as a fallback. Extract V28 in a separate folder.
2. Open the new careflow folder in VS Code and run the following lines individually in PowerShell.

```powershell
npm ci --ignore-scripts
npm run upgrade
```

3. Choose the printed command ending with --apply for the working V27 folder. If you expect appointments, verify that the scan shows a matching database. For the default Windows location the command is

```powershell
npm run upgrade -- "$HOME\Downloads\CareFlow-v27\careflow" --apply
```

The tool copies .env.local and takes a SQLite snapshot in database/data. It refuses to replace existing settings or data. Keep the original external Firebase credential file in place. If a setting uses a relative credential path, update it to the private absolute path. Retain any existing backups separately.

4. Run each command individually. Use backup after importing an existing database or after the first successful launch creates one.

```powershell
npm run check-firebase
npm run rehearse
npm run share-pass
```

Open the printed laptop URL. Check an existing appointment and administrator access. The Cloudflare option shares the visit pass service only. Use fictional data. See [phone testing](docs/V27.md) for setup. Use npm run mobile for private Wi-Fi or npm start for laptop use.

## Development

- Run npm run demo for a local rehearsal without your cloud keys. Open http://127.0.0.1:3020/ and use a fictional email and displayed code.
- Run npm run build after editing JSX. The ZIP includes ready-to-run React bundles. Restart the server after editing portal scripts or backend code.
- Run npm test for regression coverage or npm run evaluate-mira for the scripted conversation scenarios.
- Run npm run backup for a local snapshot. Run npm run recover -- "database/backups/DATE/FILE.db" with the actual file path to verify and extract a separate copy under database/recovered-*. Keep its checksum alongside the backup. To use a recovered copy, stop the server and place that file in database/data in a clean installation with matching settings. Firestore and Firebase Authentication require separate protection.

Read the [architecture guide](docs/ARCHITECTURE.md) before editing. Earlier version guides in docs describe their original layouts. Use this README for current file paths.
## Project Team

- Adithya S P (@adithyasp1668-a11y)
- Ashik (@ashikgowda79-cyber)
  
Fully Deploy website:https://careflowhospitalreceptionai.vercel.app/
