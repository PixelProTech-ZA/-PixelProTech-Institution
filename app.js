// PixelProTech Institution — client. Hash-routed, no libraries. All data comes from the Worker API.
(function () {
  "use strict";
  var API = (window.PPT_API || "").replace(/\/+$/, "");
  var $app = document.getElementById("app");
  var S = { token: null, user: null, catalog: null, profile: null };
  var timers = [];

  // ---------- utils ----------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function toast(m, bad) { var t = document.getElementById("toast"); t.textContent = m; t.className = bad ? "bad" : ""; t.style.display = "block"; clearTimeout(toast._t); toast._t = setTimeout(function () { t.style.display = "none"; }, 4200); }
  function date(ms) { return ms ? new Date(ms).toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" }) : ""; }
  function clearTimers() { timers.forEach(clearInterval); timers = []; if (window.__rotundaStop) { window.__rotundaStop(); window.__rotundaStop = null; } }
  function go(h) { location.hash = h; }

  function api(path, opts) {
    opts = opts || {};
    if (!API) return Promise.reject(new Error("NOAPI"));
    var h = { "Content-Type": "application/json" };
    if (S.token) h.Authorization = "Bearer " + S.token;
    return fetch(API + path, { method: opts.method || (opts.body ? "POST" : "GET"), headers: h, body: opts.body ? JSON.stringify(opts.body) : undefined }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.status === 401 && S.token) { signOut(true); }
        if (!r.ok) { var e = new Error(d.error || "Request failed"); e.status = r.status; throw e; }
        return d;
      });
    }, function () { throw new Error("Could not reach the Institution server. Check your connection and try again."); });
  }
  function signOut(expired) { S.token = null; S.user = null; S.profile = null; store("ppt_token", null); renderNav(); if (expired) { toast("Your session ended. Please sign in again.", true); go("#/login"); } }

  // lesson body markup -> HTML (escaped first)
  function prose(body) {
    var blocks = String(body).split(/\n\s*\n/), out = "";
    blocks.forEach(function (b) {
      var lines = b.split("\n"), html = "", list = [];
      function flush() { if (list.length) { html += "<ul>" + list.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; list = []; } }
      lines.forEach(function (l) {
        if (/^## /.test(l)) { flush(); html += "<h2>" + esc(l.slice(3)) + "</h2>"; }
        else if (/^- /.test(l)) list.push(esc(l.slice(2)));
        else if (/^> /.test(l)) { flush(); html += '<div class="term">' + esc(l.slice(2)) + "</div>"; }
        else if (l.trim()) { flush(); html += "<p>" + esc(l) + "</p>"; }
      });
      flush(); out += html;
    });
    return out;
  }
  function chat(text) { // tutor reply: escape, support "- " lists and line breaks
    var lines = esc(text).split("\n"), html = "", inl = false;
    lines.forEach(function (l) {
      if (/^\s*[-*] /.test(l)) { if (!inl) { html += "<ul>"; inl = true; } html += "<li>" + l.replace(/^\s*[-*] /, "") + "</li>"; }
      else { if (inl) { html += "</ul>"; inl = false; } if (l.trim()) html += "<div>" + l + "</div>"; }
    });
    return html + (inl ? "</ul>" : "");
  }

  // ---------- shell ----------
  function renderNav() {
    var u = S.user, n = '<a href="#/schools">Schools</a><a href="#/verify">Verify a certificate</a>';
    if (u) {
      n = '<a href="#/dashboard">My learning</a><a href="#/schools">Schools</a>';
      if (u.role === "educator" || u.role === "admin") n += '<a href="#/review">Marking</a>';
      if (u.role === "admin") n += '<a href="#/admin">Admin</a>';
      n += '<a href="#/verify">Verify</a><button id="out">Sign out</button>';
    } else n += '<a href="#/login">Sign in</a><a class="cta" href="#/register">Start learning</a>';
    n += '<button id="sizeUp" title="Larger text" aria-label="Larger text">A+</button><button id="sizeDn" title="Smaller text" aria-label="Smaller text">A-</button><button id="theme" title="Light or dark" aria-label="Switch light or dark">◐</button>';
    document.getElementById("nav").innerHTML = n;
    var o = document.getElementById("out"); if (o) o.onclick = function () { signOut(); go("#/"); };
    document.getElementById("sizeUp").onclick = function () { fs(1); };
    document.getElementById("sizeDn").onclick = function () { fs(-1); };
    document.getElementById("theme").onclick = function () { var l = document.documentElement.getAttribute("data-light") === "1"; document.documentElement.setAttribute("data-light", l ? "0" : "1"); store("ppt_light", l ? "0" : "1"); };
  }
  function fs(d) { var cur = parseFloat(store("ppt_fs") || "17"); cur = Math.max(14, Math.min(24, cur + d)); store("ppt_fs", String(cur)); document.documentElement.style.setProperty("--fs", cur + "px"); }

  function view(html) { $app.innerHTML = html; $app.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  function loading() { view('<div class="loading">LOADING</div>'); }
  function failure(e) {
    if (e && e.message === "NOAPI") return view(setupNeeded());
    view('<div class="wrap" style="padding:60px 0"><div class="err"><b>That did not work.</b><br>' + esc(e && e.message || e) + '</div><a class="btn ghost" href="#/">Back to start</a></div>');
  }
  function setupNeeded() {
    return '<div class="wrap" style="padding:60px 0;max-width:720px"><span class="pill gold">SETUP NEEDED</span><h2 style="margin-top:14px">This copy is not connected to a server yet</h2><p class="muted">The Institution keeps accounts, progress, marks and certificates on a real server (Cloudflare Worker with a D1 database). Nothing here is stored only in your browser. Open <b>config.js</b>, set <code>PPT_API</code> to your Worker address, and upload it again. <b>DEPLOY.md</b> has the exact steps.</p></div>';
  }
  function foot() {
    return '<footer class="foot"><div class="wrap"><b>PixelProTech Institution</b> · a PixelProTech Solutions (Pty) Ltd project, Centurion, Gauteng<br>Certificates here are internal records of completing a course and passing its assessments. They are not nationally accredited qualifications, and the Institution does not claim CAPS or QCTO approval. Lessons are original PixelProTech material.<br><span class="dim">Educational information only. Not a substitute for qualified professional training or advice.</span></div></footer>';
  }

  // ---------- views ----------
  function vHome() {
    clearTimers();
    var cats = S.catalog;
    var schools = cats ? cats.schools : [];
    var words = []; if (cats) cats.subjects.forEach(function (s) { words.push(s.name); });
    function col(i) { var w = []; for (var k = i; k < words.length; k += 6) w.push(words[k]); w = w.concat(w); return '<div class="col"><div style="--d:' + (60 + i * 9) + 's">' + w.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div></div>"; }
    var rivers = words.length ? '<div class="rivers" aria-hidden="true">' + [0, 1, 2, 3, 4, 5].map(col).join("") + "</div>" : "";
    view(
      '<section class="hero"><canvas id="rot" aria-hidden="true"></canvas><div class="veil"></div><div class="wrap"><span class="mono">PixelProTech Solutions presents</span><h1>An institution you can <em>carry</em> in your pocket.</h1><p class="lede">Ten schools. One AI educator who teaches from the lesson in front of you. Tests that are marked honestly, and a record of what you can actually prove.</p><div class="row"><a class="btn" href="#/' + (S.user ? "dashboard" : "register") + '">' + (S.user ? "Continue learning" : "Start free") + '</a><a class="btn ghost" href="#/school/S01">Enter School 01</a></div><div class="motto">Knowledge · Ability · Opportunity</div></div></section>' +
      '<section class="band"><div class="wrap"><span class="mono">What is open today</span><h2>One school is live. Nine are being built in the open.</h2><p class="muted" style="max-width:62ch">We would rather open one complete course than fill a catalogue with empty rooms. School 01 has a full computer literacy programme you can finish today. The other schools show their planned subjects and are marked as not yet taught.</p><div class="grid g3" id="plates">' +
      schools.map(function (s, i) { return '<a class="plate ' + (s.status === "live" ? "live" : "") + '" href="#/school/' + esc(s.id) + '"><div class="no">' + String(i + 1).padStart(2, "0") + "</div><h3>" + esc(s.name) + "</h3><p>" + esc(s.tagline) + '</p><span class="pill ' + (s.status === "live" ? "live" : "") + '">' + (s.status === "live" ? "Open now" : "Structured, not yet taught") + "</span></a>"; }).join("") +
      "</div></div></section>" +
      '<section class="band"><div class="wrap"><span class="mono">Everything we plan to teach</span>' + rivers + "</div></section>" +
      '<section class="band"><div class="wrap"><span class="mono">How a result becomes a record</span><h2>We keep four kinds of evidence apart.</h2><p class="muted" style="max-width:62ch">Watching something is not understanding it, and passing a test is not the same as doing the job. Your profile counts each separately and never blends them.</p><div class="levels"><div class="lv"><b>1</b><small><b style="font-size:1rem">Viewed</b><br>You opened the lesson</small></div><div class="lv"><b>2</b><small><b style="font-size:1rem">Completed</b><br>You finished the lesson and its task</small></div><div class="lv"><b>3</b><small><b style="font-size:1rem">Assessed</b><br>You passed a knowledge test</small></div><div class="lv"><b>4</b><small><b style="font-size:1rem">Demonstrated</b><br>Practical simulation. Phase 3, not open yet</small></div><div class="lv nq"><b>5</b><small><b style="font-size:1rem">Qualification</b><br>Issued only by accredited bodies. Never by us</small></div></div></div></section>' +
      '<section class="band"><div class="wrap"><span class="mono">Roadmap, stated plainly</span><h2>What works, and what comes next</h2><div class="grid g2"><div class="card"><h3>Working now</h3><p class="muted">Accounts and sign-in · School 01 computer literacy · locked module tests · timed final exam · educator marking for written answers · AI educator that teaches from the lesson · certificates with public verification · admin and usage controls.</p></div><div class="card"><h3>Not built yet</h3><p class="muted">Workplace simulations (Phase 3) · CV and interview coach (Phase 4) · payments and organisation accounts (Phase 5) · lessons for schools 02 to 10. We will not switch these on as decoration.</p></div></div></div></section>' + foot()
    );
    var c = document.getElementById("rot"); if (c && window.PPT_ROTUNDA) window.PPT_ROTUNDA(c);
  }

  function vSchools() {
    var c = S.catalog;
    view('<div class="wrap" style="padding:46px 0"><span class="mono">The Institution</span><h1 style="font-size:clamp(1.8rem,5vw,3rem)">Ten schools</h1><div class="grid g3">' + c.schools.map(function (s, i) { var n = c.subjects.filter(function (x) { return x.school_id === s.id; }).length; return '<a class="plate ' + (s.status === "live" ? "live" : "") + '" href="#/school/' + esc(s.id) + '"><div class="no">' + String(i + 1).padStart(2, "0") + "</div><h3>" + esc(s.name) + "</h3><p>" + esc(s.tagline) + '</p><span class="pill ' + (s.status === "live" ? "live" : "") + '">' + n + " subjects · " + (s.status === "live" ? "open now" : "planned") + "</span></a>"; }).join("") + "</div></div>" + foot());
  }
  function vSchool(id) {
    var c = S.catalog, s = c.schools.filter(function (x) { return x.id === id; })[0];
    if (!s) return failure(new Error("School not found."));
    var subs = c.subjects.filter(function (x) { return x.school_id === id; });
    var courses = c.courses.filter(function (x) { return x.school_id === id; });
    view('<div class="wrap" style="padding:46px 0"><a href="#/schools" class="muted">&larr; All schools</a><h1 style="font-size:clamp(1.8rem,5vw,3rem);margin-top:14px">' + esc(s.name) + '</h1><p class="muted" style="max-width:60ch">' + esc(s.tagline) + "</p>" +
      (courses.length ? "<h2>Open courses</h2>" + courses.map(function (k) { return '<a class="card" style="display:block;color:inherit;text-decoration:none;margin-bottom:14px;border-color:var(--teal)" href="#/course/' + esc(k.id) + '"><span class="pill live">Open now</span><h3 style="margin-top:10px">' + esc(k.title) + '</h3><p class="muted">' + esc(k.description) + '</p><span class="mono">' + k.modules + " modules · " + k.lessons + " lessons · " + esc(k.level) + "</span></a>"; }).join("") : '<div class="notice">No lessons are open in this school yet. The subjects below are the planned curriculum. Nothing here is claimed as taught until it is built and tested.</div>') +
      '<h2 style="margin-top:34px">Subjects</h2><div class="grid g3">' + subs.map(function (x) { return '<div class="card tight"><b>' + esc(x.name) + '</b><br><span class="pill ' + (x.status === "live" ? "live" : "") + '">' + (x.status === "live" ? "Course open" : "Planned") + "</span></div>"; }).join("") + "</div></div>" + foot());
  }

  function vAuth(mode) {
    if (!API) return view(setupNeeded());
    var reg = mode === "register";
    view('<div class="wrap"><div class="card narrow"><span class="mono">' + (reg ? "Create your learner record" : "Welcome back") + "</span><h2 style='margin-top:6px'>" + (reg ? "Start learning" : "Sign in") + '</h2><form id="f" novalidate>' +
      (reg ? '<label for="n">Full name</label><input id="n" autocomplete="name" required>' : "") +
      '<label for="e">Email</label><input id="e" type="email" autocomplete="email" required><label for="p">Password' + (reg ? " (8 or more characters)" : "") + '</label><input id="p" type="password" autocomplete="' + (reg ? "new-password" : "current-password") + '" required>' +
      (reg ? '<label for="ag">Who is learning?</label><select id="ag"><option value="adult">I am 18 or older</option><option value="minor">I am under 18</option></select><div id="gd" style="display:none"><label for="gn">Parent or guardian name</label><input id="gn"><label for="ge">Parent or guardian email</label><input id="ge" type="email"></div><label for="sl">Where are you starting?</label><select id="sl"><option value="beginner">Complete beginner</option><option value="some">I know a little</option><option value="confident">I am fairly confident</option></select><label for="lg">Preferred language for explanations</label><select id="lg"><option>English</option><option>Afrikaans</option><option>isiZulu</option><option>isiXhosa</option><option>Sesotho</option><option>Setswana</option></select><label class="check"><input type="checkbox" id="cs"><span>I understand the Institution stores my learning records (progress, test results, AI educator chats) on its server so I can continue on any device, and that my records are not shown to other learners.</span></label>' : "") +
      '<div id="er"></div><div class="row" style="margin-top:20px"><button class="btn" id="go">' + (reg ? "Create account" : "Sign in") + '</button><a href="#/' + (reg ? "login" : "register") + '">' + (reg ? "I have an account" : "Create an account") + "</a></div></form></div></div>");
    var ag = document.getElementById("ag"); if (ag) ag.onchange = function () { document.getElementById("gd").style.display = ag.value === "minor" ? "block" : "none"; };
    document.getElementById("f").onsubmit = function (ev) {
      ev.preventDefault(); var b = document.getElementById("go"), er = document.getElementById("er"); er.innerHTML = ""; b.disabled = true;
      var body = { email: document.getElementById("e").value, password: document.getElementById("p").value };
      if (reg) { body.name = document.getElementById("n").value; body.age_group = ag.value; body.guardian_name = document.getElementById("gn").value; body.guardian_email = document.getElementById("ge").value; body.start_level = document.getElementById("sl").value; body.language = document.getElementById("lg").value; body.consent = document.getElementById("cs").checked; }
      api(reg ? "/api/register" : "/api/login", { body: body }).then(function (d) { S.token = d.token; S.user = d.user; store("ppt_token", d.token); renderNav(); go("#/dashboard"); }, function (e) { er.innerHTML = '<div class="err">' + esc(e.message) + "</div>"; b.disabled = false; });
    };
  }

  function needAuth() { if (!S.user) { go("#/login"); return false; } return true; }

  function vDashboard() {
    if (!needAuth()) return; loading();
    api("/api/me").then(function (p) {
      S.profile = p; var L = p.levels;
      var has = p.courses.length;
      view('<div class="wrap" style="padding:40px 0"><span class="mono">Your record</span><h1 style="font-size:clamp(1.8rem,5vw,3rem)">Hello, ' + esc(p.user.name.split(" ")[0]) + '</h1>' +
        '<div class="levels" style="margin:18px 0 30px"><div class="lv"><b>' + L.viewed + "</b><small><b>Viewed</b><br>lessons opened</small></div><div class=\"lv\"><b>" + L.completed + "</b><small><b>Completed</b><br>lessons finished</small></div><div class=\"lv\"><b>" + L.assessed + "</b><small><b>Assessed</b><br>module tests passed</small></div><div class=\"lv\"><b>" + L.demonstrated + "</b><small><b>Demonstrated</b><br>practical, not open yet</small></div><div class=\"lv nq\"><b>" + L.qualifications + "</b><small><b>Qualifications</b><br>we do not issue these</small></div></div>" +
        "<h2>My courses</h2>" + (has ? '<div class="grid g2">' + p.courses.map(function (c) { var pct = c.lessons_total ? Math.round(c.lessons_completed / c.lessons_total * 100) : 0; return '<a class="card" style="color:inherit;text-decoration:none" href="#/course/' + esc(c.id) + '"><span class="mono">' + esc(c.school) + "</span><h3 style='margin-top:6px'>" + esc(c.title) + '</h3><div class="bar"><i style="width:' + pct + '%"></i></div><p class="muted" style="margin:8px 0 0">' + c.lessons_completed + " of " + c.lessons_total + " lessons completed</p></a>"; }).join("") + "</div>" : '<div class="card"><p class="muted">You are not enrolled in anything yet.</p><a class="btn" href="#/course/C-S01-CL">Open the Computer Literacy Programme</a></div>') +
        (p.improve.length ? '<h2 style="margin-top:34px">Worth another look</h2><div class="card"><p class="muted">Based on your best test results (below 80%). Revise these and retake the tests whenever you like.</p>' + p.improve.map(function (x) { return "<div class='row'><b>" + esc(x.title) + "</b><span class='sp'></span><span class='pill gold'>best " + x.best + "%</span></div>"; }).join("") + "</div>" : "") +
        "<h2 style='margin-top:34px'>Assessed competencies</h2>" + (p.competencies.length ? '<div class="grid g3">' + p.competencies.map(function (c) { return '<div class="card tight"><span class="pill live">Assessed by test</span><p style="margin:10px 0 4px"><b>' + esc(c.title) + '</b></p><span class="dim" style="font-size:.8rem">' + date(c.awarded_at) + ". Knowledge test only. Practical ability is not yet demonstrated.</span></div>"; }).join("") + "</div>" : '<p class="muted">None yet. Passing a module test records a competency here, labelled for what it is.</p>') +
        "<h2 style='margin-top:34px'>Certificates</h2>" + (p.certificates.length ? p.certificates.map(function (c) { return '<a class="card" style="display:block;color:inherit;text-decoration:none;margin-bottom:10px" href="#/certificate/' + esc(c.id) + '"><b>' + esc(c.title) + "</b> <span class='pill " + (c.status === "valid" ? "live" : "bad") + "'>" + esc(c.status) + '</span><br><span class="muted">' + esc(c.id) + " · " + date(c.issued_at) + " · " + c.percent + "%</span></a>"; }).join("") : '<p class="muted">Finish a course and pass its final examination to earn an internal certificate of completion.</p>') +
        "<h2 style='margin-top:34px'>Recent results</h2>" + (p.attempts.length ? '<div class="tbl card"><table><tr><th>Assessment</th><th>Result</th><th>Date</th><th></th></tr>' + p.attempts.map(function (a) { return "<tr><td>" + esc(a.kind === "final" ? a.ctitle + " (final)" : a.mtitle) + "</td><td>" + (a.passed === null ? "Awaiting educator review" : a.percent + "% " + (a.passed ? "Passed" : "Not passed")) + "</td><td>" + date(a.submitted_at) + '</td><td><a href="#/result/' + a.id + '">Review</a></td></tr>'; }).join("") + "</table></div>" : '<p class="muted">No assessments taken yet.</p>') +
        "</div>" + foot());
    }, failure);
  }

  function vCourse(id) {
    if (!needAuth()) return; loading();
    api("/api/course/" + id).then(function (d) {
      var c = d.course;
      var pre = '<div class="wrap" style="padding:40px 0"><a href="#/school/' + esc(c.school_id) + '" class="muted">&larr; School</a><span class="mono" style="display:block;margin-top:14px">' + esc(c.level) + ' programme</span><h1 style="font-size:clamp(1.8rem,5vw,3rem)">' + esc(c.title) + '</h1><p class="muted" style="max-width:62ch">' + esc(c.description) + "</p>";
      if (!d.enrolled) {
        view(pre + '<div class="grid g2"><div class="card"><h3>You will be able to</h3><ul>' + c.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + '</ul></div><div class="card"><h3>Before you start</h3><p class="muted">' + esc(c.prerequisites) + '</p><h3>To complete it</h3><p class="muted">' + esc(c.completion) + '</p><button class="btn" id="en">Enrol, free</button></div></div></div>' + foot());
        document.getElementById("en").onclick = function () { api("/api/enrol", { body: { course_id: id } }).then(function () { vCourse(id); }, function (e) { toast(e.message, true); }); };
        return;
      }
      var cert = d.certificate;
      var html = pre + (cert ? '<div class="card res-ok" style="margin-bottom:20px"><span class="pill live">Certificate issued</span> <a href="#/certificate/' + esc(cert.id) + '">View ' + esc(cert.id) + "</a></div>" : "");
      d.modules.forEach(function (m) {
        html += '<div class="mod"><header><span class="n">MODULE ' + m.position + '</span><b style="font-family:var(--serif);font-size:1.15rem">' + esc(m.title) + '</b><span class="sp"></span><span class="pill">' + m.lessons_done + "/" + m.lessons.length + " lessons</span>" + (m.test_passed ? '<span class="pill live">Test passed · ' + m.test_best + "%</span>" : m.test_best !== null ? '<span class="pill gold">best ' + m.test_best + "%</span>" : "") + "</header>" +
          m.lessons.map(function (l) { return '<a class="lrow" href="#/lesson/' + esc(l.id) + '"><span class="dot ' + (l.completed ? "d" : l.viewed ? "v" : "") + '"></span><span><b>' + esc(l.title) + '</b></span><span class="sp"></span><span class="dim" style="font-size:.8rem">' + l.minutes + " min</span></a>"; }).join("") +
          '<div class="lrow" style="cursor:default"><span class="muted" style="font-size:.9rem">' + esc(m.summary) + '</span><span class="sp"></span>' + (m.open_attempt ? '<button class="btn sm gold" data-resume="' + esc(m.id) + '">Resume test</button>' : m.test_unlocked ? '<button class="btn sm" data-mod="' + esc(m.id) + '">' + (m.test_passed ? "Retake test" : "Take module test") + "</button>" : '<span class="pill">Test unlocks after all lessons</span>') + "</div></div>";
      });
      var f = d.final;
      html += '<div class="mod" style="border-color:var(--gold)"><header><span class="n">FINAL</span><b style="font-family:var(--serif);font-size:1.15rem">Final examination</b><span class="sp"></span><span class="pill gold">' + c.final_minutes + " minutes · pass mark " + c.pass_final + "%</span></header><div class='lrow' style='cursor:default;display:block'><p class='muted'>Mixed questions from every module plus a written response. The written answer is read by a person before your result is final, so the result may show as awaiting review. Up to 3 attempts every 24 hours.</p>" +
        (f.attempts.filter(function (a) { return a.status === "submitted"; }).length ? "<p>" + f.attempts.filter(function (a) { return a.status === "submitted"; }).map(function (a) { return '<a href="#/result/' + a.id + '">Attempt ' + a.id + ": " + (a.passed === null ? "awaiting review" : a.percent + "%") + "</a>"; }).join(" · ") + "</p>" : "") +
        (f.open_attempt ? '<button class="btn gold" data-final="1">Resume final</button>' : f.unlocked ? '<button class="btn gold" data-final="1">Begin final examination</button>' : '<span class="pill">Locked until every module test is passed</span>') + "</div></div></div>" + foot();
      view(html);
      $app.querySelectorAll("[data-mod]").forEach(function (b) { b.onclick = function () { startExam({ course_id: id, kind: "module", module_id: b.getAttribute("data-mod") }); }; });
      $app.querySelectorAll("[data-resume]").forEach(function (b) { b.onclick = function () { startExam({ course_id: id, kind: "module", module_id: b.getAttribute("data-resume") }); }; });
      $app.querySelectorAll("[data-final]").forEach(function (b) { b.onclick = function () { if (f.open_attempt || confirm("Start the timed final examination now? The clock runs on the server and does not stop if you leave.")) startExam({ course_id: id, kind: "final" }); }; });
    }, failure);
  }

  function vLesson(id) {
    if (!needAuth()) return; loading();
    api("/api/lesson/" + id).then(function (l) {
      var cid = l.course_id;
      view('<div class="wrap" style="padding:30px 0 50px"><a href="#/course/' + esc(cid) + '" class="muted">&larr; ' + esc(l.module_title) + '</a><div class="reader" style="margin-top:14px"><article><span class="mono">' + l.minutes + ' min lesson</span><h1 style="font-size:clamp(1.7rem,4.4vw,2.6rem)">' + esc(l.title) + '</h1><div class="card tight" style="margin-bottom:20px"><span class="mono">By the end you can</span><ul style="margin:8px 0 0">' + l.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + '</ul></div><div class="prose">' + prose(l.body) + '</div><div class="task"><b>Try it yourself</b>' + esc(l.activity) + '</div><div class="row" style="margin-top:26px">' + (l.prev ? '<a class="btn ghost" href="#/lesson/' + esc(l.prev) + '">&larr; Previous</a>' : "") + '<span class="sp"></span><button class="btn" id="dn">' + (l.completed ? "Completed. Next &rarr;" : "I finished this lesson") + "</button></div></article>" +
        '<aside class="card tutor" aria-label="AI educator"><header><span class="dot d"></span><b>AI Educator</b><span class="sp"></span><span class="dim" style="font-size:.76rem">teaches from this lesson</span></header><div class="log" id="log" aria-live="polite"></div><div class="chips" id="chips"><button class="chip">Explain this simply</button><button class="chip">Give me an example</button><button class="chip">Quiz me on this lesson</button></div><form id="cf"><textarea id="ci" placeholder="Ask about this lesson..." maxlength="1500" aria-label="Your question"></textarea><button class="btn sm" id="cs">Ask</button></form></aside></div></div>' + foot());
      document.getElementById("dn").onclick = function () { api("/api/lesson/" + id + "/complete", { method: "POST" }).then(function () { if (l.next) go("#/lesson/" + l.next); else go("#/course/" + cid); }, function (e) { toast(e.message, true); }); };
      var convo = null, log = document.getElementById("log");
      function add(role, txt) { var d = document.createElement("div"); d.className = "msg " + (role === "user" ? "u" : "a"); d.innerHTML = role === "user" ? esc(txt) : chat(txt); log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
      add("assistant", "Hi. I teach from this lesson. Ask me anything about it, or tap a suggestion below. I will check your understanding as we go.");
      api("/api/ai/conversations").then(function (d) { var m = d.items.filter(function (x) { return x.lesson_id === id; })[0]; if (m) return api("/api/ai/conversation/" + m.id).then(function (c) { convo = m.id; log.innerHTML = ""; c.messages.forEach(function (x) { add(x.role, x.content); }); }); }).catch(function () {});
      function ask(text) {
        if (!text.trim()) return; var btn = document.getElementById("cs"), ci = document.getElementById("ci"); add("user", text); ci.value = ""; btn.disabled = true;
        var tp = document.createElement("div"); tp.className = "msg a"; tp.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; log.appendChild(tp); log.scrollTop = log.scrollHeight;
        api("/api/ai/chat", { body: { course_id: cid, lesson_id: id, conversation_id: convo, message: text } }).then(function (r) { convo = r.conversation_id; tp.remove(); add("assistant", r.reply); btn.disabled = false; }, function (e) { tp.remove(); var m = add("assistant", e.message); m.style.borderColor = "var(--bad)"; btn.disabled = false; });
      }
      document.getElementById("cf").onsubmit = function (e) { e.preventDefault(); ask(document.getElementById("ci").value); };
      document.getElementById("ci").onkeydown = function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(this.value); } };
      document.querySelectorAll("#chips .chip").forEach(function (b) { b.onclick = function () { ask(b.textContent); }; });
    }, function (e) { if (e.status === 403) { toast(e.message, true); go("#/course/C-S01-CL"); } else failure(e); });
  }

  // ---------- exam ----------
  function startExam(body) {
    loading();
    api("/api/exam/start", { body: body }).then(function (ex) { vExam(ex); }, function (e) { toast(e.message, true); history.back(); });
  }
  function vExam(ex) {
    clearTimers();
    var offset = ex.server_time - Date.now(), submitted = false;
    var html = '<div class="wrap" style="padding:30px 0 60px;max-width:820px"><span class="mono">' + (ex.kind === "final" ? "Final examination" : "Module test") + "</span><h1 style='font-size:clamp(1.6rem,4vw,2.4rem)'>" + (ex.kind === "final" ? "Final examination" : "Module test") + "</h1>" + (ex.due_at ? '<div class="timer" id="tm" role="timer">--:--</div>' : '<p class="muted">Untimed. Take your time and answer every question.</p>') + '<form id="ef" style="margin-top:16px">';
    ex.questions.forEach(function (q, i) {
      html += '<div class="q"><div class="qn">QUESTION ' + (i + 1) + " · " + q.marks + (q.marks > 1 ? " MARKS" : " MARK") + "</div><p style='margin:8px 0 0;font-size:1.05rem'>" + esc(q.prompt) + "</p>";
      if (q.type === "mcq") html += '<div role="radiogroup" aria-label="Question ' + (i + 1) + '">' + q.options.map(function (o) { return '<label class="opt"><input type="radio" name="' + esc(q.id) + '" value="' + o.key + '"><span>' + esc(o.text) + "</span></label>"; }).join("") + "</div>";
      else html += '<label for="' + esc(q.id) + '" style="margin-top:12px">Write your answer</label><textarea id="' + esc(q.id) + '" name="' + esc(q.id) + '" maxlength="4000"></textarea><p class="dim" style="font-size:.82rem;margin:6px 0 0">A person will read this. An AI preview may be shown to you, but it is never your final mark.</p>';
      html += "</div>";
    });
    html += '<div class="err" id="er" style="display:none"></div><div class="row"><button class="btn gold" id="sb">Submit for marking</button><button type="button" class="btn ghost" id="lv">Leave and come back later</button></div></form></div>';
    view(html);
    var form = document.getElementById("ef");
    form.addEventListener("change", function (e) { if (e.target.type === "radio") { form.querySelectorAll('input[name="' + e.target.name + '"]').forEach(function (r) { r.parentNode.classList.toggle("sel", r.checked); }); } });
    function collect() { var a = {}; ex.questions.forEach(function (q) { if (q.type === "mcq") { var c = form.querySelector('input[name="' + q.id + '"]:checked'); if (c) a[q.id] = Number(c.value); } else a[q.id] = document.getElementById(q.id).value; }); return a; }
    function send(auto) {
      if (submitted) return; var a = collect(), unanswered = ex.questions.filter(function (q) { return q.type === "mcq" ? a[q.id] === undefined : !(a[q.id] || "").trim(); }).length;
      if (!auto && unanswered && !confirm(unanswered + " question(s) are unanswered. Submit anyway?")) return;
      submitted = true; document.getElementById("sb").disabled = true; clearTimers();
      api("/api/exam/submit", { body: { attempt_id: ex.attempt_id, answers: a } }).then(function (r) { go("#/result/" + ex.attempt_id); }, function (e) { submitted = false; document.getElementById("sb").disabled = false; var er = document.getElementById("er"); er.style.display = "block"; er.textContent = e.message; });
    }
    form.onsubmit = function (e) { e.preventDefault(); send(false); };
    document.getElementById("lv").onclick = function () { clearTimers(); go("#/course/" + ex.course_id); };
    if (ex.due_at) {
      var tm = document.getElementById("tm");
      function tick() { var left = Math.max(0, ex.due_at - (Date.now() + offset)), m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000); tm.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0") + " remaining"; tm.classList.toggle("low", left < 120000); if (left <= 0) { toast("Time is up. Submitting what you have.", true); send(true); } }
      tick(); timers.push(setInterval(tick, 1000));
    }
  }
  function vResult(id) {
    if (!needAuth()) return; loading();
    api("/api/attempt/" + id).then(function (r) {
      var a = r.attempt, awaiting = a.awaiting_review;
      view('<div class="wrap" style="padding:40px 0 60px;max-width:820px"><span class="mono">' + (a.kind === "final" ? "Final examination" : "Module test") + ' result</span><div class="card ' + (awaiting ? "" : a.passed ? "res-ok" : "res-bad") + '" style="margin:12px 0 24px"><div class="score">' + a.percent + '%</div><p style="margin:8px 0 0"><b>' + (awaiting ? "Awaiting educator review" : a.passed ? "Passed" : "Not passed yet") + "</b> · " + a.score + " of " + a.max_score + " marks" + (awaiting ? ". This percentage covers the multiple-choice questions only. Your written answer is being read by an educator, and the final result and certificate follow once they have marked it." : "") + '</p>' + (r.certificate_id ? '<p style="margin:14px 0 0"><a class="btn gold" href="#/certificate/' + esc(r.certificate_id) + '">View your certificate</a></p>' : "") + "</div>" +
        r.items.map(function (it, i) {
          if (it.type === "mcq") return '<div class="q ' + (it.correct ? "res-ok" : "res-bad") + '"><div class="qn">QUESTION ' + (i + 1) + " · " + (it.correct ? "CORRECT" : "INCORRECT") + "</div><p style='margin:8px 0'>" + esc(it.prompt) + "</p><p class='muted' style='margin:0'>Your answer: " + esc(it.your == null ? "(none)" : it.your) + "</p>" + (it.correct ? "" : "<p style='margin:4px 0 0'>Correct answer: <b>" + esc(it.correct_text) + "</b></p>") + "<p class='muted' style='margin:8px 0 0'>" + esc(it.explanation) + "</p></div>";
          return '<div class="q"><div class="qn">QUESTION ' + (i + 1) + " · WRITTEN · " + (it.status === "reviewed" ? "MARKED BY EDUCATOR" : it.status === "blank" ? "NOT ANSWERED" : "AWAITING EDUCATOR") + "</div><p style='margin:8px 0'>" + esc(it.prompt) + "</p><p class='muted' style='white-space:pre-wrap'>" + esc(it.your || "(blank)") + "</p>" + (it.status === "reviewed" ? "<p><b>" + it.awarded_final + " / " + it.marks + "</b></p>" + (it.educator_feedback ? "<p>" + esc(it.educator_feedback) + "</p>" : "") : it.ai_note ? '<div class="notice">' + esc(it.ai_note) + "</div>" : "") + "</div>";
        }).join("") + '<div class="row"><a class="btn ghost" href="#/dashboard">My record</a></div></div>' + foot());
    }, failure);
  }

  // ---------- certificate / verify ----------
  function vCert(id) {
    loading();
    var go_ = function (v, mine) {
      view('<div class="wrap" style="padding:40px 0 60px">' + (v.valid ? "" : '<div class="err"><b>' + (v.status === "revoked" ? "This certificate has been revoked." : "No valid certificate found for that number.") + "</b> Check the number and try again.</div>") + (v.holder ? '<div class="cert"><img src="icon-192.png" alt="PixelProTech Institution logo"><p class="small" style="margin:12px 0 0">PixelProTech Institution</p><h2>Certificate of Course Completion</h2><p class="small">This certifies that</p><div class="who">' + esc(v.holder) + '</div><p>completed <b>' + esc(v.course) + "</b><br>with a final result of <b>" + v.result_percent + '%</b> (pass mark ' + v.pass_mark + '%)</p><p class="small">Issued ' + date(v.issued_at) + " · No. " + esc(v.id) + '</p><p class="small" style="margin-top:20px;color:' + (v.valid ? "#00D4AA" : "#ff5c7a") + '">Status: ' + esc(v.status) + '</p><p style="font-size:.82rem;color:#a09db3;margin-top:18px">' + esc(v.label) + " Issued by " + esc(v.issuer) + ".</p></div>" : "") +
        '<div class="row" style="justify-content:center;margin-top:22px">' + (v.holder ? '<button class="btn" onclick="window.print()">Print or save as PDF</button>' : "") + '<a class="btn ghost" href="#/verify">Verify another</a></div><p class="muted center" style="margin-top:18px;font-size:.86rem">Anyone can check this certificate at <b>' + esc(location.origin + location.pathname) + "#/verify/" + esc(id) + "</b></p></div>" + foot());
    };
    api("/api/verify/" + encodeURIComponent(id)).then(go_, failure);
  }
  function vVerify() {
    if (!API) return view(setupNeeded());
    view('<div class="wrap"><div class="card narrow"><span class="mono">Public check</span><h2 style="margin-top:6px">Verify a certificate</h2><p class="muted">Enter the certificate number printed on it (it starts with PPT-INST-).</p><form id="vf"><input id="vi" placeholder="PPT-INST-XXXXX-0000" autocomplete="off" aria-label="Certificate number"><div class="row" style="margin-top:14px"><button class="btn">Check</button></div></form></div></div>' + foot());
    document.getElementById("vf").onsubmit = function (e) { e.preventDefault(); var v = document.getElementById("vi").value.trim(); if (v) go("#/verify/" + encodeURIComponent(v)); };
  }

  // ---------- educator + admin ----------
  function vReview() {
    if (!needAuth()) return; loading();
    api("/api/review/queue").then(function (q) {
      view('<div class="wrap" style="padding:40px 0;max-width:900px"><span class="mono">Educator desk</span><h1 style="font-size:clamp(1.8rem,5vw,3rem)">Written answers to mark</h1><p class="muted">The AI preview is only a suggestion. You set the mark. The learner sees your mark and your feedback.</p>' + (q.items.length ? q.items.map(function (it, i) { return '<div class="card" style="margin-bottom:14px" data-i="' + i + '"><span class="mono">' + esc(it.student) + " · " + esc(it.email) + " · " + date(it.submitted_at) + "</span><h3 style='margin-top:8px'>" + esc(it.prompt) + "</h3><p class='dim' style='font-size:.85rem'><b>Rubric:</b> " + esc(it.rubric) + "</p><div class='card tight' style='white-space:pre-wrap;background:var(--bg2)'>" + esc(it.answer || "") + "</div>" + (it.ai_feedback ? "<p class='muted' style='font-size:.86rem;margin-top:10px'>AI preview: " + (it.ai_score == null ? "" : it.ai_score + "/" + it.marks + ". ") + esc(it.ai_feedback) + "</p>" : "") + '<div class="row" style="margin-top:10px"><label style="margin:0">Mark (0 to ' + it.marks + ')</label><input type="number" min="0" max="' + it.marks + '" step="0.5" style="width:90px" class="mk" value="' + (it.ai_score == null ? "" : it.ai_score) + '"><input class="fb" placeholder="Feedback to the learner" style="flex:1;min-width:200px"><button class="btn sm sv">Save mark</button></div></div>'; }).join("") : '<div class="card"><p class="muted">Nothing waiting. Written answers appear here when a learner submits a final examination.</p></div>') + "</div>" + foot());
      $app.querySelectorAll(".sv").forEach(function (b) { b.onclick = function () { var card = b.closest("[data-i]"), it = q.items[card.getAttribute("data-i")], mk = card.querySelector(".mk").value; if (mk === "") return toast("Enter a mark first.", true); api("/api/review/submit", { body: { attempt_id: it.attempt_id, question_id: it.question_id, mark: Number(mk), feedback: card.querySelector(".fb").value } }).then(function (r) { toast(r.finalised ? "Saved. The learner's result is now final." : "Saved."); card.remove(); }, function (e) { toast(e.message, true); }); }; });
    }, function (e) { if (e.status === 403) go("#/dashboard"); else failure(e); });
  }
  function vAdmin() {
    if (!needAuth()) return; loading();
    Promise.all([api("/api/admin/overview"), api("/api/admin/users")]).then(function (res) {
      var o = res[0], u = res[1].users;
      function stat(n, l) { return '<div class="lv"><b>' + n + "</b><small>" + l + "</small></div>"; }
      view('<div class="wrap" style="padding:40px 0"><span class="mono">Control centre</span><h1 style="font-size:clamp(1.8rem,5vw,3rem)">Administration</h1><div class="levels" style="margin-bottom:26px">' + stat(o.users, "accounts") + stat(o.enrolments, "enrolments") + stat(o.attempts, "assessments taken") + stat(o.certificates, "valid certificates") + stat(o.pending_reviews, "answers awaiting marking") + "</div>" +
        '<div class="grid g2"><div class="card"><h3>AI usage</h3><p class="muted">Last 7 days: <b>' + o.ai_7d.c + "</b> calls, " + (o.ai_7d.ti + o.ai_7d.tout) + " tokens.<br>All time: <b>" + o.ai_total.c + "</b> calls, " + o.ai_total.ti + " in / " + o.ai_total.tout + " out.<br>Estimated cost: <b>$" + o.ai_cost_estimate + '</b> <span class="dim">(uses the prices you enter, per million tokens; 0 until you set them)</span></p></div>' +
        '<div class="card"><h3>Controls</h3><form id="st"><label>AI questions per learner per day</label><input id="s1" type="number" min="0" value="' + esc(o.settings.ai_daily_limit) + '"><label class="check"><input id="s2" type="checkbox" ' + (o.settings.ai_enabled === "1" ? "checked" : "") + '><span>AI educator switched on</span></label><label>Price per million input tokens (USD)</label><input id="s3" type="number" min="0" step="0.01" value="' + esc(o.settings.price_in_per_m) + '"><label>Price per million output tokens (USD)</label><input id="s4" type="number" min="0" step="0.01" value="' + esc(o.settings.price_out_per_m) + '"><div class="row" style="margin-top:14px"><button class="btn sm">Save</button></div></form></div></div>' +
        "<h2 style='margin-top:30px'>Module results</h2>" + (o.per_module.length ? '<div class="tbl card"><table><tr><th>Module</th><th>Attempts</th><th>Average</th></tr>' + o.per_module.map(function (m) { return "<tr><td>" + esc(m.title) + "</td><td>" + m.attempts + "</td><td>" + m.avg + "%</td></tr>"; }).join("") + "</table></div>" : '<p class="muted">No module tests taken yet.</p>') +
        "<h2 style='margin-top:30px'>People</h2><div class='tbl card'><table><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr>" + u.map(function (x) { return "<tr><td>" + esc(x.name) + (x.age_group === "minor" ? " <span class='pill gold'>under 18</span>" : "") + "</td><td>" + esc(x.email) + '</td><td><select data-uid="' + x.id + '" class="rl" style="width:auto"><option ' + (x.role === "student" ? "selected" : "") + '>student</option><option ' + (x.role === "educator" ? "selected" : "") + '>educator</option><option ' + (x.role === "admin" ? "selected" : "") + ">admin</option></select></td><td>" + date(x.created_at) + "</td></tr>"; }).join("") + "</table></div></div>" + foot());
      document.getElementById("st").onsubmit = function (e) { e.preventDefault(); api("/api/admin/settings", { body: { ai_daily_limit: document.getElementById("s1").value, ai_enabled: document.getElementById("s2").checked ? 1 : 0, price_in_per_m: document.getElementById("s3").value, price_out_per_m: document.getElementById("s4").value } }).then(function () { toast("Settings saved."); }, function (er) { toast(er.message, true); }); };
      $app.querySelectorAll(".rl").forEach(function (s) { s.onchange = function () { api("/api/admin/role", { body: { user_id: Number(s.getAttribute("data-uid")), role: s.value } }).then(function () { toast("Role updated."); }, function (er) { toast(er.message, true); vAdmin(); }); }; });
    }, function (e) { if (e.status === 403) go("#/dashboard"); else failure(e); });
  }

  // ---------- router ----------
  function route() {
    clearTimers();
    var h = location.hash.replace(/^#/, "") || "/", p = h.split("/").filter(Boolean);
    var run = function () {
      var r = p[0] || "";
      if (r === "") return vHome();
      if (r === "schools") return vSchools();
      if (r === "school") return vSchool(p[1]);
      if (r === "login") return vAuth("login");
      if (r === "register") return vAuth("register");
      if (r === "dashboard") return vDashboard();
      if (r === "course") return vCourse(p[1]);
      if (r === "lesson") return vLesson(p[1]);
      if (r === "result") return vResult(p[1]);
      if (r === "certificate") return vCert(decodeURIComponent(p[1] || ""));
      if (r === "verify") return p[1] ? vCert(decodeURIComponent(p[1])) : vVerify();
      if (r === "review") return vReview();
      if (r === "admin") return vAdmin();
      view('<div class="wrap" style="padding:80px 0"><h2>Page not found</h2><a class="btn" href="#/">Back to start</a></div>');
    };
    if (!S.catalog && API && ["", "schools", "school"].indexOf(p[0] || "") > -1) { loading(); api("/api/catalog").then(function (c) { S.catalog = c; run(); }, function (e) { if (p[0] === "" || !p[0]) { S.catalog = { schools: [], subjects: [], courses: [] }; run(); toast(e.message, true); } else failure(e); }); }
    else if (!API && (p[0] || "") === "") { S.catalog = S.catalog || { schools: [], subjects: [], courses: [] }; run(); }
    else if (!API) view(setupNeeded());
    else run();
  }

  // ---------- boot ----------
  if (store("ppt_light") === "1") document.documentElement.setAttribute("data-light", "1");
  var z = parseFloat(store("ppt_fs") || ""); if (z) document.documentElement.style.setProperty("--fs", z + "px");
  S.token = store("ppt_token");
  function boot() { window.addEventListener("hashchange", route); renderNav(); route(); }
  if (S.token && API) api("/api/me").then(function (p) { S.user = p.user; S.profile = p; renderNav(); boot(); }, function () { S.token = null; store("ppt_token", null); boot(); });
  else boot();
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(function () {});
})();
