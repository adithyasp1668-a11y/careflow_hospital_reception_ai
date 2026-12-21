function toggleSound() {
  autoVoice = false;
  haltVoice();
  voiceCycle++;
  muted = !muted;
  speech?.cancel();
  render();
}
function view(v) {
  window.scrollTo(0, 0);
  admin = v;
  location.hash = v ? "staff" : "call";
  stop();
  render();
}
onhashchange = () => {
  admin = location.hash === "#staff";
  render();
};
let player;
function haltVoice() {
  if (player) {
    player.pause();
    URL.revokeObjectURL(player.src);
    player = null;
  }
}
let autoVoice = false,
  voiceCycle = 0;
function toggleAuto() {
  autoVoice = !autoVoice;
  stop();
  if (autoVoice) {
    muted = false;
    if (!c?.active) {
      api("start");
      return;
    } else listen();
  }
  render();
}
function stop() {
  haltVoice();
  voiceCycle++;
  const previous = mic;
  mic = null;
  previous?.abort();
  if (previous) feedback("Microphone off.");
  speech?.cancel();
}
function spoken20(text) {
  if ($("lang").selectedIndex !== 2) return text;
  return text
    .replace(
      "Hello! I’m Mira, the AI receptionist at Lotus Hospital. How can I help you today?",
      "ನಮಸ್ಕಾರ! ನಾನು ಲೋಟಸ್ ಆಸ್ಪತ್ರೆಯ ಮೀರಾ. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    )
    .replace(
      "Are you a new or returning patient?",
      "ನೀವು ಹೊಸ ರೋಗಿಯೇ ಅಥವಾ ಹಿಂದೆ ಬಂದಿದ್ದೀರಾ?",
    )
    .replace(
      "Please give a fictional full name for registration.",
      "ನೋಂದಣಿಗಾಗಿ ಕಾಲ್ಪನಿಕ ಪೂರ್ಣ ಹೆಸರನ್ನು ಹೇಳಿ.",
    )
    .replace("Choose a time. First available:", "ಸಮಯ ಆಯ್ಕೆ ಮಾಡಿ. ಮೊದಲ ಲಭ್ಯ ಸಮಯ")
    .replace("Confirm?", "ಖಚಿತಪಡಿಸುವಿರಾ?")
    .replace("Booked", "ಸಮಯ ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ")
    .replace("Demo code", "ಮಾದರಿ ಕೋಡ್");
}
