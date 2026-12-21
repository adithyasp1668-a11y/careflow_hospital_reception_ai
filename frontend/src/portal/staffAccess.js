let staffToken = sessionStorage.getItem("careflowStaff") || "";
async function signIn(event) {
  event.preventDefault();
  const form = event.target;
  try {
    const response = await fetch("/api", {
      method: "POST",
      headers: { "X-CareFlow": "grant" },
      body: JSON.stringify({
        action: "login",
        account: form.account.value,
        input: form.password?.value,
      }),
    });
    if (!response.ok) throw Error();
    staffToken = (await response.json()).session;
    sessionStorage.setItem("careflowStaff", staffToken);
    document.activeElement?.blur();
    await api();
  } catch {
    $("loginError").textContent =
      "Check your role and password. After repeated attempts, wait one minute.";
  }
}
async function signOut() {
  await api("logout");
  staffToken = "";
  sessionStorage.removeItem("careflowStaff");
}
function identityPanel24() {
  const key = s.identity24;
  const label = key.startsWith("doctor-")
    ? s.directory[+key.slice(7)].name
    : key;
  $("consoleView").innerHTML =
    `<div class="panel sign"><small>VERIFIED FIREBASE ACCOUNT</small><h1>Staff access</h1>${key === "unassigned" ? "<p>No staff role has been assigned to this account. Contact your hospital administrator.</p>" : `<form id="auth" onsubmit="signIn(event)"><input type="hidden" name="account" value="${key}"><button class="primary">Continue as ${esc(label)}</button><small id="loginError"></small></form>`}</div>`;
}
async function save24(action, input) {
  try {
    const r = await fetch("/api", {
      method: "POST",
      headers: { "X-CareFlow": "grant", "X-Session": staffToken },
      body: JSON.stringify({ action, input }),
    });
    if (!r.ok)
      return notice(
        action === "clinic24"
          ? "Update rejected. Check values, waitlists and recent edits."
          : "Check the UID and your administrator access.",
        true,
      );
    document.activeElement?.blur();
    await api();
    notice("Changes saved");
  } catch {
    notice("Could not save. Check your connection.", true);
  }
}
