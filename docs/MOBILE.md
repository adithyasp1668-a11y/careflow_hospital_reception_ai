# CareFlow 16 | Windows and phone setup

Use fictional data on trusted private Wi-Fi only. The local visit pass uses HTTP. Anyone with its link can check in. Never publish the QR, forward the port or disable your firewall.

## Start one copy
Stop the old server with Ctrl+C. Extract V16 to a new folder. Copy your private .env.local only, beside package.json. Keep PORT=3001, your two staff passwords and grants. From the careflow folder run npm ci --ignore-scripts then npm run mobile. Ordinary npm start gives laptop-only preview. Keep the terminal open.

## Test the connection first
1. Put both devices on the same trusted Wi-Fi. The terminal prints a Phone test URL for each private network adapter. Use ipconfig in another terminal and match the Wi-Fi adapter's IPv4 address. Type the matching http:// address ending in :3099/health on the phone. Use HTTP explicitly.
2. Expect “Phone connection OK”. If it fails on the laptop too, check the terminal for a port error. Set MOBILE_PORT=3100 in .env.local if 3099 is occupied, restart and use the new address. If only the phone fails, check Windows Security → Firewall & network protection → Allow an app through firewall. Allow Node.js only for Private networks on a trusted connection. Guest and campus networks can prevent devices from communicating. Try a personal hotspot and restart. VPN adapters may show different addresses.
3. Open http://127.0.0.1:3001/#visits on the laptop. Choose Visit pass · QR, then choose the same address that passed the test. Set MOBILE_HOST to that laptop IPv4 in .env.local if you want to prefer it after restarting. Scan the new QR. The laptop shows Connected when the link opens. Tap Check in on the phone. Scanning alone leaves the appointment booked. A new pass replaces the previous one. Passes expire after 30 minutes or a restart.
4. Open http://127.0.0.1:3001/#staff in a fresh tab in the same laptop browser profile. The V16 demo ID must match Appointments. Avoid mixing localhost and 127.0.0.1 or private windows. Use Doctor → Call patient. Watch for the room on the phone, then choose Complete visit. Reception handles Check in if the phone cannot connect. V16 starts with fresh records.
5. If Wi-Fi is blocked, use Open pass in new tab on the laptop for the same flow. After the demo press Ctrl+C.
