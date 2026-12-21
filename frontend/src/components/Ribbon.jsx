import React, { useEffect, useState, useRef } from "react";
import { Pause, Play } from "lucide-react";

// Project a moving stack of circular sections perpendicular to a closed spatial curve.
export default function Ribbon({ voice = false, activity }) {
  const ref = useRef();
  const [paused, pause] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const time = useRef(0);
  useEffect(() => {
    const el = ref.current,
      ctx = el.getContext("2d");
    let task,
      last = 0,
      level = 0,
      hover = 0,
      aim = 0;
    const { cos, sin, PI, hypot } = Math;
    const move = (e) => {
      const box = el.getBoundingClientRect();
      aim = (e.clientX - box.left) / box.width - 0.5;
    };
    const leave = () => (aim = 0);
    el.onpointermove = move;
    el.onpointerleave = leave;
    function draw(now) {
      if (!paused) task = requestAnimationFrame(draw);
      if (last && now - last < 42) return;
      time.current += Math.min(70, now - last) * 0.001;
      last = now;
      level += ((voice && activity() ? 1 : 0) - level) * 0.15;
      hover += (aim - hover) * 0.07;
      const t = time.current,
        tilt = 0.68 + 0.17 * sin(0.6 * t) + hover * 0.5,
        rot = -0.44 + 0.27 * sin(t * 0.34) + hover * 0.45;
      function point(a) {
        const r = 216 + 29 * cos(3 * a + 0.65 * t);
        const x = r * cos(a),
          y = r * sin(a),
          z = 109 * sin(a * 2 + 0.62 * t + 0.8);
        const v = y * cos(tilt) - z * sin(tilt);
        return [
          x * cos(rot) - v * sin(rot),
          v * cos(rot) + x * sin(rot),
          y * sin(tilt) + z * cos(tilt),
        ];
      }
      const discs = [];
      for (let i = 0; i < 156; i++) {
        const a = (i * 2 * PI) / 156,
          [x, y, z] = point(a),
          [u, v, w] = point(a + 0.001);
        const scale = 1200 / (1200 - z),
          radius =
            (90 +
              12 * cos(a * 3 + t * 0.56) +
              level * 13 * sin(6 * a + 6 * t)) *
            scale;
        discs.push({
          x: x * scale,
          y: y * scale,
          z,
          radius,
          angle: Math.atan2(v - y, u - x),
          ratio: Math.max(0.075, Math.abs(w - z) / hypot(u - x, v - y, w - z)),
        });
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, 900, 850);
      ctx.translate(450, 425);
      discs.sort((a, b) => a.z - b.z);
      for (const { x, y, z, radius: r, angle, ratio } of discs) {
        ctx.save();
        ctx.translate(x, y);
        const light = ctx.createLinearGradient(-r * 0.7, -r, r * 0.5, r);
        light.addColorStop(0, "#eaffd6");
        light.addColorStop(0.16, "#81f4c4");
        light.addColorStop(0.38, "#14c4ac");
        light.addColorStop(0.66, "#007d84");
        light.addColorStop(0.87, "#00495e");
        light.addColorStop(1, "#0b827e");
        ctx.rotate(angle);
        ctx.scale(ratio, 1);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, PI * 2);
        ctx.fillStyle = light;
        ctx.globalAlpha = 0.84;
        ctx.fill();
        ctx.fillStyle = "#002a45";
        ctx.globalAlpha = Math.max(0, (130 - z) / 680);
        ctx.fill();
        ctx.strokeStyle = "#defff3";
        ctx.globalAlpha = 0.68;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      }
    }
    draw(0);
    return () => cancelAnimationFrame(task);
  }, [paused]);
  return (
    <div className={"ribbon " + (voice ? "mini" : "")}>
      <canvas ref={ref} width="900" height="850" aria-hidden="true" />
      <button
        aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => pause(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
