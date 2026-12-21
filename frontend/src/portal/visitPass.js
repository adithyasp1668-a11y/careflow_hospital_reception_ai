async function openPass(code) {
  const request = async (action) => {
    const response = await fetch("/api", {
      method: "POST",
      headers: { "X-CareFlow": "grant" },
      body: JSON.stringify({ action, input: code }),
    });
    if (!response.ok) throw Error();
    return response.json();
  };
  try {
    const { links, lan, enabled, unavailable, share, hosted, state } =
      await request("mobile");
    if (unavailable)
      return alert(
        share
          ? state === "Connecting"
            ? "Connecting to Cloudflare. Wait for the terminal test address and try again."
            : "Tunnel offline. Check cloudflared and restart npm run share-pass."
          : "Visit pass server unavailable. Check the terminal. Set MOBILE_PORT=3100 in .env.local and restart with npm run mobile.",
      );
    const modal = document.createElement("dialog");
    modal.className = "passBox";
    modal.innerHTML = `<h2>${share ? "Scan from any network" : lan ? "Scan to check in" : "Laptop preview"}</h2>
<p>${hosted ? "Hosted HTTPS pass · Use fictional details only." : share ? "Wi-Fi or mobile data · Temporary Cloudflare link. Use fictional details only. Keep the laptop running." : lan ? "Use the same private Wi-Fi on both devices. Select your laptop’s Wi-Fi address." : enabled ? "No private IPv4 address detected. Connect to Wi-Fi and reopen this pass." : "Phone access is off. Stop the server with Ctrl+C and run npm run mobile."}</p>
<select aria-label="Laptop address" ${lan && !share ? "" : "hidden"}>${links.map((x) => "<option>" + esc(x.label) + " · " + x.host + "</option>").join("")}</select>
<img alt="Visit pass QR" ${lan ? "" : "hidden"}><strong role="status"></strong><div class="diagnose" ${lan ? "" : "hidden"}>If scanning fails, open this test address on your phone<br><b></b><br>${hosted ? "Try a fresh pass if the server has restarted." : share ? "If unavailable, check the laptop terminal and generate a fresh pass." : "Check private network firewall permissions or try a personal hotspot."}</div>
<a target="_blank" rel="noreferrer">Open pass in new tab ↗</a><p>Private link · 30 minutes · Anyone with the link can check in. A new pass replaces this one.</p><button>Revoke pass</button> <button class="primary">Close</button>`;
    const select = modal.querySelector("select");
    select.onchange = () => {
      const item = links[select.selectedIndex];
      if (lan) modal.querySelector("img").src = item.image;
      modal.querySelector(".diagnose b").textContent =
        new URL(item.url).origin + "/health";
      modal.querySelector("a").href = item.url;
    };
    select.onchange();
    modal.querySelector("button").onclick = async () => {
      try {
        await request("revoke");
        modal.close();
      } catch {
        alert("Unable to revoke. Restart the server to invalidate all passes.");
      }
    };
    modal.lastElementChild.onclick = () => modal.close();
    const status = modal.querySelector("strong");
    status.textContent = "Waiting for a device…";
    const timer = setInterval(async () => {
      try {
        const result = await request("passStatus");
        status.textContent = !result.valid
          ? "Pass expired or revoked"
          : result.connected
            ? "Connected · Pass opened"
            : "Waiting for a device…";
      } catch {
        status.textContent = "Laptop server unreachable";
      }
    }, 1800);
    modal.onclose = () => {
      clearInterval(timer);
      modal.remove();
    };
    document.body.append(modal);
    modal.showModal();
  } catch {
    alert("Refresh Appointments and try again.");
  }
}

