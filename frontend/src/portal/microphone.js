const feedback = (message) => ($("feedback").textContent = message);
function switchProvider() {
  autoVoice = false;
  stop();
  render();
  feedback(
    $("provider").selectedIndex
      ? "Voice clips go to OpenAI for paid transcription. Use fictional data."
      : "Browser speech may use your browser provider.",
  );
}
function failed(reason) {
  autoVoice = false;
  stop();
  render();
  feedback(
    {
      NotAllowedError:
        "Microphone blocked. Open this page in a separate browser tab, allow microphone access in site settings and check system permissions.",
      "not-allowed":
        "Allow the microphone in your browser and system settings, then try again.",
      "service-not-allowed":
        "Speech service blocked. Try Chrome in a separate tab or use OpenAI locally.",
      network:
        "Browser speech service unavailable. Try Google Chrome or OpenAI transcription locally.",
      "no-speech":
        "No speech detected. Try Test mic and check your input device.",
      NotFoundError: "No microphone found. Connect a microphone and try again.",
      NotReadableError:
        "Microphone busy. Close other recording apps and retry.",
      "audio-capture": "Cannot capture audio. Check the selected microphone.",
    }[reason] ||
      reason ||
      "Voice stopped. Press Speak to retry.",
  );
}
async function capture(test) {
  const cycle = voiceCycle;
  if (!navigator.mediaDevices?.getUserMedia)
    return failed(
      "Microphone unavailable. Open in a separate HTTPS tab or on localhost.",
    );
  const context = new AudioContext();
  let stream,
    frame,
    recorder,
    timer,
    heard = false,
    started = 0,
    last = 0;
  const chunks = [];
  const controller = new AbortController();
  const release = () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    stream?.getTracks().forEach((t) => t.stop());
    if (context.state !== "closed") context.close().catch(() => {});
    $("level").value = 0;
    $("micTest").textContent = "Test mic";
  };
  const session = (mic = {
    test,
    abort() {
      controller.abort();
      release();
    },
    stop() {
      if (test) {
        stop();
        render();
        feedback(
          heard
            ? "Audio detected. Your microphone works."
            : "No sound detected. Check your input device and mute switch.",
        );
        return;
      }
      if (recorder?.state === "recording") recorder.stop();
      else {
        stop();
        render();
      }
    },
  });
  feedback("Allow microphone access to continue.");
  try {
    await context.resume();
    if (mic !== session) return;
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
    });
    if (mic !== session) {
      release();
      return;
    }
    const analyser = context.createAnalyser();
    context.createMediaStreamSource(stream).connect(analyser);
    const buf = new Float32Array(analyser.fftSize);
    if (test) {
      $("micTest").textContent = "Finish test";
      feedback("Speak now. This six-second test stays on your device.");
    } else {
      const mimeType = ["audio/webm", "audio/mp4", "audio/ogg"].find((t) =>
        window.MediaRecorder?.isTypeSupported(t),
      );
      if (!mimeType)
        return failed("Recording unsupported. Select Browser speech.");
      recorder = new MediaRecorder(stream, { mimeType });
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = async () => {
        release();
        if (mic !== session || cycle !== voiceCycle) return;
        if (!heard) return failed("no-speech");
        feedback("Transcribing…");
        try {
          const result = await fetch("/transcribe", {
            method: "POST",
            headers: { "X-CareFlow": "voice" },
            body: new Blob(chunks, { type: mimeType }),
            signal: controller.signal,
          });
          const data = await result.json();
          if (mic !== session) return;
          if (!result.ok) return failed(data.error);
          feedback("Voice captured.");
          voiceText21(data.text);
        } catch {
          if (mic === session) failed("Transcription failed. Try again.");
        }
      };
      recorder.start();
      feedback("Listening. Pause after speaking to send your clip to OpenAI.");
    }
    const tick = () => {
      if (mic !== session) return;
      analyser.getFloatTimeDomainData(buf);
      const rms = Math.sqrt(buf.reduce((n, v) => n + v * v, 0) / buf.length);
      $("level").value = Math.min(1, rms * 12);
      const now = performance.now();
      if (rms > 0.012) {
        if (!started) started = now;
        last = now;
        if (now - started > 100) heard = true;
      }
      if (!test && heard && now - last > 1100) {
        session.stop();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    tick();
    timer = setTimeout(
      () => {
        if (mic === session) session.stop();
      },
      test ? 6000 : 18000,
    );
    render();
  } catch (e) {
    if (mic === session) failed(e.name);
    else release();
  }
}
function testMic() {
  if (mic?.test) return mic.stop();
  autoVoice = false;
  stop();
  capture(true);
}

function voiceText21(text) {
  if (!text.trim()) return failed("no-speech");
  if (text.length > 360)
    return failed("Please split that request into two shorter sentences.");
  if ($("review21").checked) {
    autoVoice = false;
    stop();
    input.value = text;
    input.focus();
    feedback("Review your words, then press Send.");
    render();
    return;
  }
  input.value = "";
  talk(text);
}
function listen() {
  if (mic) {
    mic.stop();
    return;
  }
  stop();
  if ($("provider").selectedIndex) return capture(false);
  feedback("Starting browser speech recognition…");
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Rec) {
    failed("Browser speech unavailable. Try Chrome or OpenAI locally.");
    return;
  }
  const r = (mic = new Rec());
  r.lang = ["en-IN", "hi-IN", "kn-IN"][$("lang").selectedIndex];
  r.interimResults = true;
  let settle;
  r.continuous = true;
  const submit = () => {
    if (mic === r) voiceText21(finalText);
  };
  let finalText = "";
  r.onresult = (e) => {
    if (mic !== r) return;
    clearTimeout(settle);
    const parts = Array.from(e.results);
    input.value = parts.map((x) => x[0].transcript.trim()).join(" ");
    finalText = parts
      .filter((x) => x.isFinal)
      .map((x) => x[0].transcript.trim())
      .join(" ");
    if (parts.every((x) => x.isFinal)) settle = setTimeout(submit, 1100);
  };
  r.onstart = () => {
    if (mic === r) feedback("Listening. Speak now.");
  };
  r.onerror = (e) => {
    if (mic === r) failed(e.error);
  };
  r.onend = () => {
    clearTimeout(settle);
    if (mic === r) {
      if (finalText) voiceText21(finalText);
      else failed("no-speech");
    }
  };
  try {
    r.start();
  } catch (e) {
    failed(e.name);
    return;
  }
  render();
}
