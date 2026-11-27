// The Rotunda: ten school pillars on a rotating 3D ring, subject words rising and falling along each pillar.
// Pure canvas, no libraries. Pauses off-screen / hidden tab; static single frame under reduced-motion.
(function () {
  var WORDS = ["hardware","networks","ledgers","algebra","isiZulu","circuits","anatomy","sound design","contracts","leadership","Excel","bookkeeping","calculus","Setswana","robotics","nutrition","photography","ethics","filing","SQL","grammar","physics","marketing","payroll","cloud","trigonometry","Afrikaans","welding drawings","statistics","first aid","interviews","Linux","budgeting","oral history","CAD","email","safety","biology","civics","Word"];
  var NAMES = ["01","02","03","04","05","06","07","08","09","10"];
  function start(canvas) {
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rot = 0, vel = 0.0035, drag = null, t0 = performance.now(), visible = true, raf = 0;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var drops = [];
    for (var i = 0; i < 10; i++) for (var k = 0; k < 4; k++) drops.push({ p: i, w: WORDS[(i * 4 + k) % WORDS.length], off: Math.random(), sp: 0.06 + Math.random() * 0.09, dir: i % 2 ? 1 : -1 });
    function size() {
      var r = canvas.getBoundingClientRect(); W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function col(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#00D4AA"; }
    function frame(now) {
      var dt = Math.min(0.05, (now - t0) / 1000); t0 = now;
      if (!drag) rot += vel * (dt * 60);
      ctx.clearRect(0, 0, W, H);
      var teal = col("--teal"), gold = col("--gold"), line = col("--line2");
      var cx = W * (W > 760 ? 0.68 : 0.5), cy = H * 0.52, R = Math.min(W, H) * (W > 760 ? 0.36 : 0.3), tilt = 0.34, ph = Math.min(H * 0.34, 230);
      // ground rings (orbits)
      for (var ring = 0; ring < 3; ring++) {
        ctx.beginPath(); ctx.setLineDash([2, 9]); ctx.strokeStyle = line; ctx.globalAlpha = 0.55 - ring * 0.14;
        ctx.ellipse(cx, cy + ph * 0.9, R * (1 + ring * 0.22), R * (1 + ring * 0.22) * tilt, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.setLineDash([]); ctx.globalAlpha = 1;
      // pillars
      var P = [];
      for (var i = 0; i < 10; i++) {
        var a = rot + (i / 10) * Math.PI * 2;
        var x = cx + Math.cos(a) * R, z = Math.sin(a);
        var gy = cy + ph * 0.9 + z * R * tilt;
        var sc = 0.62 + (z + 1) * 0.28;
        P.push({ i: i, x: x, y: gy, z: z, sc: sc, h: ph * 1.9 * (0.78 + 0.22 * Math.sin(i * 1.7 + now / 2400)) });
      }
      P.sort(function (a, b) { return a.z - b.z; });
      for (var n = 0; n < P.length; n++) {
        var p = P[n], alpha = 0.28 + (p.z + 1) * 0.36, wd = 15 * p.sc;
        var g = ctx.createLinearGradient(0, p.y - p.h, 0, p.y);
        g.addColorStop(0, "transparent"); g.addColorStop(0.35, p.i === 0 ? teal : line); g.addColorStop(1, p.i === 0 ? gold : teal);
        ctx.globalAlpha = alpha; ctx.fillStyle = g; ctx.fillRect(p.x - wd / 2, p.y - p.h, wd, p.h);
        ctx.strokeStyle = p.i === 0 ? teal : line; ctx.strokeRect(p.x - wd / 2, p.y - p.h, wd, p.h);
        // capital
        ctx.fillStyle = p.i === 0 ? gold : teal; ctx.fillRect(p.x - wd * 0.8, p.y - p.h - 4, wd * 1.6, 4);
        ctx.globalAlpha = Math.min(1, alpha + 0.25); ctx.fillStyle = p.i === 0 ? gold : col("--mute");
        ctx.font = (11 * p.sc + 3) + "px ui-monospace,Menlo,Consolas,monospace"; ctx.textAlign = "center";
        ctx.fillText(NAMES[p.i], p.x, p.y + 20 * p.sc);
      }
      // drifting words, up on odd pillars, down on even
      ctx.textAlign = "left";
      for (var d = 0; d < drops.length; d++) {
        var dr = drops[d], pp = null;
        for (var q = 0; q < P.length; q++) if (P[q].i === dr.p) pp = P[q];
        dr.off = (dr.off + dr.sp * dt * dr.dir + 1) % 1;
        var yy = pp.y - dr.off * pp.h;
        ctx.save(); ctx.translate(pp.x + 11 * pp.sc, yy); ctx.rotate(-Math.PI / 2 * 0);
        ctx.globalAlpha = (0.2 + (pp.z + 1) * 0.3) * Math.sin(dr.off * Math.PI);
        ctx.fillStyle = d % 5 === 0 ? gold : d % 3 === 0 ? teal : col("--ink");
        ctx.font = (12 * pp.sc + 2) + "px Georgia,serif"; ctx.fillText(dr.w, 0, 0); ctx.restore();
      }
      ctx.globalAlpha = 1;
    }
    function loop(now) { if (visible && !document.hidden) frame(now); raf = requestAnimationFrame(loop); }
    size(); addEventListener("resize", size);
    if (reduce) { frame(performance.now()); return; }
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
    canvas.parentNode.addEventListener("pointerdown", function (e) { drag = { x: e.clientX }; });
    addEventListener("pointermove", function (e) { if (drag) { rot += (e.clientX - drag.x) * 0.006; vel = Math.max(-0.02, Math.min(0.02, (e.clientX - drag.x) * 0.0006)) || vel; drag.x = e.clientX; } });
    addEventListener("pointerup", function () { if (drag) { drag = null; if (Math.abs(vel) < 0.0015) vel = 0.0035; } });
    raf = requestAnimationFrame(loop);
    var calm = setInterval(function () { if (!drag) vel += (0.0035 - vel) * 0.08; }, 100);
    window.__rotundaStop = function () { cancelAnimationFrame(raf); clearInterval(calm); removeEventListener("resize", size); };
  }
  window.PPT_ROTUNDA = start;
})();
